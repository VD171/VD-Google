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

# Changelog

All notable changes to VD Google. Dates are ISO (YYYY-MM-DD).

## [1.23] - 2026-12-31

- Google Pay: when it has blocked your device, the Wallet tab now shows the reason and the time it saved. It also explains that the block can come back without a new check, and that it is separate from the Wallet attestation. Both values go into the exported report.
- A reading that fails says Unknown on every row, in the app and in the WebUI, and a slow answer no longer counts as a failed one.
- RCS: the carrier entitlement is read from the package manager and shown as Yes or No. In the exported report it is now true or false.
- The Wallet reset keeps your other settings even when Play services stops in the middle of a write.
- Screen readers now read each row in one stop, with the answer before the explanation, and section titles are announced as headings.
- The app: colours, scrolling and system bars follow the chosen theme, and swiping between tabs follows right-to-left languages. Its root helper is aligned for 16 KB memory pages.
- The WebUI: a long name wraps instead of covering its value, dialogs fit low screens, and spacing is correct on older WebViews.
- The self-update also works on devices without curl, and on a full disk it changes nothing instead of stopping halfway. New update settings are filled in when the module is installed. The updater itself is only replaced by installing the zip, so install this version that way once.
- The new texts are in all 22 languages, and Arabic and Persian documents keep their direction on GitHub.

## [1.22] - 2026-12-28

- An app that already had root on a recent KernelSU could still open without it. It now asks for root through the current KernelSU interface as well.
- A value that cannot be read says Unknown, with a retry, instead of an endless spinner or a No that was never read. This also applies to the exported report.
- The Wallet reset confirms its own result: it checks that the old attestation did not come back before it reports success, in the app and in the WebUI.
- The WebUI stays responsive while it reads, exports or resets, and a page closed halfway leaves no database copy behind.
- The self-update is more careful. It recovers from an interrupted update or a full disk, never goes back to an older version, and with the boot check turned off it only finishes what was already prepared. The verification of each update is stricter too. The updater itself is only replaced by installing the zip, so install this version that way once.
- The bundled sqlite3 is now compiled from the official SQLite source and carries no extra libraries. The module and the app read the same databases with a smaller, reproducible and auditable binary that also runs on Android 8.
- Installing stops when the zip is cut short or the bundled sqlite3 cannot be verified, and files written by the module are never writable by other users.
- The WebUI fits narrow and low screens in every language, works on older WebViews, and can be used with a keyboard or a screen reader. The app now appears in the per-app language settings of Android 13 and later.
- All 22 languages were reviewed, in the app, the WebUI and the documentation, and the user guide now quotes the labels exactly as the screen shows them.

## [1.21] - 2026-12-22

- The WebUI now has an interface-scale control, so you can adjust the display size (DPI) to taste.
- The payment-app rows (Google Wallet, Google Pay, Quick Access Wallet) are shown in a neutral tone rather than red: having only one of them is normal (it varies by country), not an error.
- Status colours now follow a forced light or dark theme correctly.
- More reliable reads and self-update: RCS data falls back correctly when the database journal is stale, the WebUI update no longer hangs on "diffing", and a stuck root command is no longer left running.
- Internal hardening and documentation tidy-up.

## [1.20] - 2026-12-17

- VD Google now covers Google Pay, not just Google Wallet. Google splits payments between the two apps by country, so the Wallet tab shows which payment app is installed (Google Wallet, Google Pay, or both) and reads the per-app payment allowlist verdict Google cached on this device, summarised as whether the device is allowlisted for payments and how many apps were allowed.

## [1.19.2] - 2026-12-16

- Fixed: on some root setups the app could wrongly report Google Wallet (and the Gemini-in-Messages components) as not installed, even when they were. It now detects installed apps through the package service, which is reliable across root solutions and matches the WebUI.

## [1.19.1] - 2026-12-16

- The Updates check now works right after a fresh install, without needing a reboot first. The update settings are now prepared when the module installs, instead of only on the next boot.

## [1.19] - 2026-12-16

- The attestations list in the WebUI now shows each app's real icon and name, matching the native app.
- The exported report now carries a one-line verdict (rcsConnected, walletAttested), a schema version, and the surface it came from (app or WebUI), so a tool reads the answer without re-deriving it.
- More robust reads: concurrent refreshes no longer race the database copy into an empty result, large system files are no longer cut off by a transfer size limit, a stuck root call now times out instead of spinning forever, and on a dual-SIM device the RCS provisioning reads the active data SIM.
- The Wallet attestation reset writes its result more safely (content validated, written in place, ownership and security context preserved), and the local action log now survives a corrupt entry.
- Privacy wording reconciled with the self-update. The WebUI and the catalog summary now match the app: reads happen on-device, there is zero telemetry, your readings and the export never leave the device, and the module only fetches its own signed updates.
- The Updates "trusted" profile is no longer a one-tap choice in the WebUI, because it disables update signature verification. It stays available only for a configuration that is already trusted.
- Interface polish: themed dropdowns, no stale version string without root, the RCS number re-hides when you leave the tab, and the Updates tab is reachable by swipe.

## [1.18.1] - 2026-12-14

- The WebUI module now updates itself. A new Updates tab checks a signed feed and applies incremental, flashless updates in place, no reflash needed. Each update is verified against a bundled key and a downgrade is refused.
- With this, VD Google is no longer fully offline: the module reaches the network to fetch its own signed updates. Your readings and the exported report still never leave the device, the app still declares no permissions at all, and there is still no telemetry.

## [1.17] - 2026-12-11

- The About screen's "See also" now lists all the other projects with a short description of each, in the app and the WebUI.
- Exporting the report now asks you to confirm first and records the action in the local on-device log, the same as the WebUI.

## [1.16.3] - 2026-12-09

- Fixed a regression in 1.16.2 where the app could fail to get root on some setups. Root access is restored.

## [1.16.2] - 2026-12-08

- The diagnostics export now reports the real "fresh in the last 30 days" capability-cache count instead of always showing the total.
- Clearing the Wallet security check now keeps the file's original owner and permissions, so it works reliably on stricter ROMs.
- Reading your data is faster: each database is copied once per refresh instead of once per query.

## [1.16.1] - 2026-11-29

- Maintenance release: no functional changes.

## [1.16] - 2026-11-19

- VD Google now runs on x86 and x86_64 devices (emulators, ChromeOS, Intel tablets), not only ARM: the bundled sqlite3 ships for all four architectures.
- The WebUI module now checks every bundled file against a recorded checksum while flashing, and stops the install if the zip was corrupted or truncated.

## [1.15] - 2026-11-17

- Exporting the report from the WebUI now asks you to confirm first: the file is saved to your Downloads folder and, while it never leaves your device, any app with storage access can read it there, so you can delete it once you are done.
- Indonesian now uses the standard "id" language code.

## [1.14] - 2026-11-10

- The RCS carrier lines (carrier entitlement, presence/UCE, IMS service, configuration version) now explain that a No or 0 there is normal when your RCS runs through Google's own backend instead of your carrier.
- The WebUI module is now simply named "VD Google" in your root manager.
- Full documentation and a project wiki are now available in 21 languages.
- The bundled sqlite3 is now fetched from the official Termux packages, for a fully auditable build (every shipped file has a recorded checksum).
- The installer now checks every bundled binary against its recorded checksum before installing, and stops with a clear message on an unsupported CPU instead of installing the wrong build.

## [1.13] - 2026-11-04

- RCS and Google service details now load reliably on more phones. On some devices every value could come up blank. They now read correctly.
- You can now swipe left or right to move between tabs.
- RCS Connection status is now correct on newer Android and Google Messages (such as Android 17), where it could wrongly read as not connected even though RCS was working.
- The RCS "RCS-capable contacts" count now reflects your real contacts, instead of always showing 0.
- The RCS "availability", "state" and "feature" lines are now labeled as cached flags, so a "No" or "0" there is not mistaken for the real status (the Connection line is what counts).
- The WebUI export now matches the app's export exactly, and both now include an optional diagnostics section (no personal data) to help troubleshoot device-specific issues.
- The Priv8_VD Telegram channel is now listed in the contacts, and VD Backup appears in "See also".

## [1.12] - 2026-11-03

- On dual-SIM phones, the carrier and RCS details now follow your data SIM, instead of sometimes showing another SIM's. The app and the WebUI now always agree.
- The WebUI module now works right after you flash it, with no reboot: VD Google mounts nothing, so it is placed live and your root manager can list it and open its WebUI at once. (The app is unaffected, and it never needed a reboot.)
- Fixed the module update in your root manager failing with a "Fetch changelog failed" error: the update now carries a changelog link so the manager can show what changed.

## [1.11] - 2026-11-01

- New Gemini section in the RCS tab, with Gemini and Magic Compose status chips at the top: whether Magic Compose is available in Google Messages, whether the on-device AI engine (AICore) is present, and whether Gemini chat (delivered over RCS) works. It lives under RCS because Gemini in Messages rides RCS.
- The top bar and the About header now show the version on its own line under the name, so a longer version like v1.10.1 no longer wraps or overlaps the title.
- The bottom tab labels now stay on one line instead of wrapping (DroidGuard, Attestations).
- The Wallet "Clear" button now also drops the saved attestation result, not just its time, so the status reads Unknown instead of a stale No until Google re-checks on its own.

## [1.10.1] - 2026-10-26

- The Wallet "Device attested" status now reads Unknown, not No, when this device has no saved attestation result, so a device whose Wallet works is never shown as not attested.
- Fixed the Reload button icon briefly stretching into an oval when tapped.

## [1.10] - 2026-10-26

- VD Google now speaks Ukrainian, for 22 languages in all.
- New Reload button in the top bar: it refreshes everything on screen without reopening the app, with a one-second spin so the refresh is clearly visible.
- New light/dark theme toggle in the top bar.
- The Wallet "Device attested" status and its "Last checked" time now come from the same place, so they always match. The status is the last result Google saved on this device, so it can lag the Wallet app until Google re-checks.
- The RCS tab reads right when RCS is connected: the backend shows green, and signals that do not apply to a Google-provisioned line (UCE, Carrier Services and a couple of cached flags) stay neutral instead of looking like errors.

## [1.09] - 2026-10-15

- New DroidGuard tab. It shows your device's Play Protect certification: whether Google Play recognizes this device as certified, the same state shown in the Play Store. Read on-device, no internet.
- The DroidGuard tab also lists the attestations your device has cached for Play Integrity and DroidGuard, with when each one expires.

## [1.08.1] - 2026-10-14

- The Wallet security-check reset now restores the file's original security context after it clears the last-checked time, so the file is left exactly as the system labels it.

## [1.08] - 2026-10-10

- New WebUI edition. Every release now ships two ways to use VD Google: the app (APK) and a flashable WebUI module (ZIP) you open from your root manager (KernelSU, Magisk or APatch). Both read the same RCS, Google Wallet and Play Integrity state on-device, in the same 21 languages, and neither uses the internet.

## [1.07] - 2026-10-04

- New in the Wallet tab: "Device attested" now matches what Google Wallet shows, plus a button (with confirmation) to clear the last security-check time so Wallet re-checks on its next attestation. Every action is kept in a local log on your device. Still no internet.
- More reliable reading of the on-device databases, so RCS details (availability, contacts, last message) and the carrier now show up on phones where they were blank.
- Text in the RCS export now reads normally instead of showing codes like '.

## [1.06] - 2026-10-04

- "Last RCS message" now also counts messages you sent, not only ones you received.

## [1.05] - 2026-10-04

- The carrier is now detected on more phones (some Samsung and others did not report it before).
- The "Marked unavailable" line is hidden when RCS is connected, since that backend flag can stay stale.
- Saved exports are now named with the date and time, like vdgoogle-20261004-2014.json.

## [1.04] - 2026-10-04

- Fixed a layout glitch where a long status value could stack vertically, one letter per line.
- The invalid-configuration reason is now hidden when there is nothing wrong, and shown without its long technical prefix when there is.
- Extra safety on the RCS export so provisioning session cookies are never included, even in rare layouts.

## [1.03] - 2026-10-04

- RCS now shows a reliable Connection status, so it no longer reads as unavailable when RCS is actually working. The old availability flag stays as extra info.
- The RCS export now includes more of the provisioning details (sensitive data like your number and passwords is left out).
- Small fix to how the timezone is shown.

## [1.02] - 2026-10-04

- Export is now JSON, and you can save it to a file (not just share it).
- RCS now shows your carrier and, when the configuration is invalid, the reason.

## [1.01] - 2026-10-04

- Export/share a summary of your RCS and Wallet info. The phone number is left out.

## [1.00] - 2026-10-04

- First release.
- RCS: availability, your number, configuration and sync details.
- Google Wallet: payment attestation, NFC, tap-to-pay and related settings.
- Attestations: which apps have asked Google Play Integrity about the device, with search and reload.
- In-app language selector (21 languages). No internet permission. Root required.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md)._
