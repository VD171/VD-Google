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

# VD Google

<p align="center">
  <img src="images/logo-wordmark.png" alt="VD Google" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/VD-Google?label=release&color=0969da" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/VD-Google/releases"><img src="https://img.shields.io/github/downloads/VD171/VD-Google/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/VD-Google/stargazers"><img src="https://img.shields.io/github/stars/VD171/VD-Google?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>Ваши сервисы Google, прочитанные на устройстве. Ничто из того, что вы видите, его никогда не покидает.</b><br>
  VD Google показывает, что сам Google записывает на вашем телефоне о RCS, Wallet и Play Integrity, и объясняет каждый пункт, не отправляя ничего никуда.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-Home">Вики</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-USER-GUIDE">Руководство пользователя</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-ARCHITECTURE">Архитектура</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-PRIVACY">Конфиденциальность</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-BINARIES">Встроенные бинарные файлы</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ru-FILE-STRUCTURE">Структура файлов</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · Русский · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/ru/about.png" height="420"/>
  <img src="docs/screenshots/ru/droidguard.png" height="420"/>
  <img src="docs/screenshots/ru/rcs.png" height="420"/>
  <img src="docs/screenshots/ru/wallet.png" height="420"/>
  <img src="docs/screenshots/ru/attestations.png" height="420"/>
</p>

---

## Приложение или WebUI

Каждый выпуск доступен в двух вариантах, и оба читают одно и то же на вашем устройстве:

- **Приложение**: файл `.apk`, обычное приложение Android.
- **WebUI**: файл `.zip`, модуль, который вы устанавливаете в своём root-менеджере (KernelSU, APatch или Magisk) и открываете оттуда.

В обоих случаях требуется root.

## Что он показывает

### RCS
Доступен ли RCS для вашей линии, ваш номер RCS, состояние RCS, версия конфигурации, сколько ваших контактов поддерживают RCS, разрешение оператора, присутствие (UCE) и связанные метки времени (подготовка, синхронизация, последнее сообщение, истечение токена и другое). Также показывает, готов ли Gemini в Google Messages: Magic Compose (помощь Gemini в написании текста), ИИ-движок на устройстве (AICore, на котором работает Gemini Nano) и чат с Gemini, который доставляется через RCS.

### Google Wallet и Google Pay
Какое платёжное приложение установлено, Google Wallet или Google Pay (Google распределяет платежи между ними в зависимости от страны), аттестовано ли ваше устройство и внесено ли оно в список разрешённых для платежей, есть ли у него оборудование NFC, состояние платёжной службы и оплаты прикосновением, принята ли ваша блокировка экрана и добавлялась ли когда-либо карта. Также показывается причина, которую Google Pay сохранил, если он заблокировал устройство.

### DroidGuard
Признаёт ли Google Play это устройство сертифицированным. Это сертификация Play Protect, показываемая в Google Play. Аттестации, которые это устройство кэшировало для Play Integrity и DroidGuard. Показано время, когда каждая из них истекает.

### Аттестации (Play Integrity)
Приложения, недавно попросившие Google Play Integrity поручиться за ваше устройство, каждое со своим значком, названием, полным временем последнего запроса и числом запросов в текущем окне.

Каждый пункт сопровождается коротким объяснением простым языком того, что он на самом деле означает.

## Конфиденциальность: без телеметрии

Приложение VD Google не объявляет **вообще никаких разрешений**, даже доступа в интернет, и ничто из того, что оно читает, никогда не покидает ваше устройство: никакой телеметрии, никакой аналитики. Вы можете убедиться в этом в манифесте и в исходном коде. Модуль WebUI может загружать по сети собственные подписанные обновления, а на устройстве без `curl` ещё и подписанную копию этой программы загрузки. Запросы этих файлов: единственное, что он когда-либо отправляет.

## Требования

- Android 8.0 (API 26) или новее.
- Работает на устройствах arm, arm64, x86 и x86_64: телефонах, планшетах, эмуляторах и ChromeOS.
- **Требуется root.** Указанные выше сведения находятся в защищённых областях Android, доступных только системе. VD Google читает их с доступом суперпользователя и ничего больше с ними не делает. Без root приложение лишь показывает экран с объяснением, зачем нужен root.

## Метки времени

Всё время показывается в текущем часовом поясе вашего устройства, и часовой пояс всегда указывается.

## ИИ-агенты

VD Google записывает единственный **экспорт** JSON: структурированный, машиночитаемый снимок того, что Google фиксирует на вашем устройстве о RCS и Google Wallet / Google Pay, без каких-либо персональных данных. Агент, проверяющий устройство, читает один этот файл вместо того, чтобы вручную прочёсывать несколько приложений и баз данных Google. Приложение и WebUI создают совершенно одинаковую схему, и при создании экспорта сеть никогда не используется. См. [docs/ru/AI-AGENTS.md](docs/ru/AI-AGENTS.md).

## Сборка

Всегда release, никогда debug. Android-приложение собирается из `VDGoogle/` командой `./gradlew assembleRelease`, модуль WebUI упаковывается с помощью `webui/package.sh`. Нативный бинарник `sqlite3` компилируется из амальгамации SQLite (общественное достояние) с помощью Android NDK и фиксируется своим SHA-256. См. [Участие](docs/ru/CONTRIBUTING.md), [Встроенные бинарные файлы](https://github.com/VD171/VD-Google/wiki/ru-BINARIES) и [вики](https://github.com/VD171/VD-Google/wiki/ru-Home).

## Инкрементальные обновления (VDLU)

VD Google включает движок **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (вендорён в `webui/vdlu/`): модуль WebUI обновляется, скачивая только изменившиеся файлы (контентно-адресуемые блобы и подписанный `manifest.json`), вместо повторной загрузки всего `.zip`. Профиль **hardened** делает подпись ed25519 обязательной и блокирует понижение версии, а полный `.zip` остаётся действительным как запасной вариант. Приложение `.apk` это не затрагивает, и оно сохраняет чтение на устройстве без каких-либо разрешений.

- **На лету, без перепрошивки**: обновление применяется на месте, когда вы открываете WebUI, или из вкладки «Обновления», а `service.sh` ещё и проверяет обновления в фоне при загрузке. Если ни один фид недоступен, он ничего не делает.
- **Состояние** живёт в `/data/adb/vdgoogle/vdlu/`, вне модуля, поэтому переживает перепрошивку.
- **WebUI**: вкладка **Обновления** с индикатором прогресса и отменой, автообновление включено по умолчанию, и его можно там отключить.

## Документация

- **[Вики](https://github.com/VD171/VD-Google/wiki/ru-Home)**: вся документация, доступная для просмотра онлайн.
- **[Руководство пользователя](https://github.com/VD171/VD-Google/wiki/ru-USER-GUIDE)**: что читает каждый экран и что означает каждый результат.
- **[Архитектура](https://github.com/VD171/VD-Google/wiki/ru-ARCHITECTURE)** и **[Структура файлов](https://github.com/VD171/VD-Google/wiki/ru-FILE-STRUCTURE)**: как это работает и где всё находится.
- **[Конфиденциальность](https://github.com/VD171/VD-Google/wiki/ru-PRIVACY)**: каждое чтение идёт через root, никакой телеметрии, ничто из того, что вы видите, не покидает устройство.
- **[Встроенные бинарные файлы](https://github.com/VD171/VD-Google/wiki/ru-BINARIES)**: происхождение и SHA-256 каждого встроенного бинарного файла, для полного аудита.
- **[Участие в разработке](https://github.com/VD171/VD-Google/wiki/ru-CONTRIBUTING)** и **[Безопасность](https://github.com/VD171/VD-Google/wiki/ru-SECURITY)**.
- **[Журнал изменений](CHANGELOG.md)** и **[Кодекс поведения](https://github.com/VD171/VD-Google/wiki/ru-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Смотрите также

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: глобальная подмена отпечатка устройства, для всего устройства с охватом по приложениям и с WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: полное резервное копирование и восстановление приложений и данных с root, полностью управляемое из WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: автономный SSH-демон с root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: беспроблемный установщик с root для одиночных, пакетных и разделённых APK в обход магазина, с переключателем проверки Play Protect и подменой источника установки.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: отладчик методов устройства, который читает каждый элемент всеми методами, способными его прочитать, и сравнивает их рядом.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: инкрементальный движок самообновления без прошивки, встроенный в модули KernelSU, APatch и Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: дом и каталог Android-экосистемы VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: набор данных отпечатков `build.prop` устройств Pixel (форк [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: используйте Telegram как объектное хранилище из крошечного Go CLI.

## Контакты

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/VD-Google.4803837/
- **GitHub:** @VD171 https://github.com/VD171

## Лицензия

**GNU AGPL-3.0-or-later**: см. [LICENSE](LICENSE). Копилефт, включая сетевую оговорку: любой, кто запускает изменённую версию (даже как сервис), обязан предоставить её исходный код. Выбрана намеренно, чтобы форки оставались открытыми.

## Товарные знаки

VD Google: независимый, неофициальный проект. Он не связан с Google LLC, не одобрен и не спонсируется ею. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" и связанные названия и логотипы являются товарными знаками Google LLC. VD Google лишь читает то, что уже есть на вашем устройстве, и ничего никуда не отправляет.

## Теги

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Подпишитесь на канал для обновлений:** @Priv8_VD https://t.me/Priv8_VD
