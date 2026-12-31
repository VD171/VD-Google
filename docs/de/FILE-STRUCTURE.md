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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · Deutsch · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Dateistruktur

Wie das VD-Google-Repository aufgebaut ist, damit du dich im Quellcode zurechtfindest.

```
VD-Google/
├── README.md, README.<lang>.md       # die Readme, in 22 Sprachen
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # benutzerseitige Release-Notes
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # Governance (Englisch kanonisch)
├── images/                           # Logo und Werbebilder
├── docs/                             # diese Dokumentation (Quelle des Wikis)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # die App-Screenshots, je Sprache
│   └── <lang>/                       # dieselben Docs in jeder Sprache
├── tools/                            # gen-update-json.sh, das update.json schreibt
├── .github/                          # CI-, Release- und wiki-sync-Workflows
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, Provenance-Prüfungen
└── VDGoogle/                         # das Gradle-Projekt
    ├── app/                          # die Android-App
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # die Reader und ihre Datenmodelle
    │       │   ├── ui/               # Compose-Screens und View Model
    │       │   ├── root/             # die libsu-RootService-Brücke
    │       │   └── util/             # Export, Formatierung, Aktionsprotokoll
    │       ├── cpp/                  # ksusu.c, der root-exec-Helfer (zu einer .so kompiliert)
    │       ├── aidl/                 # die RootService-IPC-Schnittstelle
    │       ├── res/                  # Icons, Themes und die Strings in 22 Sprachen
    │       └── assets/bin/           # das mitgelieferte sqlite3 (siehe BINARIES.md)
    ├── dex/                          # Quellcode des WebUI-Helfer-dex
    └── webui/                        # das WebUI-Modul
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # das mitgelieferte sqlite3, pro ABI
        ├── etc/                      # vdgoogle_helper.dex, der Helfer auf dem Gerät (aus dex/ gebaut)
        ├── vdlu/                     # das signierte Selbstupdate-Subsystem
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # der öffentliche Schlüssel des Projekts
        │   └── verify/<abi>/         # der ed25519-mini-Verifizierer (siehe BINARIES.md)
        └── webroot/                  # die HTML/JS/CSS-WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # die Strings in 22 Sprachen für die WebUI
```

## Wo die Dinge leben

- **Die Reader**: was VD Google liest und wie es liest. Sie leben allein in
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (die App) und
  `VDGoogle/webui/webroot/scripts.js` (die WebUI). Die beiden spiegeln einander exakt.
- **Die Zeichenketten** enthalten jede Beschriftung in 22 Sprachen, in zwei gespiegelten Sätzen: die App unter
  `res/values*/strings.xml`, die WebUI unter `webroot/lang/`. Eine Beschriftung, die in dem einen geändert wird, wird auch in dem anderen geändert.
- **Die Dokumentation** lebt in `docs/`. Sie ist die maßgebliche Quelle für das Projekt-Wiki, das
  Wiki wird aus ihr erzeugt (siehe `.github/scripts/gen_wiki.sh`).
- **Das mitgelieferte Werkzeug** (`sqlite3`) lebt in `assets/bin/` für die App und `bin/` für das
  Modul und ist in [Mitgelieferte Binärdateien](BINARIES.md) dokumentiert.

## Build-Ausgabe

Release-Builds erzeugen die APK und die WebUI-ZIP. Build-Artefakte werden nicht committet. Siehe die
Readme dafür, wie man baut.

## Laufzeitzustand

Auf dem Gerät hält das WebUI-Modul seinen Zustand unter `/data/adb/vdgoogle/`:

- `.job-*`: der kurzlebige Arbeitsbereich eines einzelnen Lesevorgangs im Hintergrund: seine Ausgabe und die Kopien einer Datenbank, die beiseitegelegt werden, sodass eine Abfrage niemals die Live-Datei berührt. Jeder Lesevorgang löscht seinen eigenen, und jeder Überrest aus einem unterbrochenen Lauf wird von einem späteren Lesevorgang beseitigt. Hier wird nichts aufbewahrt.
- `actions.jsonl`: das lokale Protokoll der Aktionen (das Löschen des Caches von Google Wallet / Google Pay und jeder Export), jeweils eine JSON-Zeile, begrenzt auf die letzten 200 Einträge. Es verlässt niemals das
  Gerät.
- `vdlu/`: die Einstellungen und der Zustand der Selbstaktualisierung sowie das Download-Werkzeug, falls eines abgerufen werden musste. Sie liegen außerhalb des Moduls, sodass eine Neuinstallation sie nicht zurücksetzt.

Die App hält dieselben kurzlebigen Scratch-Kopien stattdessen in ihrem eigenen privaten Cache und
schreibt ihr Aktionsprotokoll in ihr eigenes privates Dateiverzeichnis.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
