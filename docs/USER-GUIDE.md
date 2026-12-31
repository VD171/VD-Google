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

> **Languages:** English · [العربية](ar/USER-GUIDE.md) · [Čeština](cs/USER-GUIDE.md) · [Deutsch](de/USER-GUIDE.md) · [Español](es/USER-GUIDE.md) · [فارسی](fa/USER-GUIDE.md) · [Français](fr/USER-GUIDE.md) · [हिन्दी](hi/USER-GUIDE.md) · [Bahasa Indonesia](id/USER-GUIDE.md) · [Italiano](it/USER-GUIDE.md) · [日本語](ja/USER-GUIDE.md) · [한국어](ko/USER-GUIDE.md) · [Nederlands](nl/USER-GUIDE.md) · [Polski](pl/USER-GUIDE.md) · [Português](pt/USER-GUIDE.md) · [Русский](ru/USER-GUIDE.md) · [Svenska](sv/USER-GUIDE.md) · [ไทย](th/USER-GUIDE.md) · [Türkçe](tr/USER-GUIDE.md) · [Українська](uk/USER-GUIDE.md) · [Tiếng Việt](vi/USER-GUIDE.md) · [中文](zh/USER-GUIDE.md)

---

# VD Google user guide

A friendly, complete walkthrough of VD Google: what it shows, what every line means,
and how to read your device honestly. VD Google reads the state of RCS, Google Wallet / Google Pay
and the Play Integrity attestations that apps request, and explains each item in plain
words. It reads only on your device, and it never changes anything unless you ask.

## Table of contents

- [1. What VD Google is](#1-what-vd-google-is)
- [2. What it is not](#2-what-it-is-not)
- [3. Requirements](#3-requirements)
- [4. App or WebUI](#4-app-or-webui)
- [5. Install and first run](#5-install-and-first-run)
- [6. The tabs](#6-the-tabs)
  - [6.1 About](#61-about)
  - [6.2 RCS](#62-rcs)
  - [6.3 Wallet](#63-wallet)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Attestations](#65-attestations)
  - [6.6 Updates](#66-updates)
- [7. Export your report](#7-export-your-report)
- [8. Actions that change state](#8-actions-that-change-state)
- [9. Language and theme](#9-language-and-theme)
- [10. Frequently asked questions](#10-frequently-asked-questions)

## 1. What VD Google is

VD Google is a reader. It looks at what Google's own apps already store on your device
about three things, and it explains each one so you actually understand it:

- **RCS**: whether modern chat is really working on your line, who you can chat with,
  and whether Gemini in Google Messages is ready.
- **Google Wallet / Google Pay**: which payment app you have and whether your device
  is set up, attested and allowlisted for contactless payments.
- **Play Integrity attestations**: which apps have asked Android to prove your device
  is genuine, and whether Google currently certifies it.

Everything is read locally, through root, and shown with an explanation. No value is
invented: when the device does not hold an answer, VD Google says "Unknown" rather
than guessing.

## 2. What it is not

**VD Google is not an integrity checker.** It does not run or report any basic /
device / strong verdict. That result lives only inside the encrypted token an app
sends to its own server, and is never stored on the device, so no honest reader can
show it. Tools that claim to display your "Play Integrity verdict" locally are showing
you a cached guess or a request they made themselves, not the real answer.

VD Google also does not spoof, hide or fake anything. It reads the truth. If a value
looks wrong to you, the goal of this guide is to explain why the truth looks that way.

## 3. Requirements

- **Android 8.0 (API 26) or newer.**
- **Root.** The data VD Google reads lives in protected, system-only areas of Android,
  reachable only with root. Any modern root solution works: KernelSU, KernelSU Next,
  APatch or Magisk.
- **Zero telemetry.** The app declares no permissions at all, and the WebUI reaches the
  network only to fetch its own signed updates and, when the device has no `curl`, a signed copy of that tool, never to send your data.

## 4. App or WebUI

VD Google ships two ways, and they show exactly the same information:

- **The app (APK).** A normal Android app you install and open. Asks for root the
  first time, like any root app.
- **The WebUI module (ZIP).** Flash it in your root manager (KernelSU, APatch or
  Magisk) and open it from there. Nothing is installed as an app, it runs inside your
  root manager's WebUI.

Pick whichever you prefer. The reading screens, the wording and the exported report are
identical between the two. The WebUI module adds one screen the app does not need: an
**Updates** tab that keeps the module itself current (the app updates like any installed
app). See [6.6 Updates](#66-updates).

## 5. Install and first run

**App:** install the APK and open it. The first time, grant root when your root
manager asks. If you deny or dismiss root, VD Google shows a screen explaining why
root is required and offers to try again.

**WebUI:** flash the ZIP as a module in your root manager, then open the module's
WebUI from the manager. Each tab reads its data when you open it.

In the app, you can pick your language on the first open and change it later from the
gear icon at the top. The WebUI follows your system language, and you can change it in
its About tab.

## 6. The tabs

There are five reading tabs, along the bottom in the app and along the top in the WebUI:
About, DroidGuard, RCS, Wallet and Attestations. About opens first. The WebUI module adds a sixth tab, Updates, for its own self-update.

### 6.1 About

What the app is, the privacy promise, the version, and links. Read the privacy section
once: it is the whole point of the app.

### 6.2 RCS

This is the richest tab. Timestamps are always shown in your device's time zone, with
the zone labelled.

- **Connection**: the one line that tells the truth. It is computed from the real chat
  configuration and the provisioning engine, so it says Connected when RCS is actually
  working on your line, even on newer Android where the older flags lie. **When in
  doubt, trust this line.**
- **Carrier**: the mobile carrier for your line (name and MCC/MNC), taken from your
  data SIM on dual-SIM phones.
- **Availability flag (cached)**: a cached flag the messaging app keeps for your own
  number. It can stay out of date after RCS is already working, so a "No" here does not
  mean RCS is off. Trust the Connection line above.
- **Your RCS number**: the number registered for RCS, masked by default. Tap the eye
  (**Reveal** in the WebUI) to show it.
- **Provisioning state (cached)** and **Configuration version**: internal values the
  messaging app keeps. They can show 0 even while RCS works. See the note on carrier vs
  Google's backend below.
- **RCS-capable contacts**: how many of your contacts are currently known to support
  RCS chat.
- **Feature flag (cached)**: whether the messaging app has the RCS feature switched on. The
  flag is cached, so it can lag.
- **Carrier entitlement**, **Presence (UCE)**, **IMS service present**: these describe
  the *carrier's* RCS path (the operator's IMS network). A "No" here is normal
  when your RCS runs through Google's own backend instead of your carrier. See below.
- **Gemini**: whether Gemini in Google Messages is ready: **Magic Compose** (Gemini's
  writing help), **AICore** (the on-device engine that runs Gemini Nano), and **Gemini
  chat**, which is delivered over RCS and so needs RCS connected.
- **Timestamps**: provisioning, sync, last message, token expiry and more.

**Carrier RCS vs Google's backend.** There are two ways RCS reaches your phone. One is
your *carrier's* RCS over their IMS network, the other is *Google's own backend* (Jibe),
which works over the top, independent of the carrier. If your RCS runs through Google's
backend, as it does for most people, then the carrier-side lines (carrier entitlement,
presence/UCE, IMS service, configuration version) are genuinely "No" or "0", and that is
correct, not a stale cache. Your RCS can have worked for years this way. The Connection
line is what tells you it is working.

### 6.3 Wallet

- **Device attested**: whether Google judged this device genuine and secure enough to
  hold payment cards. It is the last result Google saved on this device, so it can lag
  the Wallet app until Google re-checks. If the saved result is missing, VD Google shows
  **Unknown** rather than a misleading "No".
- **Last checked**: when that security check last completed.
- **Google Wallet installed**, **Google Pay installed**: which payment app you have.
  Google splits payments between Google Wallet and Google Pay by country, so you may
  have one, the other, or both.
- **Google Pay blocked**: the reason Google Pay saved when it blocked this device.
  `ROOTED_DEVICE` means it considers the device rooted. A "-" means no block is saved, not
  that the device was approved.
- **Google Pay blocked on**: When Google Pay saved the block. It can go straight back to the block screen without checking again, so a later fix may not show. Clearing Google Pay's data makes it check again, but signs you out of it. This check is separate from the Wallet one: the device can be attested and still be blocked.
- **Quick Access Wallet**: whether Android's own wallet shortcut, the one on the lock
  screen and in the power menu, is present. It is separate from the two apps above.
- **Allowlisted for payments**: whether Google currently allows this device to add or
  use payment cards, with a count of how many apps that asked were allowed. It is
  derived from the per-app payment verdicts Google cached on this device, so it is
  **Unknown** until an app asks.
- **NFC hardware**, **Wallet service**, **Tap and pay**, **Screen lock accepted**,
  **Card ever added**: the pieces that make contactless payment possible.

### 6.4 DroidGuard

- **Play Protect certified**: whether Google Play recognizes your device as certified
  (the certification shown in the Play Store).
- **Attestation cache**: the Play Integrity and DroidGuard attestations your device has
  cached, each with when it expires.

### 6.5 Attestations

The history of which apps requested Play Integrity on your device: icon, name, when they
last asked, and how many requests they made in the current window. This lets you tell whether a given app checks for
integrity or not. Use the search box to filter by app name or package.

### 6.6 Updates

*WebUI module only.* VD Google keeps the module current from its Updates tab. It checks for
a new signed version and applies it in place, incrementally, fetching only the files that
changed and showing progress you can cancel. Automatic updates are on by default: the module checks when the device starts and when you open the WebUI, and applies what it finds. You can turn either one off in this tab. This is the only part of VD
Google that uses the network, and it only ever receives its own signed updates (and, on a device without `curl`, a signed copy of that download tool), it never
sends anything about you. The app (APK) has no such tab, so you update it like any installed app.

## 7. Export your report

The export writes a **JSON** report with your device, RCS and Wallet
state, including the Wallet attestation result. The apps in the Attestations tab and the Play Protect certification are not in it. In the app, the save icon writes it to a file you choose and the share icon sends
it to another app. In the WebUI, the export icon saves it to `Download/VDGoogle/`. The report contains **no phone number, no
credentials and no personal content**: it is sanitized before it is written. It also
includes a **diagnostics** section (schema names, counts, versions and RCS
feature flags, never your data) that helps troubleshoot device-specific issues. The app and WebUI write the
same report.

## 8. Actions that change state

VD Google is mostly read-only, but it can perform one **sanitizing action**: clearing
the cached Google Wallet / Google Pay attestation result, which lets a future re-check start fresh.
Google Play services restarts briefly while it runs.
Every action that changes state asks you to confirm first, and is written to a local
JSON log on the device. Nothing leaves your phone.

## 9. Language and theme

VD Google speaks 22 languages. In the app, pick yours on first run, or change it any
time from the gear icon (also available on the root-denied screen). In the WebUI, change
it in the About tab, which also has an interface scale slider. The brightness icon
switches between light and dark, and in the WebUI it can also follow the system.

## 10. Frequently asked questions

**RCS says Connected but several lines say No or 0. Why?** Because your RCS runs through
Google's own backend, not your carrier. The carrier-side lines are correctly negative.
See [6.2 RCS](#62-rcs).

**Device attested says Unknown.** The cached Wallet result is missing on your device.
That is honest. VD Google will not show a "No" it cannot back up.

**Where is my Play Integrity verdict?** It is not on your device. See
[2. What it is not](#2-what-it-is-not).

**Does it work without root?** No. The data lives in system-only areas.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
