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

> **Languages:** English · [العربية](ar/ARCHITECTURE.md) · [Čeština](cs/ARCHITECTURE.md) · [Deutsch](de/ARCHITECTURE.md) · [Español](es/ARCHITECTURE.md) · [فارسی](fa/ARCHITECTURE.md) · [Français](fr/ARCHITECTURE.md) · [हिन्दी](hi/ARCHITECTURE.md) · [Bahasa Indonesia](id/ARCHITECTURE.md) · [Italiano](it/ARCHITECTURE.md) · [日本語](ja/ARCHITECTURE.md) · [한국어](ko/ARCHITECTURE.md) · [Nederlands](nl/ARCHITECTURE.md) · [Polski](pl/ARCHITECTURE.md) · [Português](pt/ARCHITECTURE.md) · [Русский](ru/ARCHITECTURE.md) · [Svenska](sv/ARCHITECTURE.md) · [ไทย](th/ARCHITECTURE.md) · [Türkçe](tr/ARCHITECTURE.md) · [Українська](uk/ARCHITECTURE.md) · [Tiếng Việt](vi/ARCHITECTURE.md) · [中文](zh/ARCHITECTURE.md)

---

# Architecture

How VD Google is built and why. This page explains the design and the principles. It
does not list the exact files, tables or queries each reader uses, that lives only in
the source, by design, so the app and the documentation can never drift into a
how-to for someone who wants to fake the same values.

## Design goals

1. **Read the truth.** Show what Google's own apps already recorded, explain it, and
   never invent a value. When the device holds no answer, say Unknown.
2. **Zero telemetry.** The app declares no permissions at all, and nothing you read is
   ever sent anywhere. The WebUI module reaches the network only to fetch its own signed updates and, when the device has no `curl`, a signed copy of that tool,
   and its Content-Security-Policy allows that one origin and blocks all others.
3. **One behaviour, two faces.** The app and the WebUI module are kept in step: same
   signals, same wording, same exported report.
4. **Honest over flattering.** A real negative is shown as negative, a stale cache is
   labelled as cached, a missing value is Unknown. Detection is never softened to look
   nicer.

## The two faces

- **The app** is Kotlin with Jetpack Compose (Material 3). It gets root through the
  libsu `RootService`, started by a small native helper that asks KernelSU directly and
  otherwise uses your root manager's `su`, and it reads inside that privileged service.
- **The WebUI module** is a small HTML/JS web root served by your root manager
  (KernelSU, APatch or Magisk). It performs the same reads through the manager's root
  bridge. A strict Content-Security-Policy allows only the update feed origin and blocks
  every other, so the page cannot phone home with your data.

Both carry the same strings in 22 languages, mirrored between the app and the WebUI, so
a label reads the same on either face.

## Reading databases: the bundled sqlite3

Some of the state VD Google reads lives in SQLite databases that belong to Google's
apps. Android ships its own SQLite, but the framework SQLite is unreliable for opening
another app's database copied aside: on some manufacturer ROMs it fails for *every*
database, returning nothing. To read the same way on every device, VD Google bundles
its own `sqlite3` binary (arm64, arm32, x86_64 and x86) and runs queries through it as root. The app
and the WebUI use the identical binary, so they always read the same engine and the same
result. The provenance and checksums of that binary are documented in
[Bundled binaries](BINARIES.md).

Reads copy the database aside before opening it, never touching the live file, and never
copy the shared-memory index, which a running database can report as malformed.

## The RCS signal

The hardest part of reading RCS honestly is that the obvious flags lie. The simple
"available" flag, the feature flags and the provisioning state can all read negative on
a line where RCS is working perfectly, because they are caches or because the line runs
on Google's own backend (Jibe) rather than the carrier's IMS network. VD Google computes
a single **Connection** verdict from the real chat configuration and the provisioning
engine, which stays correct across Android and Google Messages versions, and presents
the lying flags clearly labelled as cached so they inform without misleading. See the
[user guide](USER-GUIDE.md) for what each line means.

## The export

The export is a sanitized JSON snapshot. A sanitizer runs before anything is written: it
drops keys and values that look like credentials, redacts long digit runs, and never
emits your phone number, message content, contact names or raw capability blobs. The
diagnostics section carries only schema names, counts, sizes, versions and RCS
feature flags, and
even there, any per-identity fingerprint embedded in a name is collapsed away. The app
and the WebUI produce the same schema.

## What VD Google never does

- The app never declares a network permission, and the WebUI contacts the network only to fetch its own signed updates and, when the device has no `curl`, a signed copy of that tool, never to send your data.
- It never fabricates, spoofs or hides a value.
- It never reports a Play Integrity verdict, because that verdict is not on the device.
- It changes state only through an explicit, confirmed, locally logged action.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
