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

> **Languages:** English · [العربية](ar/BINARIES.md) · [Čeština](cs/BINARIES.md) · [Deutsch](de/BINARIES.md) · [Español](es/BINARIES.md) · [فارسی](fa/BINARIES.md) · [Français](fr/BINARIES.md) · [हिन्दी](hi/BINARIES.md) · [Bahasa Indonesia](id/BINARIES.md) · [Italiano](it/BINARIES.md) · [日本語](ja/BINARIES.md) · [한국어](ko/BINARIES.md) · [Nederlands](nl/BINARIES.md) · [Polski](pl/BINARIES.md) · [Português](pt/BINARIES.md) · [Русский](ru/BINARIES.md) · [Svenska](sv/BINARIES.md) · [ไทย](th/BINARIES.md) · [Türkçe](tr/BINARIES.md) · [Українська](uk/BINARIES.md) · [Tiếng Việt](vi/BINARIES.md) · [中文](zh/BINARIES.md)

---

# Bundled binaries: provenance and auditing

VD Google promises that nothing opaque ships inside it. It runs as root and reads your
most private state, so you must be able to see exactly what it carries. This page lists
every native tool the app and the module bundle, where each comes from, and how to
verify it.

## Principle

VD Google bundles two native tools, both compiled from source. The app and the WebUI
module both carry a `sqlite3` command, required because Android's own framework SQLite
fails to open other apps' databases on some manufacturer ROMs, which would make VD Google
read nothing on those devices (see [Architecture](ARCHITECTURE.md) for why). The WebUI
module additionally carries `ed25519-mini`, a tiny signature verifier the self-update
subsystem runs to check that every update it fetches is signed by the project key before
it is applied.

- **Compiled from source, never from a device.** Both tools are built from their official
  public-domain source with the Android NDK, never copied out of a phone and never shipped
  as a prebuilt package. `sqlite3` is linked only against Android's own C library, so it
  carries no bundled libraries of its own.
- **The same bytes everywhere.** The identical `sqlite3` ships in the app (under
  `assets/bin/`) and in the WebUI module (under `bin/`), so both read through one engine
  and agree.
- **The checksum is the identity.** Whatever path a copy sits at, it is the real tool only
  if its SHA-256 matches the recorded value.
- **A recorded audit trail.** Every ABI directory carries a `PROVENANCE.json` recording the
  source (version, URL, SHA-256), the compile flags, the toolchain, and the SHA-256 of the
  shipped binary. Nothing is bundled without an entry you can check.

## Origin

`.github/scripts/build_bin.sh` builds `sqlite3` in three steps:

1. It downloads the official **SQLite amalgamation** from `sqlite.org`, a single public-domain
   `sqlite3.c`, pinned and verified against a recorded SHA-256.
2. It compiles it for each ABI with the Android NDK (`clang`, API 26) into the `sqlite3` command-line shell,
   with the interactive-shell features (`readline`, `ncurses`) left out, because VD
   Google only ever runs it non-interactively.
3. It strips each binary and writes its `PROVENANCE.json`.

Because it is built against Android's own C library (`bionic`) and nothing else, the binary
is self-contained: there is no shared-library closure to ship and no `LD_LIBRARY_PATH` to
set. The only features compiled in are the standard query engine, plus FTS5, R*Tree, the
math functions and the `dbstat` table. Loading external extensions is disabled.

## The files

Upstream **SQLite** command-line shell, built from the **SQLite amalgamation 3.55.0**. One
self-contained binary per ABI, with no bundled libraries. Each binary, with its SHA-256 and
size:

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

The same checksums are recorded in each `bin/<abi>/PROVENANCE.json`, which ships next to
the binary.

## The update verifier

The WebUI module also ships `ed25519-mini`, one small binary per ABI, under
`webui/vdlu/verify/<abi>/`. It is the verifier the self-update subsystem runs to check the
Ed25519 signature on every update before applying it. Nothing is installed that the
project key did not sign. Like `sqlite3` it is built from source (TweetNaCl 20140427,
public domain) with the Android NDK, and each ABI directory carries its own
`PROVENANCE.json` (source URL, version, build flags, toolchain, SHA-256). Its source and build script live in the [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) repository.

Every shipped verifier, with its SHA-256 and size:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verify it yourself

From a checkout of the source, confirm every shipped file:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Each hash must match the listing above, and the app and WebUI `sqlite3` copies must match
each other. To audit a tool end to end, re-fetch the pinned source listed in its
`PROVENANCE.json`, verify its SHA-256, recompile it with the recorded flags and toolchain,
and compare the result against the binary that ships. The `sqlite3` build is reproducible:
the same source, flags and NDK revision give the same bytes, whatever directory it is
built in.

## Flash-time integrity

The WebUI module checks itself while it installs. Every bundled file ships next to a
`.sha256` companion, and `customize.sh` verifies each one before touching the system. If a
file was corrupted or the `.zip` was truncated in transit, the flash is aborted with a clear
message instead of installing a damaged payload. If the device's `sha256sum` does not
understand `-c`, this check is skipped with a notice, and the bundled `sqlite3` is still
checked against its recorded SHA-256.

## What it is used for

`sqlite3` is run as root, against a copy of a database taken aside, purely to **read**. It
is never used to write to any of Google's databases. Its only job is to let VD Google read
the same values on every device. The only other bundled binary is the `ed25519-mini`
verifier described above. The WebUI module also carries `etc/vdgoogle_helper.dex`, a small helper compiled from `VDGoogle/dex/` in this repository when the release is built, used only to show app names and icons in the Attestations list. The app also carries two small libraries packed when the APK is built: `libksusu.so`, compiled from `ksusu.c` in this repository, and `libandroidx.graphics.path.so`, part of Google's AndroidX.

On a device without `curl`, the WebUI module downloads one from the same update origin the first time it checks for updates. Its signed manifest and its SHA-256 are verified before it is used, and it is kept in `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
