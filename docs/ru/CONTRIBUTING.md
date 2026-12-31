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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · Русский · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Участие в проекте

Спасибо за интерес к VD Google. Вклад приветствуется: переводы, сообщения об ошибках,
документация и код.

## Основные правила

- **VD Google читает правду и никогда ничего не подделывает.** Ваш вклад должен сохранять
  это. Настоящий отрицательный результат остаётся отрицательным, устаревший кэш помечается
  как кэшированный, отсутствующее значение: «Неизвестно». Не смягчайте показание, чтобы
  оно выглядело приятнее.
- **Приватность абсолютна.** Приложение не объявляет разрешений и читает только на
  устройстве. WebUI обращается к сети только ради одного, чтобы загрузить собственные
  подписанные обновления, а на устройстве без `curl` ещё и подписанную копию этой программы загрузки. Так и держите:
  никогда не добавляйте разрешение приложению, никогда не добавляйте телеметрию и никогда
  не отправляйте за пределы устройства ничего о пользователе.
- **Приложение и WebUI идентичны.** Любое изменение в том, что показывается, или в
  экспортируемом отчёте должно попасть в оба, с одинаковыми формулировками. Они никогда
  не должны расходиться.
- **Подписи живут в обоих местах, на 22 языках.** Каждая строка, видимая пользователю, определена
  для приложения (`res/values*/strings.xml`) и для WebUI (`webroot/lang/`). Если вы
  добавляете или меняете подпись, обновите все языки.

## Переводы

Переводы: самый лёгкий и самый ценный вклад. Файл readme переводится по языкам
(`README.<lang>.md`), строки приложения и WebUI переводятся по языкам, а эта документация размещается под
`docs/<lang>/`. Соблюдайте единую терминологию внутри языка, выдерживайте существующий
тон и никогда не переводите машинно технический термин, в котором не уверены.

## Сообщение об ошибке

Откройте issue с указанием модели устройства, версии Android и, если дело в показании,
**экспорта** (он не содержит личных данных). Раздел диагностики в экспорте создан именно
для этого.

## Код

- Собирайте release, никогда не debug. Тестируйте на реальном устройстве с root.
- Не держите комментарии в коде, имена объясняют замысел. Единственный заголовок: баннер
  лицензии в начале каждого файла исходного кода.
- Соблюдайте существующий стиль и держите изменения сфокусированными.

## Лицензия

Внося вклад, вы соглашаетесь, что ваш вклад лицензируется в соответствии с лицензией
проекта **GNU AGPL-3.0-or-later**.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
