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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · Čeština · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktura souborů

Jak je rozvržené úložiště VD Google, abyste se ve zdrojovém kódu vyznali.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, ve 22 jazycích
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # poznámky k vydání pro uživatele
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # správa (kanonická angličtina)
├── images/                           # logo a propagační obrázky
├── docs/                             # tato dokumentace (zdroj wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # snímky obrazovky aplikace, podle jazyka
│   └── <lang>/                       # stejné dokumenty v každém jazyce
├── tools/                            # gen-update-json.sh, který zapisuje update.json
├── .github/                          # CI a workflow pro release a wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, kontroly původu
└── VDGoogle/                         # projekt Gradle
    ├── app/                          # aplikace pro Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # čtečky a jejich datové modely
    │       │   ├── ui/               # obrazovky Compose a view model
    │       │   ├── root/             # most libsu RootService
    │       │   └── util/             # export, formátování, protokol akcí
    │       ├── cpp/                  # ksusu.c, pomocník root-exec (sestavený do .so)
    │       ├── aidl/                 # rozhraní IPC RootService
    │       ├── res/                  # ikony, motivy a řetězce ve 22 jazycích
    │       └── assets/bin/           # přibalený sqlite3 (viz BINARIES.md)
    ├── dex/                          # zdrojový kód pomocného dex pro WebUI
    └── webui/                        # modul WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # přibalený sqlite3, podle ABI
        ├── etc/                      # vdgoogle_helper.dex, pomocník v zařízení (sestavený z dex/)
        ├── vdlu/                     # podepsaný subsystém samoaktualizace
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # veřejný klíč projektu
        │   └── verify/<abi>/         # ověřovač ed25519-mini (viz BINARIES.md)
        └── webroot/                  # WebUI v HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # řetězce ve 22 jazycích pro WebUI
```

## Kde co žije

- **Čtečky**: co VD Google čte a jak to čte, žijí jen v
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (aplikace) a
  `VDGoogle/webui/webroot/scripts.js` (WebUI). Obě se navzájem přesně zrcadlí.
- **Řetězce** drží každý popisek ve 22 jazycích, ve dvou zrcadlených sadách: aplikace v
  `res/values*/strings.xml`, WebUI ve `webroot/lang/`. Popisek změněný v jedné se změní i ve druhé.
- **Dokumentace** žije v `docs/`. Je zdrojem pravdy pro projektovou wiki, wiki se z ní
  generuje (viz `.github/scripts/gen_wiki.sh`).
- **Přibalený nástroj** (`sqlite3`) žije v `assets/bin/` pro aplikaci a v `bin/` pro
  modul a je zdokumentován v [Přibalené binárky](BINARIES.md).

## Výstup sestavení

Release sestavení produkují APK a ZIP WebUI. Artefakty sestavení se necommitují. Jak
sestavovat, viz readme.

## Stav za běhu

Na zařízení si modul WebUI drží svůj stav pod `/data/adb/vdgoogle/`:

- `.job-*`: krátkodobý pracovní prostor jednoho čtení na pozadí: jeho výstup a kopie databáze odložené stranou, aby se dotaz nikdy nedotkl živého souboru. Každé čtení ten svůj smaže a jakýkoli zbytek z přerušeného běhu vyčistí některé pozdější čtení. Nic se zde neuchovává.
- `actions.jsonl`: lokální log akcí (vymazání mezipaměti Google Wallet / Google Pay a každý export),
  každá na jednom řádku JSON, omezeno na posledních 200 záznamů. Nikdy neopouští zařízení.
- `vdlu/`: nastavení a stav vlastní aktualizace a také nástroj pro stahování, pokud jej bylo nutné stáhnout. Leží mimo modul, takže je jeho přeinstalování neresetuje.

Aplikace si drží stejné krátkodobé scratch kopie místo toho ve své vlastní soukromé
mezipaměti a svůj log akcí zapisuje do svého vlastního soukromého adresáře souborů.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
