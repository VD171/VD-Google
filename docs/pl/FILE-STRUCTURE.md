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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · Polski · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktura plików

Jak rozłożone jest repozytorium VD Google, abyś mógł się odnaleźć w kodzie źródłowym.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, w 22 językach
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # informacje o wydaniu dla użytkownika
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # zarządzanie (kanoniczny angielski)
├── images/                           # logo i grafiki promocyjne
├── docs/                             # ta dokumentacja (źródło wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # zrzuty ekranu aplikacji, według języka
│   └── <lang>/                       # te same dokumenty w każdym języku
├── tools/                            # gen-update-json.sh, który zapisuje update.json
├── .github/                          # workflow CI, wydań i wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, kontrole proweniencji
└── VDGoogle/                         # projekt Gradle
    ├── app/                          # aplikacja Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # czytniki i ich modele danych
    │       │   ├── ui/               # ekrany Compose i view model
    │       │   ├── root/             # most libsu RootService
    │       │   └── util/             # eksport, formatowanie, dziennik akcji
    │       ├── cpp/                  # ksusu.c, pomocnik root-exec (kompilowany do .so)
    │       ├── aidl/                 # interfejs IPC RootService
    │       ├── res/                  # ikony, motywy i ciągi w 22 językach
    │       └── assets/bin/           # dołączony sqlite3 (zobacz BINARIES.md)
    ├── dex/                          # źródła pomocniczego dex dla WebUI
    └── webui/                        # moduł WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # dołączony sqlite3, na ABI
        ├── etc/                      # vdgoogle_helper.dex, pomocnik na urządzeniu (budowany z dex/)
        ├── vdlu/                     # podpisany podsystem samoaktualizacji
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # klucz publiczny projektu
        │   └── verify/<abi>/         # weryfikator ed25519-mini (zobacz BINARIES.md)
        └── webroot/                  # WebUI w HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # ciągi w 22 językach dla WebUI
```

## Gdzie co żyje

- **Czytniki**: co VD Google czyta i jak to czyta, żyją wyłącznie w
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (aplikacja) i
  `VDGoogle/webui/webroot/scripts.js` (WebUI). Oba odzwierciedlają się nawzajem dokładnie.
- **Teksty** zawierają każdą etykietę w 22 językach, w dwóch lustrzanych zestawach: aplikacja w
  `res/values*/strings.xml`, WebUI w `webroot/lang/`. Etykietę zmienioną w jednym zmienia się też w drugim.
- **Dokumentacja** żyje w `docs/`. Jest źródłem prawdy dla wiki projektu, wiki jest z niej
  generowane (zobacz `.github/scripts/gen_wiki.sh`).
- **Wbudowane narzędzie** (`sqlite3`) żyje w `assets/bin/` dla aplikacji i `bin/` dla
  modułu, i jest udokumentowane w [Wbudowane pliki binarne](BINARIES.md).

## Wynik kompilacji

Kompilacje release produkują APK i ZIP WebUI. Artefakty kompilacji nie są commitowane.
Zobacz readme, aby dowiedzieć się, jak budować.

## Stan czasu wykonania

Na urządzeniu moduł WebUI przechowuje swój stan pod `/data/adb/vdgoogle/`:

- `.job-*`: krótkotrwały obszar roboczy jednego odczytu w tle: jego wynik oraz kopie bazy danych odkładane na bok, aby zapytanie nigdy nie dotykało żywego pliku. Każdy odczyt usuwa swój własny, a wszelkie pozostałości po przerwanym uruchomieniu są czyszczone przez późniejszy odczyt. Nic tutaj nie jest przechowywane.
- `actions.jsonl`: lokalny log działań (wyczyszczenie pamięci
  podręcznej Google Wallet / Google Pay i każdy eksport), po jednej linii JSON każde, ograniczony do ostatnich 200
  wpisów. Nigdy nie opuszcza urządzenia.
- `vdlu/`: ustawienia i stan samoaktualizacji oraz narzędzie do pobierania, jeśli trzeba było je pobrać. Znajdują się poza modułem, więc jego ponowna instalacja ich nie resetuje.

Aplikacja przechowuje te same krótkotrwałe kopie scratch we własnej prywatnej pamięci
podręcznej, a swój log działań zapisuje wewnątrz własnego prywatnego katalogu plików.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
