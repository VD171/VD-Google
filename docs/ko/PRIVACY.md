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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · 한국어 · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# 프라이버시

프라이버시는 VD Google의 한 기능이 아닙니다. 그것이 전부입니다. 이 페이지는 앱이 귀하의
데이터로 무엇을 하고 무엇을 하지 않는지, 직접 검증할 수 있는 평이한 말로 정확히 명시합니다.

## 약속

- **인터넷 권한은 주어지지 않습니다.** 앱의 매니페스트는 어떤 권한도 전혀 선언하지
  않습니다. 인터넷도, 저장소도, 연락처도, 아무것도. 허용할 것이 없습니다.
- 읽는 내용은 기기 밖으로 **저장, 전송 또는 송신되지 않습니다**. WebUI 모듈은 서명된 자체 업데이트를 가져올 수 있고 `curl`이 없는 기기에서는 그 다운로드 도구의 서명된 사본도 가져올 수 있지만, 귀하에 관한 어떤 것도 보내지 않습니다.
- 모든 읽기는 **로컬에서, root를 통해** 이루어지며 기기에 머뭅니다.

## 왜 권한 대신 root가 필요한가

VD Google이 설명하는 RCS, Wallet, 증명 상태는 일반 앱이 볼 수 없는, 보호된 시스템 전용
Android 영역에 있습니다. VD Google은 광범위한 권한을 요청하는 대신 root로 그것을 읽습니다.
root는 좁고 감사 가능한 통로이며, 수많은 런타임 권한은 넓고 새는 통로입니다. 앱은 좁은 쪽을
선택합니다.

## 내보내기는 정제됩니다

보고서를 내보낼 때, VD Google은 기록하기 전에 그것을 정제합니다:

- **절대 포함되지 않음:** 전화번호, 자격 증명, 쿠키 또는 토큰, 메시지 내용, 연락처 이름,
  또는 원시 기능 블롭.
- **제외되거나 가림 처리됨:** 비밀처럼 보이는 키와 값은 빠지고, 긴 숫자 나열은 자리 표시자로 대체됩니다.
- **진단**은 구조(스키마 이름, 개수, 크기, 버전, RCS 기능 플래그)만 담습니다. 이름 안에 우연히 나타나는
  개별 신원 지문은 접혀 사라집니다.

보고서는 귀하의 것입니다. 앱은 귀하가 선택한 곳에 기록하고, WebUI는 다운로드 폴더에 기록하며, 귀하가 공유할 때만 공유되고,
귀하를 식별하는 어떤 것도 담고 있지 않습니다.

## 작업은 명시적이고 기록됩니다

VD Google은 Google Wallet / Google Pay의 캐시된 증명 결과를 지워 향후 재검사가 새로 시작되게 할 수
있으며, 이때 Google Play 서비스가 잠시 다시 시작됩니다. 상태를 변경하는 모든 작업은:

1. 먼저 확인을 요청하고,
2. 기기의 로컬 JSON 로그에 기록됩니다.

그러한 어떤 작업도 네트워크에 도달하지 않으며, 그것이 하는 어떤 것도 귀하의 전화기를 떠나지 않습니다.

## 직접 검증하기

이 모든 것을 그저 믿을 필요는 없습니다:

- 소스는 공개되어 있습니다: <https://github.com/VD171/VD-Google>.
- 매니페스트는 소스에 있습니다, 어떤 권한도 선언하지 않음을 확인하세요.
- WebUI의 Content-Security-Policy는 소스에 있습니다, 업데이트 피드 출처만 허용하고 나머지 모두를 차단함을 확인하세요.
- 내장 바이너리는 체크섬과 함께 [내장 바이너리](BINARIES.md)에 문서화되어 있습니다.

<!-- doc-footer -->

---

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
