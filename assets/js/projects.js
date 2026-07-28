window.PORTFOLIO_PROJECTS = [
  {
    id: "oddroom", code: "WEB 01", filters: ["web"], accent: "coral",
    title: "OddRoom 14페이지 상용 사이트", short: "서비스, 가격, 사례, 문의를 연결한 반응형 브랜드 사이트",
    summary: "14개 역할 페이지와 메뉴, 탭, 필터, 범위 선택, 상담 브리프를 구현하고 GitHub Pages에 공개했습니다.",
    image: "assets/media/oddroom/main-image.png", gallery: ["assets/media/oddroom/detail-01-overview.png", "assets/media/oddroom/detail-02-flow.png", "assets/media/oddroom/detail-03-result.png"],
    facts: [["14", "공개 페이지"], ["2", "반응형 규격"], ["PASS", "배포 검증"]],
    proof: ["14개 HTML 페이지와 404 화면", "데스크톱·모바일 브라우저 스모크", "공개 URL과 정적 배포 산출물"],
    problem: "페이지가 많아도 각 화면의 역할과 구매 흐름이 분리되지 않으면 사용자가 가격과 다음 행동을 놓칩니다.",
    solution: "홈, 서비스, 가격, 사례, 문의를 다른 판단 단계로 설계하고 모든 주요 버튼과 동적 UI를 실제 페이지에 연결했습니다.",
    included: ["페이지 역할과 구매 흐름 설계", "반응형 HTML/CSS/JavaScript", "탭·필터·폼 등 합의한 동적 UI", "메타 정보·404·공개 전 QA"],
    excluded: ["신규 촬영·원고 대필", "회원·결제·복잡한 CMS", "광고 운영·상시 유지보수", "실제 매출 성과 보장"],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages", "반응형·접근성 QA"],
    disclosure: "자체 기획한 가상 브랜드 상용 사이트 포트폴리오입니다. 가격과 화면 수치는 실제 고객 성과가 아닙니다.",
    liveUrl: "https://cetacean916.github.io/oddroom-launch/"
  },
  {
    id: "pf01", code: "PF01", filters: ["automation"], accent: "teal",
    title: "AI 고객문의 요약·분류 자동화", short: "문의 요약, 우선순위, 담당팀, 답변 초안을 한 흐름으로",
    summary: "샘플 문의를 분류해 CSV·시트형 결과와 고우선순위 알림 계약까지 확인하는 자동화입니다.",
    image: "assets/media/pf01/main-image.png", gallery: ["assets/media/pf01/detail-01-overview.png", "assets/media/pf01/detail-02-flow.png", "assets/media/pf01/detail-03-result.png"], video: "assets/media/pf01/demo-video.mp4", videoPoster: "assets/media/pf01/video-poster.png",
    facts: [["15", "별도 실연동 처리"], ["4", "별도 실연동 알림"], ["0", "샘플 실행 처리 오류"]],
    proof: ["비식별 현행 실행 근거 요약 화면", "정상·오류·경계 테스트", "CSV·시트·알림 출력 계약"],
    problem: "반복 문의를 사람이 처음부터 읽고 분류하면 긴급 문의의 첫 대응이 늦어집니다.",
    solution: "요약, 카테고리, 우선순위, 담당팀, 답변 초안을 생성하고 결과 파일과 알림 대상으로 분리합니다.",
    included: ["문의 요약·분류·우선순위", "담당팀과 답변 초안", "CSV 또는 Google Sheets 출력", "정상·오류 테스트 리포트"],
    excluded: ["운영 서버 배포", "외부 API·SaaS 사용료", "대량 개인정보 처리", "AI 정확도 100% 보장"],
    tech: ["Python", "AI 연동 구조", "Google Sheets", "Slack·Email 계약", "CSV"],
    disclosure: "비식별 샘플 데이터로 제작·검증한 자체 포트폴리오입니다. 실제 계정 연동은 의뢰인 권한으로 별도 검증합니다.",
    demo: {
      url: "demos/pf01/",
      summary: "비식별 기준·합성 문의뿐 아니라 직접 작성한 문의도 즉시 분류해 요약, 우선순위, 담당팀과 답변 초안을 확인할 수 있습니다.",
      boundary: "공개 데모는 외부 AI 연결 없는 키워드 점수 방식입니다. 실제 제작 시에는 의뢰인이 제공하거나 사용을 승인한 AI API, 사내 API 또는 온프레미스 모델에 연동할 수 있으며 계정·사용료·보안 정책은 별도 협의합니다."
    },
    videoSummary: "현행 공개 체험판에서 합성 문의 생성, 직접 문의 입력, 키워드 점수 분류, 분류 근거와 답변 초안, CSV 결과를 순서대로 안내합니다. 실제 AI·Google Sheets·Slack 실행 근거는 별도 패키지 증거로 구분합니다."
  },
  {
    id: "pf02", code: "PF02", filters: ["automation"], accent: "blue",
    title: "폼·웹훅 시트 저장 및 알림", short: "신청 입력을 검증해 시트와 팀 알림으로 전달",
    summary: "필수값, 중복, 알림 실패를 분리하고 공유 비밀 요청 인증과 외부 식별자 마스킹을 적용한 자동화입니다.",
    image: "assets/media/pf02/main-image.png", gallery: ["assets/media/pf02/detail-01-overview.png", "assets/media/pf02/detail-02-flow.png", "assets/media/pf02/detail-03-result.png"], video: "assets/media/pf02/demo-video.mp4", videoPoster: "assets/media/pf02/video-poster.png",
    facts: [["4", "핵심 예외"], ["2", "출력 채널"], ["PASS", "보안 게이트"]],
    proof: ["웹훅 입력·검증 결과", "중복·알림 실패 기록", "공유 비밀 요청 인증·식별자 마스킹"],
    problem: "상담 신청을 수동으로 옮기거나 알림을 놓치면 응답이 늦고 리드가 유실됩니다.",
    solution: "폼·웹훅을 인증·검증한 뒤 시트형 결과로 저장하고 Slack 또는 Email 알림 상태를 함께 기록합니다.",
    included: ["입력 1종과 필수값 검증", "Google Sheets 또는 시트형 저장", "Slack 또는 Email 알림", "누락·중복·실패 테스트"],
    excluded: ["결제 웹훅", "대량 트래픽 운영", "CRM 전체 구축", "외부 계정·SaaS 비용"],
    tech: ["Python", "Google Apps Script 계약", "Google Sheets", "Slack·Email", "Webhook"],
    disclosure: "비식별 샘플과 로컬 대체 출력으로 검증한 자체 포트폴리오입니다. 외부 계정 연결은 고객 권한으로 마무리합니다.",
    demo: {
      url: "demos/pf02/",
      summary: "정상, 인증 실패, 누락, 중복, 외부 알림 실패를 재현하고 성공 결과는 사용자가 허용한 로컬 기기 알림으로 직접 확인합니다.",
      boundary: "Google Sheets, Slack, Email로 실제 데이터를 전송하지 않습니다. 로컬 기기 알림은 버튼을 누른 뒤 허용한 경우에만 비식별 결과를 표시합니다."
    },
    videoSummary: "현행 공개 체험판에서 정상 접수와 인증·검증·행 저장·알림 재현, 주요 예외 시나리오, 사용자 동의형 로컬 기기 알림을 순서대로 안내합니다. 실제 Google Sheets·Slack·Email 실행 근거는 별도 패키지 증거로 구분합니다."
  },
  {
    id: "pf03", code: "PF03", filters: ["automation", "data"], accent: "green",
    title: "엑셀·CSV 정리 및 리포트", short: "정상·오류·중복 파일과 요약 리포트를 자동 생성",
    summary: "샘플 21행을 정상 8행, 오류 11행, 중복 2행으로 분리하고 자동 테스트 7건으로 결과와 경로 이식성을 대조했습니다.",
    image: "assets/media/pf03/main-image.png", gallery: ["assets/media/pf03/detail-01-overview.png", "assets/media/pf03/detail-02-flow.png", "assets/media/pf03/detail-03-result.png"], video: "assets/media/pf03/demo-video.mp4", videoPoster: "assets/media/pf03/video-poster.png",
    facts: [["8", "정상 행"], ["11", "오류 행"], ["2", "중복 행"]],
    proof: ["결과 CSV 3종", "요약 Excel 리포트", "자동 테스트 7건 PASS"],
    problem: "날짜와 연락처 형식, 중복, 필수값 오류를 매번 손으로 찾으면 누락과 판단 차이가 생깁니다.",
    solution: "합의한 컬럼과 검수 규칙을 적용해 정상·오류·중복을 분리하고 같은 건수를 리포트와 테스트에서 확인합니다.",
    included: ["CSV·Excel 입력 1종", "합의한 정리·검수 규칙", "정상·오류·중복 결과", "요약 리포트와 테스트 기록"],
    excluded: ["회계·세무 최종 판단", "운영 DB 직접 연동", "대용량 최적화", "장기 운영 대행"],
    tech: ["Python", "pandas", "openpyxl", "CSV·XLSX", "pytest"],
    disclosure: "비식별 샘플 21행으로 결과와 테스트를 일치시킨 자체 제작 사례입니다.",
    demo: {
      url: "demos/pf03/",
      summary: "샘플 21행을 직접 처리해 정상 8행, 오류 11행, 중복 2행으로 분리하고 결과 CSV를 내려받을 수 있습니다.",
      boundary: "브라우저 안에서 공개 샘플을 재현하는 체험판입니다. 별도 패키지의 Python 실행과 자동 테스트 7건은 검증 근거로 분리해 표시합니다."
    },
    videoSummary: "현행 공개 체험판에서 샘플 21행 처리, 정상·오류·중복 결과 확인과 CSV 저장 흐름을 순서대로 보여줍니다. Python 패키지 실행 근거와 자동 테스트 7건은 별도 검증 자료입니다."
  },
  {
    id: "pf04", code: "PF04", filters: ["automation", "web"], accent: "navy",
    title: "휴가·출장 신청 승인 보드", short: "신청, 팀 캘린더, 승인·반려, CSV 이력을 로컬 웹 화면으로",
    summary: "Node.js 로컬 HTTP API와 정적 HTML UI에서 신청 검증, 팀·기간 필터, 승인 충돌, CSV 내보내기를 확인했습니다.",
    image: "assets/media/pf04/main-image.png", gallery: ["assets/media/pf04/detail-01-overview.png", "assets/media/pf04/detail-02-flow.png", "assets/media/pf04/detail-03-result.png"], video: "assets/media/pf04/demo-video.mp4", videoPoster: "assets/media/pf04/video-poster.png",
    facts: [["3", "초기 신청"], ["1", "승인 대기"], ["2", "처리 완료"]],
    proof: ["작동 데스크톱 웹 화면", "신청·승인·반려·CSV", "360px~데스크톱 반응형"],
    problem: "신청과 승인 이력이 메일, 메신저, 엑셀에 흩어지면 대기 상태와 팀 일정을 함께 보기 어렵습니다.",
    solution: "신청 등록과 검증, 팀 캘린더, 승인·반려, 처리 이력, CSV 저장을 같은 업무 흐름으로 묶었습니다.",
    included: ["신청 등록과 필수값 검증", "목록·필터·팀 캘린더", "승인·반려 상태 처리", "CSV와 테스트 기록"],
    excluded: ["더존 ERP 직접 연동", "전자결재 전체 구축", "복잡한 로그인·권한", "운영 DB·장기 유지보수"],
    tech: ["Node.js 22", "Local HTTP API", "HTML", "CSS·JavaScript", "CSV export"],
    disclosure: "가상 직원·신청 데이터로 제작한 자체 포트폴리오입니다. 실제 인사 규정과 권한은 별도 설계 대상입니다.",
    demo: {
      url: "demos/pf04/",
      summary: "가상 신청을 추가하고 승인·반려한 뒤 팀·상태 필터와 CSV 내보내기까지 직접 조작할 수 있습니다.",
      boundary: "브라우저 메모리에서 동작하는 공개 샘플 체험판입니다. 실제 인사 시스템, 계정, 서버 데이터에는 연결되지 않습니다."
    },
    videoSummary: "현행 공개 체험판에서 신청 생성, 승인·반려, 팀·상태 필터와 CSV 저장 흐름을 순서대로 보여줍니다. Node.js 패키지 검증은 별도 실행 근거입니다."
  },
  {
    id: "pf06", code: "PF06", filters: ["backend"], accent: "red",
    title: "Spring Boot API 오류 수정", short: "500 오류를 재현하고 400·409·201 응답과 테스트로 증명",
    summary: "입력 검증, 예외 처리, 중복 충돌을 수정하고 MockMvc 테스트 5건과 격리 실행 패키지로 재검증했습니다.",
    image: "assets/media/pf06/main-image.png", gallery: ["assets/media/pf06/detail-01-overview.png", "assets/media/pf06/detail-02-flow.png", "assets/media/pf06/detail-03-result.png"], video: "assets/media/pf06/demo-video.mp4",
    facts: [["500→400", "검증 오류"], ["409", "중복 충돌"], ["5/5", "자동 테스트"]],
    proof: ["before 500·after 400/201/409", "MockMvc 자동 테스트 5건", "48.67초 실제 실행 영상"],
    problem: "예측 가능한 잘못된 입력도 500으로 끝나면 호출자가 원인을 알기 어렵고 같은 오류가 반복됩니다.",
    solution: "검증과 도메인 충돌을 명시적인 400·409 응답으로 나누고 정상 201과 함께 회귀 테스트로 고정했습니다.",
    included: ["API 1개 내 합의한 오류", "재현과 수정 코드", "정상·오류·충돌 테스트", "before·after 근거와 노트"],
    excluded: ["운영 DB 직접 수정", "인증·권한 전면 재설계", "결제·정산 핵심 로직", "운영 배포·장기 유지보수"],
    tech: ["Java 21", "Spring Boot", "MockMvc", "JUnit", "H2·Maven"],
    disclosure: "로컬 H2와 더미 요청으로 재현·수정한 자체 제작 사례입니다. 운영 배포와 운영 DB 변경은 포함하지 않습니다.",
    videoSummary: "before 500 재현부터 after 400·201·409 응답과 MockMvc 자동 테스트 5건까지 실제 실행 화면으로 확인합니다."
  },
  {
    id: "pf07", code: "PF07", publicCode: "OFFSET", filters: ["automation", "backend", "web"], accent: "blue",
    caseUrl: "case-pf07-ko.html",
    title: "OFFSET — 구매와 주문 운영", short: "고객의 구매 경험은 온전히, 운영자의 주문 관리는 자연스럽게.",
    summary: "상품을 발견하고 주문을 마치는 과정과, 접수된 주문을 확인하고 필요한 조치를 이어가는 운영 환경을 서로 독립적으로 설계했습니다.",
    image: "assets/media/pf07/current-ui/ko/storefront-home-desktop.png",
    gallery: ["assets/media/pf07/current-ui/ko/storefront-shop-desktop.png", "assets/media/pf07/current-ui/ko/operator-console-desktop.png", "assets/media/pf07/current-ui/ko/runtime-hub-desktop.png"],
    facts: [["2", "독립된 이용 경험"], ["주문 완료 후", "운영 인계"], ["KO · EN", "언어별 경험"]],
    proof: ["실제 WooCommerce·outbox·n8n 경로", "503 실패 후 2회차 200 복구", "보호된 HubSpot·Slack 연결 관측"],
    problem: "주문을 수동으로 CRM과 메신저에 옮기면 누락·중복·부분 성공을 판별하기 어렵습니다.",
    solution: "주문 사실을 outbox에 한 번 기록하고, 주문별 직렬화·서명 검증·write-once checkpoint·재시도·재조정을 같은 운영 흐름으로 묶었습니다.",
    included: ["한국어 중심·영어 전용 상점과 운영 화면", "credential-free DEMO_MODE", "보호된 CONNECTED_MODE", "제한 재시도·수동 복구·reconciliation", "그래픽 실행 허브와 패키지 소유 식별자"],
    excluded: ["실결제·실고객·실매출 처리", "모든 WooCommerce lifecycle·chargeback", "고가용성·production SLA·enterprise scale", "formal exactly-once delivery", "발송 후 응답 유실 구간의 절대적 제거"],
    tech: ["WordPress", "WooCommerce", "PHP", "Action Scheduler", "n8n", "HubSpot API", "Slack API", "Docker Compose"],
    disclosure: "합성 상품·주문과 0 KRW 비금전 경로로 검증한 자체 제작 사례입니다. 실제 도입은 수신자 계정·권한·데이터 범위에 맞춰 다시 검증합니다.",
    sourceUrl: "https://github.com/Cetacean916/oddroom-woo-orderops",
    refinement: {
      mediaBase: "assets/media/pf07/refinement",
      repositoryUrl: "https://github.com/Cetacean916/oddroom-woo-orderops",
      sourceUrl: "https://github.com/Cetacean916/oddroom-woo-orderops/tree/pf07-v1.0.7",
      currentDelivery: {
        buildId: "pf07-build-e54194b1253076a8c414",
        artifactSetSha256: "1586bb529d1b7919d6ba7c1ac2654e26fbcb9ad05e65bbb9aa1b9481327fbf55",
        publicationState: "PUBLIC_PACKAGE_RELEASE_ACTIVE",
        releaseTag: "pf07-v1.0.7",
        immutablePredecessorTag: "pf07-v1.0.6"
      },
      releaseUrl: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/tag/pf07-v1.0.7",
      releaseAssets: [
        { filename: "pf07-windows-x64-1.0.7.zip", url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/pf07-windows-x64-1.0.7.zip", sha256: "b2aecb0b258661807900ebe6dd740b48ac3a8a5d2d10de97b46bd0c3c331b2d2" },
        { filename: "pf07-windows-kvm-test-kit-1.0.7.zip", url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/pf07-windows-kvm-test-kit-1.0.7.zip", sha256: "985de5cf49946e3486587807c8cf44db9834eff4f434ccd3ec08ed97e205b56e" },
        { filename: "pf07-macos-universal-1.0.7.zip", url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/pf07-macos-universal-1.0.7.zip", sha256: "ea67b4e040b31edffbc47b5709259940ab9608430f8811dd8f2fe629887277f9" },
        { filename: "pf07-linux-x86_64-1.0.7.tar.gz", url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/pf07-linux-x86_64-1.0.7.tar.gz", sha256: "ed5fe0acf7b4f9c41be496c96da2fd1a70d91f58cfcfd603f47add896d12f10d" },
        { filename: "pf07-linux-server-1.0.7.tar.gz", url: "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/pf07-linux-server-1.0.7.tar.gz", sha256: "20fad16518b71c52c6e8cc0a824966ab7b19d447954da46af01b915c1ffcee41" }
      ],
      evidenceUrls: [
        "https://github.com/Cetacean916/oddroom-woo-orderops/tree/pf07-v1.0.7",
        "https://github.com/Cetacean916/oddroom-woo-orderops/blob/pf07-v1.0.6/evidence/refinement/public/acceptance-matrix.json",
        "https://github.com/Cetacean916/oddroom-woo-orderops/blob/pf07-v1.0.7/plugin/oddroom-orderops/tests/run.php",
        "https://github.com/Cetacean916/oddroom-woo-orderops/blob/pf07-v1.0.7/workflow/oddroom-orderops-vsl.json",
        "https://github.com/Cetacean916/oddroom-woo-orderops/blob/pf07-v1.0.7/docs/RECOVERY-RUNBOOK.md",
        "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/ARTIFACT-MANIFEST.json",
        "assets/media/pf07/PF07-1.0.7-POST-PUBLISH-RECEIPT.json",
        "https://github.com/Cetacean916/oddroom-woo-orderops/releases/download/pf07-v1.0.7/PF07-RELEASE-MANIFEST.json",
        "assets/media/pf07/execution-proof.json"
      ],
      postCandidateAssets: [
        "own-ui-captures/after-completion/CASE-017_final-clean-restore-rerun_ko.png",
        "own-ui-captures/after-completion/CASE-018_platform-delivery-entrypoints.svg",
        "own-ui-captures/after-completion/CASE-019_final-observation-scorecard.svg",
        "own-ui-captures/after-completion/CASE-020_final-ci-artifact.png"
      ],
      connectedAssets: [
        "own-ui-captures/during-implementation/CASE-014_n8n-execution-evidence.svg",
        "own-ui-captures/during-implementation/CASE-015_hubspot-deal-contact-evidence.svg",
        "own-ui-captures/during-implementation/CASE-016_slack-delivery-evidence.svg"
      ],
      locales: {
        ko: {
          htmlLang: "ko", pageTitle: "OFFSET — 구매 경험과 주문 운영", metaDescription: "고객에게는 자연스러운 구매 경험을, 운영자에게는 이어지는 주문 관리를 제공하는 상점·운영 자동화 사례.",
          nav: { skip: "사례 내용으로 이동", work: "전체 작업", service: "자동화 서비스", standard: "검증 기준", back: "목록으로", home: "Junsoo Work Index 홈", menu: "주요 메뉴" },
          footer: ["Junsoo Work Index · 자체 제작 포트폴리오", "실제 도입은 수신자 계정·권한·데이터 범위에 맞춰 확정합니다."],
          orientation: {
            eyebrow: "PROJECT AT A GLANCE",
            title: "각자의 자리에서,\n필요한 경험에 집중하도록.",
            body: "구매 과정은 운영 정보와 분리하고, 주문이 끝난 뒤에는 상태 확인과 복구에 필요한 정보만 운영으로 이어지도록 설계했습니다.",
            summary: [
              ["담당 범위", "서비스 구조 · UI/UX · 주문 자동화 · 배포"],
              ["핵심 기술", "WooCommerce · PHP · n8n · Docker"],
              ["구현 결과", "구매와 운영을 분리하고 상태·재시도·복구를 연결"],
              ["확인 근거", "Linux 실제 실행 · 5종 배포 파일 · 공개 실행 영상"]
            ]
          },
          overview: {
            eyebrow: "SERVICE OVERVIEW",
            title: "고객의 구매와 주문 관리,\n각자의 관점에서.",
            description: "고객이 상품을 발견하고 주문을 마치는 과정과, 운영자가 접수된 주문을 확인하고 관리하는 과정을 각각의 관점에서 소개합니다.",
            handoff: "고객의 구매 과정은 운영과 완전히 분리됩니다. 주문이 끝난 뒤에만, 운영자가 처리할 내용이 전달됩니다.",
            shopperTitle: "고객의 구매 경험",
            shopperIntro: "운영 과정은 드러내지 않고, 상품을 살펴보는 순간부터 주문 완료까지 구매에만 집중합니다.",
            shopperSteps: [["상품 발견", "상점에서 상품과 이야기를 살펴봅니다."], ["선택과 주문", "원하는 구성을 선택하고 주문을 마칩니다."], ["주문 완료", "구매 경험은 운영 과정과 섞이지 않은 채 마무리됩니다."]],
            operatorTitle: "운영자의 주문 관리",
            operatorIntro: "완료된 주문을 이어받은 뒤, 현재 상태와 필요한 다음 조치를 분명하게 확인합니다.",
            operatorSteps: [["주문 접수", "고객이 완료한 주문이 운영 환경에 접수됩니다."], ["상태 확인", "처리 현황과 필요한 조치를 한눈에 확인합니다."], ["처리 완료", "재시도와 복구까지 같은 주문 흐름에서 이어갑니다."]]
          },
          media: {
            guidedEyebrow: "GUIDED SERVICE TOUR",
            guidedTitle: "고객의 구매부터,\n운영자의 주문 관리까지.",
            guidedSummary: "상점의 첫인상과 상품 탐색부터 주문 완료, 이후 운영자가 주문을 확인하고 처리하는 과정까지 차례로 보여드립니다.",
            detailEyebrow: "REAL USE, BY ROLE",
            detailTitle: "구매 과정과 주문 처리,\n각자의 관점에서.",
            detailSummary: "고객이 상품을 선택하고 주문을 마치는 과정과, 운영자가 접수된 주문을 확인하고 필요한 조치를 이어가는 과정을 따로 확인할 수 있습니다.",
            items: [
              { id: "guided", label: "전체 서비스 소개", title: "고객이 구매하고,\n운영자가 주문을 이어받는 과정", summary: "각 주요 페이지의 전체 구성을 먼저 살펴본 뒤, 상점 탐색과 주문 완료, 운영자의 주문 확인까지 실제 크기로 차례로 보여드립니다.", duration: "약 1분 50초", src: "assets/media/pf07/videos/ko/guided-overview.mp4", poster: "assets/media/pf07/posters/ko/guided-overview.png", captions: "assets/media/pf07/captions/ko/guided-overview.vtt", chapters: [["00:00", "서비스 준비"], ["00:11", "상점 전체"], ["00:37", "제품 비교"], ["00:49", "제품 상세"], ["01:08", "장바구니"], ["01:14", "주문하기"], ["01:23", "주문 완료"], ["01:34", "운영자의 주문 확인"]] },
              { id: "purchase", label: "구매와 주문 확인", title: "상품 선택부터,\n운영자의 주문 확인까지", summary: "고객의 구매 과정이 끝난 뒤 운영자가 같은 주문을 어떻게 이어받는지 보여드립니다.", duration: "약 49초", src: "assets/media/pf07/videos/ko/purchase-delivery.mp4", poster: "assets/media/pf07/posters/ko/purchase-delivery.png", captions: "assets/media/pf07/captions/ko/purchase-delivery.vtt", chapters: [["00:01", "서비스 준비"], ["00:08", "상점 둘러보기"], ["00:14", "제품 살펴보기"], ["00:18", "제품 선택"], ["00:24", "주문 전 확인"], ["00:28", "데모 주문"], ["00:32", "주문 접수"], ["00:35", "운영 목록"], ["00:39", "주문 처리"], ["00:43", "처리 완료"], ["00:46", "전달 결과"]] },
              { id: "recovery", label: "실패와 복구", title: "실패한 주문을,\n다시 정상 흐름으로", summary: "운영자가 같은 주문의 실패 상태를 확인하고 다시 처리하여 복구 완료까지 이어가는 과정입니다.", duration: "약 24초", src: "assets/media/pf07/videos/ko/failure-recovery.mp4", poster: "assets/media/pf07/posters/ko/failure-recovery.png", captions: "assets/media/pf07/captions/ko/failure-recovery.vtt", chapters: [["00:01", "처리 대기"], ["00:03", "오류 상황"], ["00:07", "확인이 필요한 주문"], ["00:14", "정상 처리로 전환"], ["00:18", "다시 처리"], ["00:19", "처리 재개"], ["00:23", "복구 완료"]] }
            ]
          },
          breadcrumb: "전체 작업 / 커머스 자동화", eyebrow: "COMMERCE + ORDER OPERATIONS", title: "구매 경험은 온전히,\n주문 운영은 이어지도록.",
          lead: "고객과 운영자, 각자의 과정에 맞춘 커머스 운영 시스템.", summary: "고객은 상품을 발견하고 주문을 마치는 데 집중하고, 운영자는 접수된 주문의 상태와 필요한 조치를 자연스럽게 이어서 관리합니다.",
          sourceAction: "공개 소스 보기", releaseAction: "최신 배포판 보기", mediaProofAction: "영상 기록 보기", overviewAction: "서비스 둘러보기", languageLabel: "언어", facts: [["2", "독립된 사용자 여정"], ["끝까지", "주문 상태 추적"], ["KO · EN", "현지화 경험"]],
          problemTitle: "주문 이후의 상태가 보이지 않으면,\n운영은 다시 수작업이 됩니다.", problem: "주문이 접수돼도 CRM 기록과 팀 알림이 각각 어디까지 처리됐는지 알 수 없으면 누락과 중복 확인이 반복됩니다.",
          solutionTitle: "주문마다 진행 상태와\n다음 조치를 남겼습니다.", solution: "주문을 한 번 기록하고, 완료한 단계는 다시 반복하지 않으며, 실패한 단계만 제한적으로 재시도하고 운영자가 복구할 수 있게 구성했습니다.",
          operations: {
            eyebrow: "ORDER CONTINUITY",
            title: "주문이 끝난 뒤에도,\n필요한 일만 이어집니다.",
            description: "주문은 한 번 남기고, 완료된 단계는 유지하며, 문제가 생긴 지점만 다시 처리합니다.",
            items: [
              ["주문을 안전하게 남깁니다.", "결제가 끝난 주문을 운영 기록으로 보관해 상태 확인의 기준으로 삼습니다.", "ORDER RETAINED"],
              ["필요한 곳에만 전달합니다.", "고객·거래 기록과 팀 알림에 필요한 주문 정보만 순서대로 연결합니다.", "CRM · SALES · TEAM"],
              ["멈춘 단계부터 복구합니다.", "완료한 작업은 반복하지 않고 실패 지점만 제한적으로 재시도하거나 운영자가 다시 처리합니다.", "RETRY · RECOVERY"]
            ]
          },
          pathTitle: "완료된 주문이,\n필요한 곳까지 이어지는 과정", pathIntro: "고객이 주문을 마치면 주문 정보를 안전하게 남기고, 고객 기록과 거래 정보, 팀 알림이 필요한 순서대로 이어집니다.",
          pathSteps: [["01", "주문 완료", "고객이 상품과 주문 정보를 확정합니다."], ["02", "주문 보관", "완료된 주문 정보를 잃지 않도록 남깁니다."], ["03", "순서대로 처리", "한 주문씩 필요한 전달을 이어갑니다."], ["04", "연결 확인", "올바른 주문 정보인지 확인합니다."], ["05", "기록과 알림", "고객 기록과 팀 알림에 반영합니다."]],
          surfacesTitle: "구매자와 운영자가 각자 필요한 화면", surfacesIntro: "한 상점 런타임을 한국어 중심·영어 전용 표현으로 전환하며, 상점 식별자와 주문 상태는 유지합니다.",
          surfaces: [["상점", "상품·장바구니·비금전 checkout·주문 정보를 반응형으로 구성했습니다."], ["운영 콘솔", "정상·재시도·수동 판정·복구·재조정을 같은 event ledger에서 확인합니다."], ["그래픽 허브", "시작·상태·언어·모드·초기화를 단말 명령 없이 조작하도록 연결했습니다."], ["DEMO_MODE", "HubSpot·Slack 자격 증명 없이 실제 WooCommerce·outbox·n8n 경로를 결정적 어댑터로 실행합니다."], ["CONNECTED_MODE", "보호된 수신자 자격 증명을 사용하며 토큰과 원격 ID 전체값을 화면에 표시하지 않습니다."]],
          recoveryTitle: "일시적인 실패도,\n같은 주문에서 이어집니다.", recoveryIntro: "처리가 잠시 멈춰도 주문을 잃거나 처음부터 반복하지 않습니다. 멈춘 지점을 확인하고 필요한 단계만 다시 이어서 완료합니다.", recoveryLabels: ["한 번에 완료", "잠시 대기 후 재시도", "같은 주문으로 복구 완료"],
          connectedTitle: "완료된 주문이,\n필요한 곳까지 이어지도록.", connectedIntro: "구매가 끝난 뒤 필요한 주문 정보만 고객 관리와 거래 기록, 팀 알림으로 전달합니다. 이미 끝난 단계는 되풀이하지 않습니다.", connectedLabels: ["고객 기록", "거래 기록", "주문 알림"],
          connectedEvidenceTitle: "연결 결과를 화면 증거로 확인", connectedEvidenceIntro: "보호 값은 마스킹하고 n8n·HubSpot·Slack 결과의 상관관계만 공개-safe 패널로 연결했습니다.",
          packageTitle: "사용 환경에 맞는\n배포 파일을 제공합니다.", packageIntro: "Windows, macOS, Linux에서 시작할 수 있는 배포 파일과 첫 실행 안내를 함께 제공합니다. 각 환경에서 확인된 범위도 숨기지 않고 구분했습니다.",
          packages: [["Windows", "그래픽 실행 파일과 별도 KVM 확인 도구", "실행 파일 제공 · 실제 Windows 확인 별도"], ["macOS", "앱 실행 진입점과 최초 실행 안내", "앱 파일 제공 · 서명·공증 별도"], ["Linux local", "원클릭 런처와 로컬 관리 허브", "실제 허브 시작·주문·운영 확인"], ["Linux server", "서버용 실행 파일과 HTTPS 연결 안내", "배포 파일 제공 · 환경별 실행 확인 필요"]],
          downloadLabels: ["Windows x64 구매자 패키지", "Windows KVM 테스트 키트", "macOS universal 패키지", "Linux local x86_64", "Linux server x86_64"], downloadAction: "직접 다운로드", releaseAvailability: "Windows · macOS · Linux용 다운로드 제공",
          downloadGroupTitle: "플랫폼별 다운로드 보기", downloadGroupIntro: "파일명과 SHA-256을 확인한 뒤 필요한 환경의 패키지를 받을 수 있습니다.",
          finalProofTitle: "공개 1.0.7 배포와 제어 갱신 확인", finalProofIntro: "정식 1.0.7 Linux 패키지로 공개 1.0.6의 데이터와 연결 설정을 이어받아 다섯 서비스를 준비하고, 상점과 관리자 경로를 확인한 뒤 데이터 보존 상태로 중지했습니다. 구매·운영 영상은 아래에 명시한 1.0.6 실행 기록입니다.", finalProofLabels: ["공개 1.0.6 → 1.0.7 제어 갱신 PASS", "5개 서비스 · ready PASS 100% · 데이터 보존 중지", "Windows·macOS·Linux 배포 파일 5종", "commit 1b42e6a · build pf07-build-e54194b1253076a8c414"],
          videoTitle: "실제 실행과 복구 관측", videoIntro: "최종 패키지의 주문 처리와 실패·수동 재시도·복구를 연속 화면으로 확인합니다.", recoveryVideoTitle: "실패 → 재시도 → 복구", recoveryVideoSummary: "실패 worker, 수동 재시도, 복구 worker와 recovered 수렴을 같은 이벤트에서 보여줍니다.", normalVideoTitle: "주문 접수 → 외부 전달 → 완료", normalVideoSummary: "실제 WooCommerce 비금전 주문, outbox pending, 화면에 드러난 worker, completed 수렴을 연속 녹화했습니다.", videoFallback: "이 브라우저는 실행 영상을 지원하지 않습니다.",
          videoLanguageBoundaryTitle: "한국어 런타임 실행 기록", videoLanguageBoundary: "이 페이지의 연속 영상은 한국어 1.0.6 런타임에서 기록했습니다. 영어 페이지에는 같은 경로를 영어 런타임에서 별도로 기록한 영상을 제공합니다.", videoLanguageAction: "영어 실행 기록 보기",
          scorecardTitle: "1.0.6 소스에 묶인 수락 실행 점수표", scorecardIntro: "현재 1.0.7 배포 검증과 구분해, 변경되지 않은 주문 처리 백엔드 범위에서만 1.0.6 수락 실행의 공개 10-gate 수치를 표시합니다.", scorecardHeaders: ["관측 항목", "실제 수치", "근거"], scorecard: [["지원 주문 이벤트", "4종", "GATE-02"], ["서로 다른 변수 입력 주문", "3건", "GATE-03"], ["동시 중복 억제", "worker 3 + retry conflict 1", "GATE-04"], ["자동 시도 상한", "6회 · 2/5/10/20/30초", "GATE-06"], ["부분 실패 복구", "CRM checkpoint 유지 · Slack 총 1", "GATE-07"], ["Reconciliation", "누락 4 + schedule-only 1 · 두 번째 0", "GATE-08"], ["Clean restore", "Deal 1 · payment Slack 1 · duplicate +0", "GATE-10"]],
          evidenceTitle: "소스와 공개 근거", evidenceIntro: "공개 1.0.7의 게시 후 최종 확인 기록과, 정확한 1.0.6 런타임 영상·백엔드 수락 근거를 서로 구분해 확인할 수 있습니다.", evidenceLabels: ["1.0.7 공개 소스", "1.0.6 백엔드 수락 실행의 10-gate evidence", "WordPress tests", "n8n workflow", "복구 runbook", "1.0.7 배포 파일 인벤토리", "1.0.7 게시 후 최종 확인 기록", "1.0.7 릴리스 생성 시점 manifest", "1.0.6 실행 영상 무결성 기록"], evidenceAction: "열기 ↗",
          detailsTitle: "구현과 공개 근거 자세히 보기", detailsIntro: "소스, 최신 배포판, 영상 기록이 필요한 경우에만 펼쳐보세요.",
          claimsTitle: "입증 범위와 비입증 범위", claimsIntro: "관측한 사실과 추가 도입 검증이 필요한 항목을 분리합니다.", provesTitle: "이 사례가 입증하는 것", notProvesTitle: "이 사례만으로 입증하지 않는 것", whatProves: ["내구 주문 추적을 가진 WooCommerce custom plugin", "중복 억제·제한 재시도·reconciliation 실행", "서명된 n8n adapter의 HubSpot·Slack 연결", "패키지 소유 clean restore 완료"], doesNotProve: ["Production load, scale, uptime, or SLA", "실결제·실고객·실매출 처리", "Formal exactly-once delivery", "Slack accepted/response-lost window의 절대적 제거", "모든 WooCommerce lifecycle edge"], hostingAvailability: "ON_DEMAND_ONLY · 합성 staging runtime은 검증 창에서만 실행하며 정적 case와 evidence는 계속 공개됩니다.",
          scopeTitle: "잘 맞는 의뢰와,\n별도 설계가 필요한 의뢰.", fitTitle: "이런 의뢰에 적합합니다", nonFitTitle: "별도 설계가 필요합니다", fit: ["주문을 CRM·메신저로 안정적으로 이관", "재시도·수동 판정·재조정이 필요한 운영", "가시적 진행 상태와 복구 근거가 필요한 맞춤형 WooCommerce"], nonFit: ["실결제·실고객 데이터로 즉시 운영해야 하는 요청", "고규모·고가용성·SLA 증명을 요구하는 시스템", "모든 WooCommerce lifecycle와 formal exactly-once를 바로 보증해야 하는 요청"],
          boundaryTitle: "사례 범위", boundary: "합성 상품·주문과 비금전 결제 경로로 검증한 0 KRW 자체 제작 사례입니다. 실제 도입은 수신자 계정·권한·운영 정책에 맞춰 연결 시험과 사용자 인수를 다시 수행합니다.",
          inquiry: {
            eyebrow: "START A PROJECT",
            title: "비슷한 주문 운영이 필요하다면,\n현재 흐름부터 함께 정리합니다.",
            body: "사용 중인 상점과 주문 처리 방식, 반복되는 확인·복구 작업을 알려주시면 필요한 범위와 연결 방식을 나눠 제안합니다.",
            action: "프로젝트 문의 양식 복사"
          }
        },
        en: {
          htmlLang: "en", pageTitle: "OFFSET — buying and order operations", metaDescription: "A commerce system that keeps the customer buying journey focused while giving operators a clear path from order intake to recovery.",
          nav: { skip: "Skip to case study", work: "All work", service: "Automation services", standard: "Delivery standards", back: "Back to work", home: "Junsoo Work Index home", menu: "Main navigation" },
          footer: ["Junsoo Work Index · self-initiated portfolio", "A live rollout is scoped to the recipient accounts, permissions, and data boundary."],
          orientation: {
            eyebrow: "PROJECT AT A GLANCE",
            title: "Each role stays focused\non the experience it needs.",
            body: "The buying journey stays separate from operational detail. After checkout, only the information needed for order status and recovery moves into operations.",
            summary: [
              ["Scope", "Service structure · UI/UX · order automation · delivery"],
              ["Core stack", "WooCommerce · PHP · n8n · Docker"],
              ["Outcome", "Separated buying and operations with visible retry and recovery"],
              ["Evidence", "Direct Linux operation · five packages · public recordings"]
            ]
          },
          overview: {
            eyebrow: "SERVICE OVERVIEW",
            title: "Buying and operations,\nfrom each role.",
            description: "See the customer journey from product discovery to order completion, then follow the operator journey for reviewing and managing the received order.",
            handoff: "The buying journey stays completely separate from operations. Only after checkout does the operator receive what they need to process the order.",
            shopperTitle: "Customer buying journey",
            shopperIntro: "Product discovery, selection, and checkout stay free from operational complexity.",
            shopperSteps: [["Discover", "Browse the store and learn what each product offers."], ["Choose and order", "Select the right option and complete the order."], ["Complete", "Finish the buying journey without entering the operating process."]],
            operatorTitle: "Operator order management",
            operatorIntro: "A completed order arrives with the status and next action ready to review.",
            operatorSteps: [["Receive", "The completed customer order enters the operating environment."], ["Review", "See its current status and the next required action."], ["Resolve", "Continue through retries and recovery within the same order history."]]
          },
          media: {
            guidedEyebrow: "GUIDED SERVICE TOUR",
            guidedTitle: "From customer purchase\nto order management.",
            guidedSummary: "Move through the store, product discovery, and checkout before seeing how the operator receives and manages the completed order.",
            detailEyebrow: "REAL USE, BY ROLE",
            detailTitle: "Each role in action,\none journey at a time.",
            detailSummary: "Review the customer journey through product choice and checkout separately from the operator journey through order review and follow-up.",
            items: [
              { id: "guided", label: "Complete service tour", title: "How customers buy,\nand operators receive orders", summary: "See the complete layout of each key page first, then follow the storefront, checkout, and operator journey at a readable scale.", duration: "About 1 min 50 sec", src: "assets/media/pf07/videos/en/guided-overview.mp4", poster: "assets/media/pf07/posters/en/guided-overview.png", captions: "assets/media/pf07/captions/en/guided-overview.vtt", chapters: [["00:00", "Service ready"], ["00:11", "Complete storefront"], ["00:37", "Compare products"], ["00:49", "Product details"], ["01:07", "Cart"], ["01:14", "Checkout"], ["01:23", "Order complete"], ["01:34", "Operator order review"]] },
              { id: "purchase", label: "Purchase and handoff", title: "From product choice\nto operator order review", summary: "A customer selects a product and completes the order before an operator reviews that same order.", duration: "About 49 seconds", src: "assets/media/pf07/videos/en/purchase-delivery.mp4", poster: "assets/media/pf07/posters/en/purchase-delivery.png", captions: "assets/media/pf07/captions/en/purchase-delivery.vtt", chapters: [["00:01", "Service ready"], ["00:09", "Explore the store"], ["00:15", "Browse products"], ["00:19", "Choose a product"], ["00:24", "Review the order"], ["00:28", "Safe demo order"], ["00:32", "Order received"], ["00:36", "Ready for operations"], ["00:39", "Process the order"], ["00:43", "Processing complete"], ["00:47", "Delivery result"]] },
              { id: "recovery", label: "Failure and recovery", title: "Recover a failed order\nwithout starting over", summary: "An operator reviews the failed state, retries the same order, and confirms its recovery.", duration: "About 25 seconds", src: "assets/media/pf07/videos/en/failure-recovery.mp4", poster: "assets/media/pf07/posters/en/failure-recovery.png", captions: "assets/media/pf07/captions/en/failure-recovery.vtt", chapters: [["00:01", "Awaiting processing"], ["00:03", "Processing error"], ["00:07", "Order needs attention"], ["00:15", "Restore normal processing"], ["00:18", "Retry processing"], ["00:20", "Processing resumes"], ["00:24", "Recovered"]] }
            ]
          },
          breadcrumb: "All work / Commerce automation", eyebrow: "COMMERCE + ORDER OPERATIONS", title: "A focused buying journey.\nOrder operations that follow through.",
          lead: "A commerce system shaped around the distinct needs of customers and operators.", summary: "Customers stay focused on discovering products and completing an order. Operators pick up each received order with its status and required actions clearly in view.",
          sourceAction: "View public source", releaseAction: "View latest release", mediaProofAction: "View media record", overviewAction: "Explore the service", languageLabel: "Language", facts: [["2", "independent user journeys"], ["End to end", "order-state visibility"], ["KO · EN", "localized experience"]],
          problemTitle: "When post-purchase status disappears,\noperations return to manual checks.", problem: "If a team cannot see whether CRM updates and notifications completed, every order creates another round of omission and duplicate checks.",
          solutionTitle: "Each order keeps its progress\nand its next action.", solution: "The system records the order once, preserves completed steps, retries only the failed stage within a clear limit, and gives operators a direct recovery path.",
          operations: {
            eyebrow: "ORDER CONTINUITY",
            title: "After checkout,\nonly the work that remains continues.",
            description: "The order is retained once, completed steps stay complete, and only the point of failure is resumed.",
            items: [
              ["Retain the completed order.", "The finished checkout becomes the operating record used to track status and next action.", "ORDER RETAINED"],
              ["Send only what each destination needs.", "Required order details move in sequence to customer records, sales records, and team notifications.", "CRM · SALES · TEAM"],
              ["Resume from the interrupted step.", "Completed work is not repeated; the failed stage is retried within a limit or resumed by an operator.", "RETRY · RECOVERY"]
            ]
          },
          pathTitle: "How a completed order\nreaches every place that needs it", pathIntro: "Once the customer finishes the order, the service keeps a reliable record and passes the necessary information to customer records, sales records, and team notifications in order.",
          pathSteps: [["01", "Order complete", "The customer confirms the product and order details."], ["02", "Order retained", "The completed order is kept safely."], ["03", "Handled in order", "Each order moves through the required delivery steps."], ["04", "Connection checked", "The service confirms that the order information is valid."], ["05", "Records and alerts", "Customer records and team notifications are updated."]],
          surfacesTitle: "A clear surface for buyers and operators", surfacesIntro: "The same store runtime switches between Korean-primary and English-only presentation while preserving store identity and order state.",
          surfaces: [["Storefront", "Responsive catalog, cart, synthetic checkout, and account views form one coherent buying journey."], ["Operator console", "Normal, retrying, operator-decision, recovered, and reconciled events remain visible in one ledger."], ["Graphical hub", "Start, status, language, mode, and confirmed reset controls are available without terminal commands."], ["DEMO_MODE", "Runs real WooCommerce, outbox, and n8n behavior without HubSpot or Slack credentials; deterministic adapters cover only the service edges."], ["CONNECTED_MODE", "Uses protected recipient credentials while keeping tokens and full remote identifiers out of the interface."]],
          recoveryTitle: "A temporary failure resumes\non the same order.", recoveryIntro: "If processing pauses, the service keeps the order and avoids starting everything over. Operators can see where it stopped and continue only the step that still needs attention.", recoveryLabels: ["Completed normally", "Waiting to retry", "Recovered on the same order"],
          connectedTitle: "Completed orders reach\nthe places that need them.", connectedIntro: "After checkout, only the necessary order information moves into customer records, sales records, and team notifications. Completed steps are not repeated.", connectedLabels: ["Customer record", "Sales record", "Order notification"],
          connectedEvidenceTitle: "See the connected result, not just the claim", connectedEvidenceIntro: "Protected values stay masked while public-safe panels bind the n8n, HubSpot, and Slack outcomes.",
          packageTitle: "Choose the delivery package\nfor your environment.", packageIntro: "Windows, macOS, and Linux packages include a clear starting point and first-run guidance. The limits of what was exercised on each operating system remain explicit.",
          packages: [["Windows", "Graphical launcher plus a separate KVM review kit", "launcher provided · native Windows review separate"], ["macOS", "App entry point and first-launch guidance", "app provided · signing and notarization separate"], ["Linux local", "One-click launcher and local management hub", "hub start, ordering, and operations exercised"], ["Linux server", "Server entry point with HTTPS guidance", "package provided · environment-specific execution required"]],
          downloadLabels: ["Windows x64 buyer package", "Windows KVM test kit", "macOS universal package", "Linux local x86_64", "Linux server x86_64"], downloadAction: "Direct download", releaseAvailability: "Downloads for Windows, macOS, and Linux",
          downloadGroupTitle: "View downloads by platform", downloadGroupIntro: "Check the filename and SHA-256 before choosing the package for your environment.",
          finalProofTitle: "Published 1.0.7 delivery and controlled update", finalProofIntro: "The canonical 1.0.7 Linux package inherited the data and connected configuration from the public 1.0.6 package, reached all five services, exposed the store and administrator paths, and then stopped with data preserved. The buying and operator recordings below remain exact 1.0.6 runtime records.", finalProofLabels: ["Public 1.0.6 → 1.0.7 controlled update PASS", "Five services · ready PASS 100% · data-preserving stop", "Five Windows, macOS, and Linux delivery packages", "Commit 1b42e6a · build pf07-build-e54194b1253076a8c414"],
          videoTitle: "Observed execution and recovery", videoIntro: "Continuous recordings show final-package order handling and the failure, manual-retry, and recovery path.", recoveryVideoTitle: "Failure → retry → recovery", recoveryVideoSummary: "The same event shows the failure worker, manual retry, recovery worker, and convergence to recovered.", normalVideoTitle: "Order → delivery → completion", normalVideoSummary: "A real non-monetary WooCommerce order proceeds through outbox pending, a visible worker, and completed delivery.", videoFallback: "This browser does not support the execution video.",
          videoLanguageBoundaryTitle: "English runtime execution record", videoLanguageBoundary: "The continuous recordings on this page were captured from the English 1.0.6 runtime. The Korean page provides the same paths in separately recorded Korean footage.", videoLanguageAction: "View the Korean execution record",
          scorecardTitle: "Acceptance scorecard bound to the 1.0.6 source", scorecardIntro: "Separate from the current 1.0.7 delivery checks, these ten public-gate values are inherited only for the unchanged order-processing backend.", scorecardHeaders: ["Observation", "Observed value", "Evidence"], scorecard: [["Supported order events", "4 types", "GATE-02"], ["Distinct variable-input orders", "3", "GATE-03"], ["Concurrent duplicate suppression", "worker 3 + retry conflict 1", "GATE-04"], ["Automatic-attempt cap", "6 · 2/5/10/20/30 seconds", "GATE-06"], ["Partial-failure recovery", "CRM checkpoint kept · Slack total 1", "GATE-07"], ["Reconciliation", "missing 4 + schedule-only 1 · second scan 0", "GATE-08"], ["Clean restore", "Deal 1 · payment Slack 1 · duplicate +0", "GATE-10"]],
          evidenceTitle: "Source and public evidence", evidenceIntro: "Review the final post-publish record for 1.0.7 separately from the exact 1.0.6 runtime media and backend acceptance evidence.", evidenceLabels: ["1.0.7 public source", "1.0.6 backend acceptance 10-gate evidence", "WordPress tests", "n8n workflow", "Recovery runbook", "1.0.7 artifact inventory", "1.0.7 final post-publish record", "1.0.7 generation-time release manifest", "1.0.6 execution-video integrity record"], evidenceAction: "Open ↗",
          detailsTitle: "View implementation and public records", detailsIntro: "Expand only if you need the source, latest release, or media record.",
          claimsTitle: "What this proves and does not prove", claimsIntro: "Observed facts stay separate from claims that require deployment-specific validation.", provesTitle: "What this case proves", notProvesTitle: "What this case does not prove", whatProves: ["A WooCommerce custom plugin with durable order tracking", "Executed duplicate suppression, bounded retry, and reconciliation", "A signed n8n adapter connected to HubSpot and Slack", "A completed package-owned clean restore"], doesNotProve: ["Production load, scale, uptime, or SLA", "Live payments, customers, or revenue", "Formal exactly-once delivery", "Absolute removal of the Slack accepted/response-lost window", "Every WooCommerce lifecycle edge"], hostingAvailability: "ON_DEMAND_ONLY · The synthetic staging runtime operates only during validation windows; the static case and evidence remain public.",
          scopeTitle: "Where this package fits", fitTitle: "Good fit", nonFitTitle: "Needs separate design", fit: ["Reliable WooCommerce handoff into CRM and team messaging", "Operations that need bounded retry, operator decision, and reconciliation", "Custom commerce work that needs visible state and recovery evidence"], nonFit: ["Immediate production use with live payments or customer data", "Systems that already require large-scale availability or SLA proof", "Requests that demand every WooCommerce lifecycle edge and formal exactly-once guarantees"],
          boundaryTitle: "Case boundary", boundary: "This is a 0 KRW self-initiated case validated with synthetic products, orders, and a non-monetary checkout path. A live rollout repeats connection testing and acceptance against the recipient accounts, permissions, and operating policy.",
          inquiry: {
            eyebrow: "START A PROJECT",
            title: "Need a similar order workflow?\nStart with the process you have.",
            body: "Share your current storefront, order handling, and recurring recovery work. I will separate the essential delivery path from the integrations that need their own scope.",
            action: "Copy project inquiry brief"
          }
        }
      }
    }
  }
];
