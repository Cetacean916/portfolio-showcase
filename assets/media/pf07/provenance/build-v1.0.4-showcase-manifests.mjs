#!/usr/bin/env node

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
const mediaRoot = path.join(projectRoot, "assets/media/pf07");
const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const read = (relative) => fs.readFile(path.join(projectRoot, relative));
const relativeMedia = (value) => `assets/media/pf07/${value}`;

const release = {
  package_version: "1.0.4",
  release_tag: "pf07-v1.0.4",
  immutable_predecessor_tag: "pf07-v1.0.3",
  source_commit: "3ab195a72af7383698ced83e796d60dfbc3a9712",
  source_tree: "39079100db261f320263c3ce798eadb3c324ef64",
  package_build_id: "pf07-build-7fefca73ae30774c9a09",
  artifact_set_sha256: "1588245baf12bccdf701d61f04148dba6c02a84dbef21ee6fbee29b2a2b7aac4",
  linux_package_filename: "pf07-linux-x86_64-1.0.4.tar.gz",
  linux_package_sha256: "d1fdcf853e543f9b9ac8a873be030454bdff4358b2251343ef5860e67e39f114",
  linux_package_manifest_sha256: "cd20448ac0fb53be2b745d815429bd5452f543614e2f0f74c9d3546325b82429",
  release_url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/tag/pf07-v1.0.4",
  publication_state: "PUBLIC_PACKAGE_RELEASE_ACTIVE",
};

const authorityFiles = {
  still_capture: "assets/media/pf07/provenance/capture-final-stills.mjs",
  localized_recording: "assets/media/pf07/provenance/record-public-media.mjs",
  guided_recording: "assets/media/pf07/provenance/record-guided-service-tour.mjs",
};
const captureAuthorities = {};
for (const [name, file] of Object.entries(authorityFiles)) {
  const bytes = await read(file);
  captureAuthorities[name] = { file, sha256: sha256(bytes) };
}

const pngInfo = (bytes) => ({
  width: bytes.readUInt32BE(16),
  height: bytes.readUInt32BE(20),
  bytes: bytes.length,
});

const routeByName = {
  "storefront-home-desktop.png": "/",
  "storefront-home-mobile.png": "/",
  "storefront-shop-desktop.png": "/shop/",
  "product-detail-desktop.png": "/product/foldline-tech-case/",
  "cart-desktop.png": "/cart/",
  "checkout-desktop.png": "/checkout/",
  "order-complete-desktop.png": "/checkout/order-received/:synthetic-order",
  "operator-console-desktop.png": "/wp-admin/admin.php?page=oddroom-orderops",
  "operator-failed-desktop.png": "/wp-admin/admin.php?page=oddroom-orderops",
  "operator-retrying-desktop.png": "/wp-admin/admin.php?page=oddroom-orderops",
  "operator-recovered-desktop.png": "/wp-admin/admin.php?page=oddroom-orderops",
  "runtime-hub-desktop.png": "package-hub:/",
};

const stillAssets = [];
for (const locale of ["ko", "en"]) {
  const directory = path.join(mediaRoot, "current-ui", locale);
  const names = (await fs.readdir(directory)).filter((name) => name.endsWith(".png")).sort();
  for (const name of names) {
    const relative = `assets/media/pf07/current-ui/${locale}/${name}`;
    const bytes = await read(relative);
    stillAssets.push({
      asset_id: `PF07-CURRENT-${locale.toUpperCase()}-${name.replace(/\.png$/, "").toUpperCase().replaceAll("-", "_")}`,
      file: relative,
      locale,
      runtime_locale: locale === "ko" ? "ko_KR" : "en_US",
      surface: name.replace(/\.png$/, ""),
      source_route: routeByName[name],
      source_kind: "direct-runtime-capture",
      transformation: "promoted-without-pixel-mutation",
      observed_on: "2026-07-26",
      metadata_stripped: true,
      ...pngInfo(bytes),
      sha256: sha256(bytes),
    });
  }
}

const currentUiManifest = {
  schema: "pf07.current-ui-manifest.v4",
  state: "CURRENT_RELEASE_BOUND",
  case_id: "pf07",
  classification: "PUBLIC_SANITIZED_RUNTIME_CAPTURE",
  metadata_stripped: true,
  release,
  capture_authorities: captureAuthorities,
  exact_file_count: stillAssets.length,
  locale_asset_counts: {
    ko: stillAssets.filter((asset) => asset.locale === "ko").length,
    en: stillAssets.filter((asset) => asset.locale === "en").length,
  },
  assets: stillAssets,
};

const videoInfo = (absolute) => {
  const result = spawnSync("ffprobe", [
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=codec_name,pix_fmt,width,height:format=duration,size",
    "-of", "json",
    absolute,
  ], { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(result.stderr || `ffprobe failed for ${absolute}`);
  }
  const parsed = JSON.parse(result.stdout);
  const stream = parsed.streams[0];
  return {
    codec: stream.codec_name,
    pixel_format: stream.pix_fmt,
    width: Number(stream.width),
    height: Number(stream.height),
    duration_seconds: Number(Number(parsed.format.duration).toFixed(3)),
    bytes: Number(parsed.format.size),
  };
};

const roles = {
  "guided-overview": {
    role: "guided_overview",
    outcome: "full_storefront_checkout_and_operator_tour",
    capture_authority: captureAuthorities.guided_recording,
  },
  "purchase-delivery": {
    role: "purchase_delivery",
    outcome: "product_selection_to_completed_order_handoff",
    capture_authority: captureAuthorities.localized_recording,
  },
  "failure-recovery": {
    role: "failure_recovery",
    outcome: "failed_order_to_manual_retry_and_recovered",
    capture_authority: captureAuthorities.localized_recording,
  },
};

const mediaAssets = [];
const guidedVideos = {};
for (const locale of ["ko", "en"]) {
  for (const [slug, role] of Object.entries(roles)) {
    const videoPath = `videos/${locale}/${slug}.mp4`;
    const posterPath = `posters/${locale}/${slug}.png`;
    const captionsPath = `captions/${locale}/${slug}.vtt`;
    const timelinePath = `timelines/${locale}/${slug}.json`;
    const [videoBytes, posterBytes, captionsBytes, timelineBytes] = await Promise.all([
      read(relativeMedia(videoPath)),
      read(relativeMedia(posterPath)),
      read(relativeMedia(captionsPath)),
      read(relativeMedia(timelinePath)),
    ]);
    const common = {
      locale,
      runtime_locale: locale === "ko" ? "ko_KR" : "en_US",
      role: role.role,
      outcome: role.outcome,
      capture_authority: role.capture_authority.file,
      capture_authority_sha256: role.capture_authority.sha256,
      continuous_runtime_capture: true,
      time_compression: false,
      metadata_stripped: true,
    };
    const info = videoInfo(path.join(mediaRoot, videoPath));
    mediaAssets.push({
      asset_id: `PF07-VIDEO-${locale.toUpperCase()}-${slug.toUpperCase().replaceAll("-", "_")}`,
      file: relativeMedia(videoPath),
      kind: "video",
      ...common,
      ...info,
      sha256: sha256(videoBytes),
    });
    mediaAssets.push({
      asset_id: `PF07-POSTER-${locale.toUpperCase()}-${slug.toUpperCase().replaceAll("-", "_")}`,
      file: relativeMedia(posterPath),
      kind: "poster",
      ...common,
      source_video: relativeMedia(videoPath),
      ...pngInfo(posterBytes),
      sha256: sha256(posterBytes),
    });
    mediaAssets.push({
      asset_id: `PF07-CAPTIONS-${locale.toUpperCase()}-${slug.toUpperCase().replaceAll("-", "_")}`,
      file: relativeMedia(captionsPath),
      kind: "captions",
      format: "WEBVTT",
      ...common,
      source_video: relativeMedia(videoPath),
      bytes: captionsBytes.length,
      sha256: sha256(captionsBytes),
    });
    mediaAssets.push({
      asset_id: `PF07-TIMELINE-${locale.toUpperCase()}-${slug.toUpperCase().replaceAll("-", "_")}`,
      file: relativeMedia(timelinePath),
      kind: "timeline",
      format: "JSON",
      ...common,
      source_video: relativeMedia(videoPath),
      bytes: timelineBytes.length,
      sha256: sha256(timelineBytes),
    });
    if (slug === "guided-overview") {
      guidedVideos[`${locale}-guided-overview.mp4`] = {
        locale: common.runtime_locale,
        media_kind: "guided-overview",
        file: relativeMedia(videoPath),
        sha256: sha256(videoBytes),
        ...info,
        poster: { file: relativeMedia(posterPath), sha256: sha256(posterBytes) },
        captions: { file: relativeMedia(captionsPath), sha256: sha256(captionsBytes) },
        timeline: { file: relativeMedia(timelinePath), sha256: sha256(timelineBytes) },
        continuous_capture: true,
        full_content_view: true,
        time_compression: false,
      };
    }
  }
}

const existingProofPath = path.join(mediaRoot, "execution-proof.json");
const existingProof = JSON.parse(await fs.readFile(existingProofPath, "utf8"));
const executionProof = {
  ...existingProof,
  schema_version: 3,
  release,
  recording_script: captureAuthorities.localized_recording.file,
  recording_script_sha256: captureAuthorities.localized_recording.sha256,
  guided_recording_script: captureAuthorities.guided_recording.file,
  guided_recording_script_sha256: captureAuthorities.guided_recording.sha256,
  guided_videos: guidedVideos,
};
const executionProofBytes = Buffer.from(`${JSON.stringify(executionProof, null, 2)}\n`);
await fs.writeFile(existingProofPath, executionProofBytes);

const mediaManifest = {
  schema: "pf07.localized-showcase-media-manifest.v3",
  state: "CURRENT_RELEASE_BOUND",
  case_id: "pf07",
  classification: "PUBLIC_SANITIZED_LOCALIZED_RUNTIME_MEDIA",
  metadata_stripped: true,
  release,
  execution_proof: {
    file: "assets/media/pf07/execution-proof.json",
    sha256: sha256(executionProofBytes),
  },
  capture_authorities: captureAuthorities,
  exact_asset_count: mediaAssets.length,
  locale_asset_counts: {
    ko: mediaAssets.filter((asset) => asset.locale === "ko").length,
    en: mediaAssets.filter((asset) => asset.locale === "en").length,
  },
  assets: mediaAssets,
};

await Promise.all([
  fs.writeFile(
    path.join(mediaRoot, "current-ui-manifest.json"),
    `${JSON.stringify(currentUiManifest, null, 2)}\n`,
  ),
  fs.writeFile(
    path.join(mediaRoot, "media-manifest.json"),
    `${JSON.stringify(mediaManifest, null, 2)}\n`,
  ),
]);

process.stdout.write(`${JSON.stringify({
  release_tag: release.release_tag,
  current_ui_asset_count: stillAssets.length,
  localized_media_asset_count: mediaAssets.length,
  execution_proof_sha256: sha256(executionProofBytes),
}, null, 2)}\n`);
