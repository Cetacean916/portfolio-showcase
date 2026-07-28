# Junsoo Work Index

정적 포트폴리오 공개 사이트입니다. 프로젝트 데이터는
`assets/js/projects.js`에서 관리하고, PF07은 한국어·영문 전용 사례
페이지를 사용합니다.

## PF07의 현재 공개 경계

- 현재 제품 전달: `1.0.8 / pf07-v1.0.8`
- 현재 공개 소스:
  `db83775222f840df2429937e6d3baa73af42a611`
- 제품 Release:
  <https://github.com/Cetacean916/oddroom-woo-orderops/releases/tag/pf07-v1.0.8>
- 한국어 사례:
  <https://cetacean916.github.io/portfolio-showcase/case-pf07-ko.html>
- English case:
  <https://cetacean916.github.io/portfolio-showcase/case-pf07-en.html>

PF07 페이지의 구매·운영 영상과 백엔드 수락 점수는 정확한 1.0.6 실행
기록입니다. 현재 다운로드·제어 갱신·게시 후 영수증은 1.0.8
전달 근거입니다. 두 identity를 합치거나 영상을 1.0.8 기록으로
이름 바꾸면 안 됩니다.

## 로컬에서 실제 페이지 보기

이 폴더에서 정적 서버를 실행합니다.

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

브라우저에서 다음 주소를 확인합니다.

- <http://127.0.0.1:4173/case-pf07-ko.html>
- <http://127.0.0.1:4173/case-pf07-en.html>

디자인 변경은 먼저 실제 페이지를 완성한 뒤 데스크톱·모바일 화면을
직접 보고 판단합니다. 각 작업의 1차 완성 전에는 검증기나 기계적
판정을 사용하지 않습니다.

## 자산 동기화

`npm run sync`는 등록 준비 원본과 현재 PF07 공개 미디어를 다시
`assets/media/`에 동기화하는 유지보수 명령입니다.

```bash
npm run sync
```

이 명령은 자산 폴더를 갱신하므로, 정확한 원본 경로와 변경 범위를
확인한 작업에서만 사용합니다. PF07 실행 미디어는
`assets/media/pf07/media-manifest.json`과
`current-ui-manifest.json`에 기록된 1.0.6 실행본을 보존합니다.

## 구형 검증 도구

다음 명령은 PF07 1.0.3 시기의 manifest·CASE gallery·영상 규격에
고정된 역사적 도구입니다.

```bash
npm run legacy:validate
npm run legacy:smoke
```

현재 PF07이나 전체 사이트의 완료 판정에 사용하면 안 됩니다. 해당
도구를 현대화하는 별도 작업에서만 실행하세요. 과거 실행 결과 JSON은
현행 PASS처럼 오인되지 않도록 현재 트리에서 제거했으며 Git 이력에는
남아 있습니다.

현재 공개 변경의 최소 후점검은 다음 범위로 제한합니다.

- 변경한 JavaScript와 JSON의 구문
- 페이지가 참조하는 실제 파일과 공개 URL
- 한국어·영문 데스크톱·모바일 직접 화면
- 브라우저 콘솔과 네트워크의 변경 면 오류
- 공개 Pages가 승인된 Git 커밋과 같은 내용을 제공하는지 여부

후점검은 구현을 대신하지 않으며, 오래된 도구를 통과시키기 위해
페이지나 증거 identity를 축소·변형하지 않습니다.

## 공개와 비공개 경계

공개 대상은 정적 사이트 루트, `assets/`, `demos/`, `.nojekyll`,
`robots.txt`, `sitemap.xml`, `site.webmanifest`입니다.

다음 항목은 공개하면 안 됩니다.

- 등록용 비공개 문구와 내부 보고서
- PF07 런타임 상태·복구 키·자격증명·원본 비공개 증거
- 로컬 절대 경로가 들어간 로그와 스크린샷
- 임시 브라우저 프로필·캐시·검증 산출물

Git 작업은 등록된 curated Git worktree에서만 하고, 별도의 비-Git
편집 원본을 Git worktree로 바꾸지 않습니다. 정확한 로컬 경로와
공개 경계는 비공개 상위 레지스트리에서 확인하며, 저장소 안에서는
`GOVERNANCE.md`를 따릅니다.
