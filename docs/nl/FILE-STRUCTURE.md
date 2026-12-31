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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · Nederlands · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Bestandsstructuur

Hoe de VD Google-repository is ingedeeld, zodat je je weg kunt vinden in de broncode.

```
VD-Google/
├── README.md, README.<lang>.md       # de readme, in 22 talen
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # release-notes voor de gebruiker
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # governance (Engels canoniek)
├── images/                           # logo en promotieafbeeldingen
├── docs/                             # deze documentatie (bron van de wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # de app-screenshots, per taal
│   └── <lang>/                       # dezelfde docs in elke taal
├── tools/                            # gen-update-json.sh, dat update.json schrijft
├── .github/                          # CI-, release- en wiki-sync-workflows
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, provenance-controles
└── VDGoogle/                         # het Gradle-project
    ├── app/                          # de Android-app
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # de readers en hun datamodellen
    │       │   ├── ui/               # Compose-schermen en view model
    │       │   ├── root/             # de libsu-RootService-brug
    │       │   └── util/             # export, opmaak, actielogboek
    │       ├── cpp/                  # ksusu.c, de root-exec-helper (gecompileerd naar een .so)
    │       ├── aidl/                 # de RootService-IPC-interface
    │       ├── res/                  # pictogrammen, thema's en de strings in 22 talen
    │       └── assets/bin/           # de meegeleverde sqlite3 (zie BINARIES.md)
    ├── dex/                          # broncode van de WebUI-helper-dex
    └── webui/                        # de WebUI-module
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # de meegeleverde sqlite3, per ABI
        ├── etc/                      # vdgoogle_helper.dex, de helper op het apparaat (gebouwd uit dex/)
        ├── vdlu/                     # het ondertekende zelfupdate-subsysteem
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # de publieke sleutel van het project
        │   └── verify/<abi>/         # de ed25519-mini-verifier (zie BINARIES.md)
        └── webroot/                  # de HTML/JS/CSS-WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # de strings in 22 talen voor de WebUI
```

## Waar dingen leven

- **De readers**: wat VD Google leest en hoe het dat leest. Ze leven alleen in
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (de app) en
  `VDGoogle/webui/webroot/scripts.js` (de WebUI). De twee weerspiegelen elkaar exact.
- **De strings** bevatten elk label in 22 talen, in twee gespiegelde sets: de app onder
  `res/values*/strings.xml`, de WebUI onder `webroot/lang/`. Een label dat in de ene wordt gewijzigd, wordt ook in de andere gewijzigd.
- **De documentatie** leeft in `docs/`. Het is de bron van waarheid voor de projectwiki, de
  wiki wordt eruit gegenereerd (zie `.github/scripts/gen_wiki.sh`).
- **De meegeleverde tool** (`sqlite3`) leeft in `assets/bin/` voor de app en `bin/` voor de
  module, en is gedocumenteerd in [Meegeleverde binaries](BINARIES.md).

## Build-output

Release-builds produceren de APK en de WebUI-ZIP. Build-artefacten worden niet gecommit. Zie
de readme voor hoe je bouwt.

## Runtime-status

Op het toestel houdt de WebUI-module zijn status onder `/data/adb/vdgoogle/`:

- `.job-*`: de kortstondige werkruimte van één aflezing op de achtergrond: de uitvoer ervan en de kopieën van een database die opzij zijn genomen zodat een query nooit het
  live bestand aanraakt. Elke aflezing verwijdert zijn eigen werkruimte, en elk restant van een
  onderbroken uitvoering wordt opgeruimd door een latere aflezing. Niets hier wordt
  bewaard.
- `actions.jsonl`: het lokale log van acties (het wissen van de Google
  Wallet / Google Pay-cache en elke export), elk één JSON-regel, begrensd tot de laatste 200 vermeldingen. Het verlaat
  het toestel nooit.
- `vdlu/`: de instellingen en de status van de zelf-update, plus het downloadprogramma als dat moest worden opgehaald. Ze staan buiten de module, dus opnieuw installeren reset ze niet.

De app houdt dezelfde kortstondige scratch-kopieën in plaats daarvan in zijn eigen private
cache, en schrijft zijn actielog binnen zijn eigen private bestandenmap.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
