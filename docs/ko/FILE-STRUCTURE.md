<!--
  ======================================================================
   VD GOOGLE  ::  your Google services, read on-device
   RCS, Google Wallet and Play Integrity attestations, read on-device via root.

   Copyright (C) 2026  VD171
   SPDX-License-Identifier: AGPL-3.0-or-later

   Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
   modified version, even as a service, and you MUST offer its source.

   Site           : https://vd171.ru
   Site           : https://vd.priv8.ru
   Site           : https://vd171.github.io/VD-Modules/
   Source         : https://github.com/VD171/VD-Google
   GitHub         : @VD171 https://github.com/VD171
   XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
   XDA thread     : https://xdaforums.com/t/VD-Google.4803837/
   Telegram       : @VD_Priv8 https://t.me/VD_Priv8
   Channel        : @Priv8_VD https://t.me/Priv8_VD
   Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
   E-mail         : vd.priv8@pm.me
  ======================================================================
-->

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · 한국어 · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# 파일 구조

VD Google 저장소가 어떻게 구성되어 있는지, 그래서 소스를 둘러볼 때 길을 찾을 수 있도록.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, 22개 언어로
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # 사용자 대상 릴리스 노트
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # 거버넌스 (영어가 정본)
├── images/                           # 로고와 홍보 이미지
├── docs/                             # 이 문서 (wiki의 원본)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # 언어별 앱 스크린샷
│   └── <lang>/                       # 각 언어의 동일한 문서
├── tools/                            # gen-update-json.sh, update.json을 작성함
├── .github/                          # CI, 릴리스 및 wiki-sync 워크플로
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, provenance 검사
└── VDGoogle/                         # Gradle 프로젝트
    ├── app/                          # Android 앱
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # 리더와 그 데이터 모델
    │       │   ├── ui/               # Compose 화면과 뷰 모델
    │       │   ├── root/             # libsu RootService 브리지
    │       │   └── util/             # 내보내기, 서식, 작업 로그
    │       ├── cpp/                  # ksusu.c, root-exec 헬퍼 (.so로 빌드됨)
    │       ├── aidl/                 # RootService IPC 인터페이스
    │       ├── res/                  # 아이콘, 테마와 22개 언어 문자열
    │       └── assets/bin/           # 번들된 sqlite3 (BINARIES.md 참조)
    ├── dex/                          # WebUI 헬퍼 dex의 소스
    └── webui/                        # WebUI 모듈
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # 번들된 sqlite3, ABI별
        ├── etc/                      # vdgoogle_helper.dex, 기기 내 헬퍼 (dex/에서 빌드됨)
        ├── vdlu/                     # 서명된 자체 업데이트 하위 시스템
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # 프로젝트 공개키
        │   └── verify/<abi>/         # ed25519-mini 검증기 (BINARIES.md 참조)
        └── webroot/                  # HTML/JS/CSS WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # WebUI용 22개 언어 문자열
```

## 각 요소의 위치

- **리더(readers)**: VD Google이 무엇을 어떻게 읽는지는 오직
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/`(앱)와
  `VDGoogle/webui/webroot/scripts.js`(WebUI)에만 존재합니다. 둘은 서로를 정확히
  반영합니다.
- **문자열(strings)** 은 모든 레이블을 22개 언어로, 서로 미러링되는 두 벌로 담고 있습니다: 앱은 `res/values*/strings.xml` 아래에, WebUI는 `webroot/lang/` 아래에. 한쪽에서 바뀐 레이블은 다른 쪽에서도 바뀝니다.
- **문서(documentation)** 는 `docs/`에 있습니다. 이것은 프로젝트 위키의 단일 진실
  소스이며, 위키는 이로부터 생성됩니다(`.github/scripts/gen_wiki.sh` 참조).
- **내장 도구**(`sqlite3`)는 앱의 경우 `assets/bin/`에, 모듈의 경우 `bin/`에 있으며,
  [내장 바이너리](BINARIES.md)에 문서화되어 있습니다.

## 빌드 출력

릴리스 빌드는 APK와 WebUI ZIP을 생성합니다. 빌드 산출물은 커밋되지 않습니다. 빌드 방법은
readme를 참조하세요.

## 런타임 상태

기기에서 WebUI 모듈은 자신의 상태를 `/data/adb/vdgoogle/` 아래에 보관합니다:

- `.job-*`: 백그라운드 읽기 한 번의 수명이 짧은 임시 작업 공간입니다. 그 출력과, 쿼리가 라이브 파일을 결코 건드리지 않도록 따로 떠 둔 데이터베이스 복사본이 들어 있습니다. 각 읽기는 자신의 것을 삭제하며, 중단된 실행에서 남은 것은 이후의 읽기가 정리합니다. 여기의 어떤 것도 보관되지 않습니다.
- `actions.jsonl`: 작업(Google Wallet / Google Pay 캐시 지우기와 각 내보내기)의 로컬 로그이며, 각각 한 줄의 JSON으로, 최근 200개 항목으로 제한됩니다. 기기를 결코 떠나지 않습니다.
- `vdlu/`: 자체 업데이트 설정과 상태, 그리고 가져와야 했던 경우 다운로드 도구입니다. 모듈 밖에 있으므로 모듈을 다시 설치해도 초기화되지 않습니다.

앱은 대신 동일한 수명이 짧은 임시 복사본을 자신의 전용 캐시에 보관하고, 작업 로그는 자신의
전용 파일 디렉터리 안에 기록합니다.

<!-- doc-footer -->

---

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
