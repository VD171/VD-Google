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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · Русский · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Структура файлов

Как устроен репозиторий VD Google, чтобы вы могли ориентироваться в исходном коде.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, на 22 языках
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # заметки о релизе для пользователя
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # управление (английский канонический)
├── images/                           # логотип и промо-изображения
├── docs/                             # эта документация (источник wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # снимки экрана приложения, по языкам
│   └── <lang>/                       # те же документы на каждом языке
├── tools/                            # gen-update-json.sh, который записывает update.json
├── .github/                          # рабочие процессы CI, релиза и wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, проверки происхождения
└── VDGoogle/                         # проект Gradle
    ├── app/                          # приложение Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # читатели и их модели данных
    │       │   ├── ui/               # экраны Compose и view model
    │       │   ├── root/             # мост libsu RootService
    │       │   └── util/             # экспорт, форматирование, журнал действий
    │       ├── cpp/                  # ksusu.c, помощник root-exec (собран в .so)
    │       ├── aidl/                 # интерфейс IPC RootService
    │       ├── res/                  # значки, темы и строки на 22 языках
    │       └── assets/bin/           # встроенный sqlite3 (см. BINARIES.md)
    ├── dex/                          # исходный код вспомогательного dex для WebUI
    └── webui/                        # модуль WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # встроенный sqlite3, по ABI
        ├── etc/                      # vdgoogle_helper.dex, помощник на устройстве (собирается из dex/)
        ├── vdlu/                     # подсистема подписанного самообновления
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # публичный ключ проекта
        │   └── verify/<abi>/         # верификатор ed25519-mini (см. BINARIES.md)
        └── webroot/                  # WebUI на HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # строки на 22 языках для WebUI
```

## Где что живёт

- **Читатели** (что VD Google читает и как он это читает) живут только в
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (приложение) и
  `VDGoogle/webui/webroot/scripts.js` (WebUI). Эти два точно зеркалят друг друга.
- **Строки** содержат каждую подпись на 22 языках, в двух зеркальных наборах: у приложения в
  `res/values*/strings.xml`, у WebUI в `webroot/lang/`. Подпись, изменённая в одном, меняется и в другом.
- **Документация** живёт в `docs/`. Это источник истины для вики проекта, вики
  генерируется из неё (см. `.github/scripts/gen_wiki.sh`).
- **Встроенный инструмент** (`sqlite3`) живёт в `assets/bin/` для приложения и `bin/` для
  модуля и описан в разделе [Встроенные двоичные файлы](BINARIES.md).

## Результат сборки

Релизные сборки производят APK и ZIP WebUI. Артефакты сборки не коммитятся. О том, как
собирать, см. в readme.

## Состояние времени выполнения

На устройстве модуль WebUI держит своё состояние в `/data/adb/vdgoogle/`:

- `.job-*`: недолговечная рабочая область одного фонового чтения: его вывод и копии базы данных, отложенные в сторону, чтобы запрос никогда не трогал живой файл. Каждое чтение удаляет свою, а любой остаток от прерванного запуска очищается одним из последующих чтений. Здесь ничего не хранится.
- `actions.jsonl`: локальный журнал действий (очистка кэша Google
  Wallet / Google Pay и каждый экспорт), по одной JSON-строке на каждое, ограниченный последними 200 записями. Он никогда
  не покидает устройство.
- `vdlu/`: настройки и состояние самообновления, а также программа загрузки, если её пришлось скачать. Они лежат вне модуля, поэтому его переустановка их не сбрасывает.

Приложение держит такие же недолговечные временные копии вместо этого в своём собственном
приватном кэше и пишет свой журнал действий внутри собственного приватного каталога файлов.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
