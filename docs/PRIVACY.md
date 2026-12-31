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

> **Languages:** English · [العربية](ar/PRIVACY.md) · [Čeština](cs/PRIVACY.md) · [Deutsch](de/PRIVACY.md) · [Español](es/PRIVACY.md) · [فارسی](fa/PRIVACY.md) · [Français](fr/PRIVACY.md) · [हिन्दी](hi/PRIVACY.md) · [Bahasa Indonesia](id/PRIVACY.md) · [Italiano](it/PRIVACY.md) · [日本語](ja/PRIVACY.md) · [한국어](ko/PRIVACY.md) · [Nederlands](nl/PRIVACY.md) · [Polski](pl/PRIVACY.md) · [Português](pt/PRIVACY.md) · [Русский](ru/PRIVACY.md) · [Svenska](sv/PRIVACY.md) · [ไทย](th/PRIVACY.md) · [Türkçe](tr/PRIVACY.md) · [Українська](uk/PRIVACY.md) · [Tiếng Việt](vi/PRIVACY.md) · [中文](zh/PRIVACY.md)

---

# Privacy

Privacy is not a feature of VD Google. It is the whole point. This page states exactly
what the app does and does not do with your data, in plain terms you can verify.

## The promise

- **No internet permission is given.** The app's manifest declares no permissions at
  all: not internet, not storage, not contacts, nothing. There is nothing to allow.
- **Nothing you read is stored, sent or transmitted** to any file or server off your device. The WebUI module can fetch its own signed updates and, on a device without `curl`, a signed copy of that download tool, but it sends nothing about you.
- Every read happens **locally, through root**, and stays on the device.

## Why it needs root instead of permissions

The RCS, Wallet and attestation state VD Google explains lives in protected, system-only
areas of Android that normal apps cannot see. VD Google reads them with root rather than
by asking you for broad permissions. Root is the narrow, auditable way in, a pile of
runtime permissions would be the broad, leaky way. The app chooses the narrow one.

## The export is sanitized

When you export a report, VD Google sanitizes it before writing:

- **Never included:** your phone number, any credential, cookie or token, message
  content, contact names, or raw capability blobs.
- **Dropped or redacted:** keys and values that look like secrets are left out, and long
  digit runs are replaced with a placeholder.
- **Diagnostics** carry only structure (schema names, counts, sizes, versions, RCS
  feature flags). Any
  per-identity fingerprint that happens to appear inside a name is collapsed away.

The report is yours. The app writes it where you choose, the WebUI writes it to your
Downloads folder, it is shared only if you share it,
and it contains nothing that identifies you.

## Actions are explicit and logged

VD Google can clear the cached Google Wallet / Google Pay attestation result so a future re-check
starts fresh, which restarts Google Play services briefly. Any action that changes state:

1. asks you to confirm first, and
2. is written to a local JSON log on the device.

No such action ever reaches the network, and nothing it does leaves your phone.

## Verify it yourself

You do not have to take any of this on trust:

- The source is public: <https://github.com/VD171/VD-Google>.
- The manifest is in the source, confirm it declares no permissions.
- The WebUI's Content-Security-Policy is in the source, confirm it allows only the
  update feed origin and blocks all others.
- The bundled binaries are documented with checksums in [Bundled binaries](BINARIES.md).

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
