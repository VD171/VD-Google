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

> **Languages:** English · [العربية](ar/AI-AGENTS.md) · [Čeština](cs/AI-AGENTS.md) · [Deutsch](de/AI-AGENTS.md) · [Español](es/AI-AGENTS.md) · [فارسی](fa/AI-AGENTS.md) · [Français](fr/AI-AGENTS.md) · [हिन्दी](hi/AI-AGENTS.md) · [Bahasa Indonesia](id/AI-AGENTS.md) · [Italiano](it/AI-AGENTS.md) · [日本語](ja/AI-AGENTS.md) · [한국어](ko/AI-AGENTS.md) · [Nederlands](nl/AI-AGENTS.md) · [Polski](pl/AI-AGENTS.md) · [Português](pt/AI-AGENTS.md) · [Русский](ru/AI-AGENTS.md) · [Svenska](sv/AI-AGENTS.md) · [ไทย](th/AI-AGENTS.md) · [Türkçe](tr/AI-AGENTS.md) · [Українська](uk/AI-AGENTS.md) · [Tiếng Việt](vi/AI-AGENTS.md) · [中文](zh/AI-AGENTS.md)

---

# AI agents

VD Google turns Google's own on-device records into something an **AI agent can read in one step**. Instead of opening several Google apps and databases and guessing at their meaning, an agent reads a single structured **export** and knows exactly what the device reports about RCS and Google Wallet / Google Pay.

This page expands on the idea introduced in the README.

## The export

Both the App and the WebUI produce the same JSON export:

- **App**: the **Export** action shares or saves the report.
- **WebUI**: the **Export** action writes it to `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

They are the same schema, because the app and the WebUI are kept identical. Nothing is sent anywhere: the export is written on the device and stays there.

## What is in it

The export is one JSON object with these top-level keys:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: what produced the report, from which surface (app or WebUI), the schema version, and when, in the device's labelled timezone.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: the headline verdicts as a plain true or false, or null when the device gives no answer, so an agent reads the answer without deriving it from the detail below.
- `device`: manufacturer, model, Android release and SDK level.
- `rcs`: availability, state, configuration version, capable contacts, carrier entitlement, presence (UCE) and the related timestamps.
- `wallet`: which payment app is installed (Google Wallet and Google Pay), payment attestation, the payment allowlist summary (how many apps that asked Google for a payment verdict on this device were allowed), NFC hardware, the tap-to-pay state, screen-lock acceptance and whether a card was ever added. It also shows the reason Google Pay saved if it blocked the device.
- `diagnostics`: a self-check section, built for bug reports.

The export carries **no personal data**: no phone number, no credential, no message content, no contact name. Every value is the honest reading: a real negative stays `false` and a missing value is `null`. `available`, `state` and `featureEnabled` are flags Google caches and can lag, so trust `rcsConnected`.

## Read-only, with one logged action

VD Google reads. The one exception is a sanitizing action (clearing the cached Google Wallet / Google Pay attestation result to force a re-check). Every state-changing action asks for an on-device confirmation and is written to a local JSON action log. An agent driving the WebUI sees the same confirmation and the same log, there is no hidden, unlogged path.

## A file, not a network service

VD Google exposes no network API and no socket for your data: the app declares no permissions at all, and the WebUI reaches the network only for its own signed updates and, when the device has no `curl`, a signed copy of that tool. An agent consumes the **export file**, it does not call a service. That is the privacy guarantee, kept even for automation.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
