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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · 한국어 · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# 내장 바이너리: 출처와 감사

VD Google은 불투명한 것은 아무것도 내장하지 않는다고 약속합니다. root로 실행되며 가장
사적인 상태를 읽으므로, 무엇을 담고 있는지 정확히 볼 수 있어야 합니다. 이 페이지는 앱과
모듈이 내장하는 모든 네이티브 도구, 각각이 어디서 오는지, 그리고 그것을 검증하는 방법을
나열합니다.

## 원칙

VD Google은 두 개의 네이티브 도구를 내장하며, 둘 다 소스에서 컴파일됩니다. 앱과 WebUI 모듈
모두 `sqlite3` 명령을 담습니다. 이것이 필요한 이유는 Android 자체 프레임워크 SQLite가 일부
제조사 ROM에서 다른 앱의 데이터베이스를 열지 못하기 때문이며, 그렇게 되면 VD Google이 그런
기기에서 아무것도 읽지 못하게 됩니다 ([아키텍처](ARCHITECTURE.md)에서 이유를 참조하세요).
WebUI 모듈은 추가로 `ed25519-mini`를 담는데, 이는 자체 업데이트 서브시스템이 실행하는 작은
서명 검증기로, 가져오는 모든 업데이트가 적용되기 전에 프로젝트 키로 서명되었는지
확인합니다.

- **기기가 아니라 소스에서 컴파일됨.** 두 도구 모두 공식 퍼블릭 도메인 소스에서 Android
  NDK로 빌드되며, 전화기에서 복사해 온 것도, 프리빌트 패키지로 제공된 것도 아닙니다.
  `sqlite3`는 Android 자체 C 라이브러리에만 링크되므로, 자체 내장 라이브러리를 전혀 담지
  않습니다.
- **어디서나 동일한 바이트.** 동일한 `sqlite3`가 앱(`assets/bin/` 아래)과 WebUI 모듈(`bin/`
  아래)에 들어 있어, 둘 다 하나의 엔진으로 읽고 일치합니다.
- **체크섬이 곧 신원.** 복사본이 어느 경로에 있든, 그 SHA-256이 기록된 값과 일치할 때만
  진짜 도구입니다.
- **기록된 감사 추적.** 모든 ABI 디렉터리에는 소스(버전, URL, SHA-256), 컴파일 플래그,
  툴체인, 그리고 내장된 바이너리의 SHA-256을 기록하는 `PROVENANCE.json`이 들어 있습니다.
  확인할 수 있는 항목 없이는 어떤 것도 내장되지 않습니다.

## 출처

`.github/scripts/build_bin.sh`가 `sqlite3`를 세 단계로 빌드합니다:

1. `sqlite.org`에서 공식 **SQLite amalgamation**, 즉 단일 퍼블릭 도메인 `sqlite3.c`를 다운로드하며, 이 파일은 버전이 고정되어 있고 기록된 SHA-256과 대조해 검증됩니다.
2. Android NDK(`clang`, API 26)로 그것을 각 ABI용 `sqlite3` 명령줄 셸로 컴파일하되 대화형 셸 기능(`readline`, `ncurses`)은 제외하는데, VD Google은 항상 비대화형으로만 실행하기 때문입니다.
3. 각 바이너리를 strip하고 그 `PROVENANCE.json`을 작성합니다.

Android 자체 C 라이브러리(`bionic`)에 대해서만 빌드되고 그 외에는 아무것도 쓰지 않으므로,
바이너리는 자체 완결적입니다. 제공할 공유 라이브러리 클로저도 없고 설정할
`LD_LIBRARY_PATH`도 없습니다. 컴파일되는 기능은 표준 쿼리 엔진과 FTS5, R*Tree, 수학
함수, `dbstat` 테이블뿐입니다. 외부 확장 로딩은 비활성화되어 있습니다.

## 파일

업스트림 **SQLite** 명령줄 셸, **SQLite amalgamation 3.55.0**에서 빌드. ABI당 하나의 자체
완결적 바이너리로, 내장 라이브러리가 없습니다. 각 바이너리를 SHA-256과 크기와 함께:

`arm64-v8a`:

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a`:

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86`:

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64`:

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

동일한 체크섬이 바이너리 옆에 함께 제공되는 각 `bin/<abi>/PROVENANCE.json`에 기록되어
있습니다.

## 업데이트 검증기

WebUI 모듈은 `ed25519-mini`도 함께 제공하며, ABI당 하나의 작은 바이너리로
`webui/vdlu/verify/<abi>/` 아래에 있습니다. 이것은 자체 업데이트 서브시스템이 모든
업데이트를 적용하기 전에 그 Ed25519 서명을 확인하기 위해 실행하는 검증기입니다. 프로젝트
키가 서명하지 않은 것은 아무것도 설치되지 않습니다. `sqlite3`와 마찬가지로 이것은 Android
NDK로 소스에서 빌드되며(TweetNaCl 20140427, 퍼블릭 도메인), 각 ABI 디렉터리에는 자체 `PROVENANCE.json`(소스 URL, 버전, 빌드 플래그, 툴체인, SHA-256)이 들어 있습니다. 소스 코드와 빌드 스크립트는 [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) 저장소에 있습니다.

제공되는 모든 검증기를 SHA-256과 크기와 함께:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## 직접 검증하기

소스 체크아웃에서 내장된 모든 파일을 확인하세요:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

각 해시는 위 목록과 일치해야 하며, 앱과 WebUI의 `sqlite3` 복사본은 서로 일치해야 합니다.
도구를 처음부터 끝까지 감사하려면, 그 `PROVENANCE.json`에 나열된 고정된 소스를 다시 받아 그
SHA-256을 검증하고, 기록된 플래그와 툴체인으로 다시 컴파일한 뒤, 제공되는 바이너리와 결과를
비교하세요. `sqlite3` 빌드는 재현 가능합니다. 소스, 플래그, NDK 리비전이 같으면 어느 디렉터리에서 빌드하든 같은 바이트가 나옵니다.

## 플래시 시점 무결성

WebUI 모듈은 설치되는 동안 스스로를 검사합니다. 내장된 모든 파일은 `.sha256` 동반 파일과
함께 제공되며, `customize.sh`는 시스템을 건드리기 전에 각각을 검증합니다. 파일이
손상되었거나 전송 중에 `.zip`이 잘렸다면, 손상된 페이로드를 설치하는 대신 명확한 메시지와
함께 플래시가 중단됩니다. 기기의 `sha256sum`이 `-c`를 이해하지 못하면
이 검사는 알림을 표시하고 건너뛰며, 내장된 `sqlite3`는 그래도 기록된 SHA-256과 대조해 검사합니다.

## 무엇에 쓰이는가

`sqlite3`는 따로 떠 둔 데이터베이스 복사본을 대상으로 root로 실행되며, 순전히 **읽기**
위해서만 쓰입니다. Google의 어떤 데이터베이스에도 쓰기에 사용되지 않습니다. 유일한 역할은
VD Google이 모든 기기에서 같은 값을 읽을 수 있게 하는 것입니다. 내장되는 다른 바이너리는
위에서 설명한 `ed25519-mini` 검증기뿐입니다. WebUI 모듈에는 `etc/vdgoogle_helper.dex`도 들어 있습니다. 릴리스를 빌드할 때 이 저장소의 `VDGoogle/dex/`에서 컴파일되는 작은 헬퍼로, 증명 목록에 앱 이름과 아이콘을 표시하는 데에만 쓰입니다. 앱에는 APK를 빌드할 때 포함되는 작은 라이브러리도 두 개 있습니다. 이 저장소의 `ksusu.c`에서 컴파일되는 `libksusu.so`와 Google AndroidX의 일부인 `libandroidx.graphics.path.so`입니다.

`curl`이 없는 기기에서는 WebUI 모듈이 처음 업데이트를 확인할 때 같은 업데이트 출처에서 이 도구를 다운로드합니다. 사용하기 전에 서명된 매니페스트와 SHA-256을 검증하며, `/data/adb/vdgoogle/vdlu/tools/`에 보관합니다.

<!-- doc-footer -->

---

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
