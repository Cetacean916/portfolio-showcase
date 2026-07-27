import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const packageRoot = process.env.PF07_PACKAGE_ROOT
  ? path.resolve(process.env.PF07_PACKAGE_ROOT)
  : null;
const outputRoot = process.argv[2] ? path.resolve(process.argv[2]) : null;
const hubUrl = process.env.PF07_HUB_URL || "http://127.0.0.1:19085/";
if (!packageRoot || !outputRoot) {
  throw new Error("usage: PF07_PACKAGE_ROOT=PACKAGE PF07_HUB_URL=URL node capture.mjs OUTPUT");
}

const launcher = path.join(packageRoot, "pf07");
const runtimeEnv = path.join(packageRoot, ".pf07", "runtime.env");
const composeFile = path.join(packageRoot, "packaging", "common", "compose.yaml");
const artifactManifestPath = path.join(packageRoot, "ARTIFACT-MANIFEST.json");
for (const required of [launcher, runtimeEnv, composeFile, artifactManifestPath]) {
  if (!fs.existsSync(required)) throw new Error(`missing final package path: ${required}`);
}
const artifactManifest = JSON.parse(fs.readFileSync(artifactManifestPath, "utf8"));
if (
  artifactManifest.schema !== "pf07.artifact-manifest.v1"
  || artifactManifest.artifact_id !== "pf07-linux-x86_64"
  || artifactManifest.package_version !== "1.0.6"
  || artifactManifest.build_id !== "pf07-build-ff2e0bdbc1e2e54502fc"
) {
  throw new Error("current UI capture requires the exact canonical PF07 1.0.6 Linux package");
}
const runtime = Object.fromEntries(
  fs.readFileSync(runtimeEnv, "utf8")
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => {
      const separator = line.indexOf("=");
      return [line.slice(0, separator), line.slice(separator + 1)];
    }),
);
const baseUrl = `http://127.0.0.1:${runtime.PF07_WORDPRESS_PORT}`;

function packageCommand(...args) {
  execFileSync(launcher, args, { cwd: packageRoot, stdio: "ignore" });
}

function compose(...args) {
  execFileSync("docker", [
    "compose", "--progress", "quiet", "--env-file", runtimeEnv,
    "-f", composeFile, "-p", runtime.PF07_COMPOSE_PROJECT, ...args,
  ], { cwd: packageRoot, stdio: "ignore" });
}

function wpcli(...args) {
  compose("--profile", "tools", "run", "--rm", "-T", "wpcli", ...args);
}

async function loadAllImages(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let position = 0; position < height; position += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), position);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

async function loginAdmin(page) {
  await page.goto(`${baseUrl}/wp-admin/admin.php?page=oddroom-orderops`, { waitUntil: "domcontentloaded" });
  if (/\/wp-login\.php/.test(page.url())) {
    await page.locator("#user_login").fill(runtime.PF07_ADMIN_USER);
    await page.locator("#user_pass").fill(runtime.PF07_ADMIN_PASSWORD);
    await Promise.all([
      page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 45000 }),
      page.locator("#wp-submit").click(),
    ]);
  }
  await page.goto(`${baseUrl}/wp-admin/admin.php?page=oddroom-orderops`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: `
    .oddroom-event-card h3,
    .oddroom-event-card header code,
    .oddroom-correlation b,
    .oddroom-fact-grid dd,
    #wp-admin-bar-my-account,
    #wp-admin-bar-user-info,
    .display-name { filter: blur(7px) !important; user-select: none !important; }
  ` });
}

async function captureEventState(page, target) {
  const capturePage = await page.context().newPage();
  try {
    await loginAdmin(capturePage);
    const card = capturePage.locator(".oddroom-event-card").first();
    await card.waitFor({ state: "visible", timeout: 45000 });
    await capturePage.evaluate(() => {
      document.querySelector(".oddroom-event-card")?.scrollIntoView({
        block: "center",
        behavior: "instant",
      });
    });
    await capturePage.waitForTimeout(500);
    await capturePage.screenshot({ path: target });
  } finally {
    await capturePage.close();
  }
}

async function runWorker() {
  wpcli(
    "action-scheduler", "run",
    "--hooks=oddroom_orderops_process",
    "--batch-size=25", "--batches=1", "--force",
  );
}

async function captureLocale(browser, locale) {
  const slug = locale === "ko_KR" ? "ko" : "en";
  const localeRoot = path.join(outputRoot, slug);
  await fsp.mkdir(localeRoot, { recursive: true });
  packageCommand("mode", "DEMO_MODE");
  packageCommand("language", locale);
  compose("start", "worker");
  packageCommand("scenario", "normal");
  packageCommand("reset-demo", "--confirm=RESET PF07 DEMO");

  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.setDefaultTimeout(45000);

  await page.goto(hubUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(localeRoot, "runtime-hub-desktop.png"), fullPage: true });

  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await loadAllImages(page);
  await page.screenshot({ path: path.join(localeRoot, "storefront-home-desktop.png") });

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const mobile = await mobileContext.newPage();
  await mobile.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await loadAllImages(mobile);
  await mobile.screenshot({ path: path.join(localeRoot, "storefront-home-mobile.png") });
  await mobileContext.close();

  await page.goto(`${baseUrl}/shop/`, { waitUntil: "networkidle" });
  await loadAllImages(page);
  await page.screenshot({ path: path.join(localeRoot, "storefront-shop-desktop.png") });

  await page.goto(`${baseUrl}/product/offset-dock/`, { waitUntil: "networkidle" });
  await loadAllImages(page);
  await page.screenshot({ path: path.join(localeRoot, "product-detail-desktop.png") });
  await page.locator("button.single_add_to_cart_button").click();
  await page.waitForTimeout(800);

  await page.goto(`${baseUrl}/cart/`, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(localeRoot, "cart-desktop.png") });

  await page.goto(`${baseUrl}/checkout/`, { waitUntil: "networkidle" });
  await page.locator("#billing_email").waitFor();
  await page.screenshot({ path: path.join(localeRoot, "checkout-desktop.png") });
  compose("stop", "-t", "1", "worker");
  await Promise.all([
    page.waitForURL(/order-received/, { timeout: 60000 }),
    page.locator("#place_order").click(),
  ]);
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.screenshot({ path: path.join(localeRoot, "order-complete-desktop.png"), fullPage: true });

  await loginAdmin(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: path.join(localeRoot, "operator-console-desktop.png") });

  compose("start", "worker");
  packageCommand("reset-demo", "--confirm=RESET PF07 DEMO");
  packageCommand("scenario", "terminal");
  compose("stop", "-t", "1", "worker");
  wpcli(
    "oddroom-orderops", "create-order",
    "--shape=variable",
    `--alias=currentui-${slug}`,
    `--email=currentui-${slug}@example.com`,
  );
  runWorker();
  await captureEventState(page, path.join(localeRoot, "operator-failed-desktop.png"));

  compose("start", "worker");
  packageCommand("scenario", "normal");
  compose("stop", "-t", "1", "worker");
  await loginAdmin(page);
  const details = page.locator(".oddroom-event-card").first().locator("details");
  await details.locator("summary").click();
  const retry = page.getByRole("button", { name: /다시 처리|Retry processing/i }).first();
  await Promise.all([
    page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 45000 }),
    retry.click(),
  ]);
  await captureEventState(page, path.join(localeRoot, "operator-retrying-desktop.png"));
  runWorker();
  await captureEventState(page, path.join(localeRoot, "operator-recovered-desktop.png"));
  compose("start", "worker");
  packageCommand("scenario", "normal");
  await context.close();
}

await fsp.mkdir(outputRoot, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/google-chrome",
  args: ["--disable-dev-shm-usage"],
});
try {
  await captureLocale(browser, "ko_KR");
  await captureLocale(browser, "en_US");
} finally {
  await browser.close();
  compose("start", "worker");
  packageCommand("scenario", "normal");
  packageCommand("language", "ko_KR");
}
