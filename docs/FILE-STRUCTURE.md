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

> **Languages:** English · [العربية](ar/FILE-STRUCTURE.md) · [Čeština](cs/FILE-STRUCTURE.md) · [Deutsch](de/FILE-STRUCTURE.md) · [Español](es/FILE-STRUCTURE.md) · [فارسی](fa/FILE-STRUCTURE.md) · [Français](fr/FILE-STRUCTURE.md) · [हिन्दी](hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](id/FILE-STRUCTURE.md) · [Italiano](it/FILE-STRUCTURE.md) · [日本語](ja/FILE-STRUCTURE.md) · [한국어](ko/FILE-STRUCTURE.md) · [Nederlands](nl/FILE-STRUCTURE.md) · [Polski](pl/FILE-STRUCTURE.md) · [Português](pt/FILE-STRUCTURE.md) · [Русский](ru/FILE-STRUCTURE.md) · [Svenska](sv/FILE-STRUCTURE.md) · [ไทย](th/FILE-STRUCTURE.md) · [Türkçe](tr/FILE-STRUCTURE.md) · [Українська](uk/FILE-STRUCTURE.md) · [Tiếng Việt](vi/FILE-STRUCTURE.md) · [中文](zh/FILE-STRUCTURE.md)

---

# File structure

How the VD Google repository is laid out, so you can find your way around the source.

```
VD-Google/
├── README.md, README.<lang>.md       # the readme, in 22 languages
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # user-facing release notes
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # governance (English canonical)
├── images/                           # logo and promo images
├── docs/                             # this documentation (source of the wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # the app screenshots, per language
│   └── <lang>/                       # the same docs in each language
├── tools/                            # gen-update-json.sh, which writes update.json
├── .github/                          # CI, release and wiki-sync workflows
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, provenance checks
└── VDGoogle/                         # the Gradle project
    ├── app/                          # the Android app
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # the readers and their data models
    │       │   ├── ui/               # Compose screens and view model
    │       │   ├── root/             # the libsu RootService bridge
    │       │   └── util/             # export, formatting, action log
    │       ├── cpp/                  # ksusu.c, the root-exec helper (built to a .so)
    │       ├── aidl/                 # the RootService IPC interface
    │       ├── res/                  # icons, themes and the 22-language strings
    │       └── assets/bin/           # the bundled sqlite3 (see BINARIES.md)
    ├── dex/                          # source of the WebUI helper dex
    └── webui/                        # the WebUI module
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # the bundled sqlite3, per ABI
        ├── etc/                      # vdgoogle_helper.dex, the on-device helper (built from dex/)
        ├── vdlu/                     # the signed self-update subsystem
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # the project public key
        │   └── verify/<abi>/         # the ed25519-mini verifier (see BINARIES.md)
        └── webroot/                  # the HTML/JS/CSS WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # the 22-language strings for the WebUI
```

## Where things live

- **The readers**, what VD Google reads and how it reads it, live only in
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (the app) and
  `VDGoogle/webui/webroot/scripts.js` (the WebUI). The two mirror each other exactly.
- **The strings** hold every label in 22 languages, in two mirrored sets: the app under
  `res/values*/strings.xml`, the WebUI under `webroot/lang/`. A label changed in one is
  changed in the other.
- **The documentation** lives in `docs/`. It is the source of truth for the project
  wiki, the wiki is generated from it (see `.github/scripts/gen_wiki.sh`).
- **The bundled tool** (`sqlite3`) lives in `assets/bin/` for the app and `bin/` for the
  module, and is documented in [Bundled binaries](BINARIES.md).

## Build output

Release builds produce the APK and the WebUI ZIP. Build artifacts are not committed.
See the readme for how to build.

## Runtime state

On the device, the WebUI module keeps its state under `/data/adb/vdgoogle/`:

- `.job-*`: the short-lived scratch of one background read: its output and the copies of
  a database taken aside so a query never touches the live file. Each read deletes its
  own, and any leftover from an interrupted run is cleared by a later read. Nothing here
  is kept.
- `actions.jsonl`: the local log of actions (the Google Wallet / Google Pay cache clear and each
  export), one JSON line each, capped to the last 200 entries. It never leaves the device.
- `vdlu/`: the self-update settings and state, plus the download tool if one had to be fetched. They sit outside the module, so
  reinstalling it does not reset them.

The app keeps the same short-lived scratch copies in its own private cache instead, and
writes its action log inside its own private files directory.

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
