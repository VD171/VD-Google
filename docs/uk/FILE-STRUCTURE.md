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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · Українська · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Структура файлів

Як влаштовано репозиторій VD Google, щоб ви могли орієнтуватися у джерелі.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, 22 мовами
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # нотатки до релізу для користувача
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # керування (англійська канонічна)
├── images/                           # логотип і промо-зображення
├── docs/                             # ця документація (джерело wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # знімки екрана додатка, за мовами
│   └── <lang>/                       # ті самі документи кожною мовою
├── tools/                            # gen-update-json.sh, який записує update.json
├── .github/                          # робочі процеси CI, релізу та wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, перевірки походження
└── VDGoogle/                         # проєкт Gradle
    ├── app/                          # додаток Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # читачі та їхні моделі даних
    │       │   ├── ui/               # екрани Compose та view model
    │       │   ├── root/             # міст libsu RootService
    │       │   └── util/             # експорт, форматування, журнал дій
    │       ├── cpp/                  # ksusu.c, помічник root-exec (зібраний у .so)
    │       ├── aidl/                 # інтерфейс IPC RootService
    │       ├── res/                  # значки, теми та рядки 22 мовами
    │       └── assets/bin/           # вбудований sqlite3 (див. BINARIES.md)
    ├── dex/                          # джерельний код допоміжного dex для WebUI
    └── webui/                        # модуль WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # вбудований sqlite3, за ABI
        ├── etc/                      # vdgoogle_helper.dex, помічник на пристрої (збирається з dex/)
        ├── vdlu/                     # підсистема підписаного самооновлення
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # публічний ключ проєкту
        │   └── verify/<abi>/         # верифікатор ed25519-mini (див. BINARIES.md)
        └── webroot/                  # WebUI на HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # рядки 22 мовами для WebUI
```

## Де що живе

- **Reader'и** (що VD Google читає і як воно читає) живуть лише в
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (додаток) та
  `VDGoogle/webui/webroot/scripts.js` (WebUI). Обидва точно віддзеркалюють одне одного.
- **Рядки** містять кожен напис 22 мовами, у двох дзеркальних наборах: додаток у
  `res/values*/strings.xml`, WebUI у `webroot/lang/`. Напис, змінений в одному, змінюється і в другому.
- **Документація** живе в `docs/`. Вона є джерелом істини для вікі проєкту, вікі
  генерується з неї (дивіться `.github/scripts/gen_wiki.sh`).
- **Вбудований інструмент** (`sqlite3`) живе в `assets/bin/` для додатка та `bin/` для
  модуля, і задокументований у [Вбудовані бінарні файли](BINARIES.md).

## Вихід збірки

Release-збірки створюють APK та WebUI ZIP. Артефакти збірки не коммітяться.
Дивіться readme, як збирати.

## Стан під час виконання

На пристрої WebUI-модуль тримає свій стан під `/data/adb/vdgoogle/`:

- `.job-*`: тимчасова робоча область одного фонового читання: його вивід і копії бази даних, відкладені вбік, щоб запит ніколи не торкався живого файлу. Кожне читання видаляє свою, а будь-який залишок від перерваного запуску очищується одним із наступних читань. Тут нічого не зберігається.
- `actions.jsonl`: локальний журнал дій (очищення кешу Google Wallet / Google Pay і кожен експорт), по
  одному JSON-рядку на кожну, обмежений останніми 200 записами. Він ніколи не залишає пристрій.
- `vdlu/`: налаштування та стан самооновлення, а також програма завантаження, якщо її довелося завантажити. Вони лежать поза модулем, тож його перевстановлення їх не скидає.

Додаток натомість тримає ті самі короткоживучі scratch-копії у власному приватному кеші та
записує свій журнал дій у власний приватний каталог файлів.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
