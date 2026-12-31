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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · Svenska · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Filstruktur

Hur VD Google-arkivet är upplagt, så att du kan hitta runt i källkoden.

```
VD-Google/
├── README.md, README.<lang>.md       # readme-filen, på 22 språk
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # versionsinformation för användaren
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # styrning (engelska är kanonisk)
├── images/                           # logotyp och reklambilder
├── docs/                             # denna dokumentation (källa till wikin)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # appens skärmbilder, per språk
│   └── <lang>/                       # samma dokument på varje språk
├── tools/                            # gen-update-json.sh, som skriver update.json
├── .github/                          # arbetsflöden för CI, release och wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, härkomstkontroller
└── VDGoogle/                         # Gradle-projektet
    ├── app/                          # Android-appen
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # läsarna och deras datamodeller
    │       │   ├── ui/               # Compose-skärmar och view model
    │       │   ├── root/             # libsu RootService-bryggan
    │       │   └── util/             # export, formatering, åtgärdslogg
    │       ├── cpp/                  # ksusu.c, root-exec-hjälparen (byggd till en .so)
    │       ├── aidl/                 # RootService IPC-gränssnittet
    │       ├── res/                  # ikoner, teman och strängarna på 22 språk
    │       └── assets/bin/           # den medföljande sqlite3 (se BINARIES.md)
    ├── dex/                          # källkod till WebUI:s hjälpar-dex
    └── webui/                        # WebUI-modulen
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # den medföljande sqlite3, per ABI
        ├── etc/                      # vdgoogle_helper.dex, hjälparen på enheten (byggd från dex/)
        ├── vdlu/                     # det signerade självuppdateringssystemet
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # projektets publika nyckel
        │   └── verify/<abi>/         # ed25519-mini-verifieraren (se BINARIES.md)
        └── webroot/                  # WebUI i HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # strängarna på 22 språk för WebUI
```

## Var saker lever

- **Läsarna**: vad VD Google läser och hur det läser det. De lever endast i
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (appen) och
  `VDGoogle/webui/webroot/scripts.js` (WebUI). De två speglar varandra exakt.
- **Strängarna** rymmer varje etikett på 22 språk, i två speglade uppsättningar: appen under
  `res/values*/strings.xml`, WebUI under `webroot/lang/`. En etikett som ändras i den ena ändras i den andra.
- **Dokumentationen** lever i `docs/`. Den är sanningskällan för projektets wiki, wikin
  genereras från den (se `.github/scripts/gen_wiki.sh`).
- **Det medföljande verktyget** (`sqlite3`) lever i `assets/bin/` för appen och `bin/` för
  modulen, och är dokumenterat i [Medföljande binärer](BINARIES.md).

## Bygg-utdata

Release-byggen producerar APK:n och WebUI-ZIP:en. Byggartefakter checkas inte in. Se
readme för hur man bygger.

## Körtidstillstånd

På enheten håller WebUI-modulen sitt tillstånd under `/data/adb/vdgoogle/`:

- `.job-*`: den kortlivade arbetsytan för en enda bakgrundsläsning: dess utdata och de kopior av en databas som tagits åt sidan så att en fråga aldrig rör den levande filen. Varje läsning raderar sin egen, och eventuella rester från en avbruten körning rensas av en senare läsning. Ingenting här behålls.
- `actions.jsonl`: den lokala loggen över åtgärder (rensningen av
  cachen för Google Wallet / Google Pay och varje export), en JSON-rad var, begränsad till de senaste 200 posterna. Den
  lämnar aldrig enheten.
- `vdlu/`: självuppdateringens inställningar och tillstånd, plus nedladdningsverktyget om ett behövde hämtas. De ligger utanför modulen, så en ominstallation av den återställer dem inte.

Appen håller i stället samma kortlivade scratch-kopior i sin egen privata cache och skriver
sin åtgärdslogg inuti sin egen privata filkatalog.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
