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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · Русский · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Встроенные двоичные файлы: происхождение и аудит

VD Google обещает, что внутри него не поставляется ничего непрозрачного. Он работает от
имени root и читает ваше самое приватное состояние, поэтому вы должны иметь возможность
точно видеть, что он в себе несёт. Эта страница перечисляет единственный нативный
инструмент, который поставляют приложение и модуль, откуда он берётся и как его проверить.

## Принцип

VD Google несёт ровно один нативный инструмент: команду `sqlite3` вместе с небольшим
набором разделяемых библиотек, которые ей нужны. Он требуется потому, что собственный
системный SQLite Android не может открыть базы данных других приложений на некоторых
прошивках производителей, из-за чего VD Google на таких устройствах ничего бы не прочитал.
См. [Архитектуру](ARCHITECTURE.md) о причинах.

- **Взято из апстрима, никогда с устройства.** `sqlite3` и его библиотеки берутся из
  официального репозитория пакетов **Termux** (`packages.termux.dev/apt`), из подписанных
  пакетов `.deb`, а не копируются из Termux, установленного на каком-то телефоне.
- **Одни и те же байты везде.** Идентичные файлы поставляются в приложении (под
  `assets/bin/`) и в модуле WebUI (под `bin/`), поэтому оба читают одним движком и
  согласуются.
- **Контрольная сумма: личность.** По какому бы пути ни лежала копия, она является
  настоящим инструментом, только если её SHA-256 совпадает с записанным значением.
- **Записанный аудиторский след.** Каждый каталог ABI несёт `PROVENANCE.json`, в котором
  перечислены каждый исходный пакет (имя, версия, URL, SHA-256 файла `.deb`) и SHA-256
  каждого поставляемого файла. Ничего не включается без записи, которую вы можете проверить.

## Происхождение

`.github/scripts/build_bin.sh` собирает полезную нагрузку во время сборки, без компилятора
и без NDK. Для каждого ABI он:

1. читает индекс Termux Packages и разрешает пакет `sqlite` плюс его транзитивные
   зависимости (`readline`, `ncurses`, `zlib`, `libandroid-support`);
2. скачивает и распаковывает официальные подписанные файлы `.deb`;
3. копирует `sqlite3`, затем копирует только то замыкание разделяемых библиотек, которое
   двоичному файлу действительно нужно (разрешённое с помощью `readelf`), пропуская
   библиотеки, которые Android всегда предоставляет сам;
4. записывает `PROVENANCE.json`.

Двоичные файлы Termux динамически линкуются с собственными библиотеками Termux, поэтому
VD Google поставляет это замыкание рядом с `sqlite3` и запускает его с `LD_LIBRARY_PATH`,
указывающим на встроенный каталог `lib/`. Termux использует версионированные soname
(`libz.so.1`, `libreadline.so.8`, `libncursesw.so.6`), поэтому они никогда не конфликтуют
с собственными библиотеками фреймворка Android. `LD_LIBRARY_PATH` устанавливается только
для процесса `sqlite3`, никогда глобально.

## Файлы

Апстримная оболочка командной строки **SQLite**, пакет Termux **sqlite 3.54.1-1**. Одна
полезная нагрузка на ABI: двоичный файл `sqlite3` плюс его замыкание из четырёх библиотек
(`libreadline.so.8`, `libncursesw.so.6`, `libz.so.1`, `libandroid-support.so`). Каждый
поставляемый файл, с его SHA-256 и размером:

`arm64-v8a`:

```
7aa726994d3b6316941eebd5a19e8155492281cd10d86dd9e04c9f11a400dad3  sqlite3  (1584288 bytes)
739cf829511d71dafd6c67fdbb70f3f0c6048642ea2e1967790ee961fde14430  lib/libandroid-support.so  (20736 bytes)
795f855f5a988d9e89116847b2c9aa03720cedbc02026259ca735be25398c4c5  lib/libncursesw.so.6  (384496 bytes)
7437d5e30e2a326f3000286295cb9ba30a2e45f9ca5a91feba9ec12d0f1a161d  lib/libreadline.so.8  (321912 bytes)
df5e95e3ea1ffb8f2e0dcebfc43a6c0824b6aebec11752ad8f8764123e24f8a6  lib/libz.so.1  (74056 bytes)
```

`armeabi-v7a`:

```
ca1f5837b178a4b08b10baba585e80565b83ebe269d60770795cb8aa3bd3e053  sqlite3  (1079112 bytes)
2d569da2ffc5515fd4d634f22ab5d13c2686d38e8869ceed847ad3319c6bf999  lib/libandroid-support.so  (17384 bytes)
e7c301bc235e39984ab71f1906b00cc8cdfaea3451207597bc96132c8e247ca9  lib/libncursesw.so.6  (255700 bytes)
9151947397181668cc3cf5bdb9560f0e1b299d7b43bf2b5b65fc236de081c5b8  lib/libreadline.so.8  (206236 bytes)
fcf98d0343a3bc6326e08f92ca30f7a456eca87aa3834c05c1042a1c2daedeac  lib/libz.so.1  (56048 bytes)
```

`x86`:

```
9b936d8539634249836b7bfb1b51b68f108f94b5cf3b9e02bab8cbb4a222250c  sqlite3  (1637296 bytes)
b1004239a469cb492b683f28f1b59d525cb40715be6bcb51bf86c3351c0b59d8  lib/libandroid-support.so  (19656 bytes)
e3a0c521443635effaf29bbd3387b080e960b86fea2a50c2c49cd74ead637079  lib/libncursesw.so.6  (357980 bytes)
026876da62e303293d2ea3e33f14231964a02a12a93b076938d9589392323b73  lib/libreadline.so.8  (268876 bytes)
1b5e10b598b40dedac5c51636067c1f94f8b83b643912bc5ad2b8d0b15d7552f  lib/libz.so.1  (77892 bytes)
```

`x86_64`:

```
70ef3fff45e735859d139fb893300cdf7d4cf371030c7d2e6fc3dc737de0642c  sqlite3  (1612376 bytes)
f0f44e60090b07b3536729993fad94bb6127ff1c6f70188f5c6dab6a33b85dda  lib/libandroid-support.so  (20640 bytes)
79789fd21d13b82fa87d6373382c815b3d97838962351ab3ec2f7f77edf79c09  lib/libncursesw.so.6  (384896 bytes)
f8b0eb7ef121241c400824c0cc59e1eb2c02ca8901d526d428d41ee20fc40a13  lib/libreadline.so.8  (308584 bytes)
9ac487f65c341194dd285b5cdb5464190552813800d78379953a45023d5b2a34  lib/libz.so.1  (82824 bytes)
```

Те же контрольные суммы записаны в каждом `bin/<abi>/PROVENANCE.json`, который поставляется
рядом с двоичным файлом.

## Проверьте сами

Из клонированного исходного кода подтвердите каждый поставляемый файл:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/app/src/main/assets/bin/*/lib/* \
          VDGoogle/webui/bin/*/sqlite3 VDGoogle/webui/bin/*/lib/*
```

Каждый хеш должен совпасть со списком выше, а копии приложения и WebUI должны совпадать
друг с другом. Чтобы проверить всю полезную нагрузку от начала до конца, заново скачайте
закреплённые URL файлов `.deb`, перечисленные в каждом `PROVENANCE.json`, распакуйте их и
сравните значения SHA-256 файлов.

## Целостность при прошивке

Модуль WebUI проверяет себя во время установки. Каждый поставляемый файл идёт рядом с
файлом-спутником `.sha256`, и `customize.sh` проверяет каждый из них, прежде чем трогать
систему, если файл был повреждён или `.zip` был обрезан при передаче, прошивка прерывается
с понятным сообщением вместо установки повреждённой нагрузки. Проверка безопасно
пропускается на редких устройствах, в recovery которых нет `sha256sum`, понимающего `-c`.

## Для чего он используется

`sqlite3` запускается от имени root против копии базы, отложенной в сторону, исключительно
для **чтения**. Он никогда не используется для записи в какие-либо базы данных Google.
Его единственная задача: позволить VD Google читать одни и те же значения на каждом
устройстве. Никакой другой нативный двоичный файл не поставляется.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
