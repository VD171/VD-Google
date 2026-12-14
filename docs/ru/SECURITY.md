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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · Русский · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# Политика безопасности

VD Google: инструмент приватности. Он работает от имени root и читает чувствительное
состояние, поэтому к сообщениям о безопасности относятся серьёзно.

## Сообщение об уязвимости

Пожалуйста, сообщайте о проблемах безопасности **приватно**, а не в публичном issue:

- Электронная почта **vd.priv8@pm.me**.
- Опишите проблему, затронутую версию и как её воспроизвести.
- Если речь об утечке данных, опишите класс проблемы, прилагать рабочий эксплойт не нужно.

Вы получите ответ как можно скорее. Пожалуйста, дайте разумный срок на исправление
проблемы до любого публичного раскрытия.

## Что считается проблемой безопасности

Из-за того, что обещает VD Google, особенно важны следующие:

- Что угодно, что заставило бы приложение обратиться к сети или отправить любые данные за
  пределы устройства.
- Что угодно, что утекло бы личные данные в **экспорт** (номер телефона, учётные данные,
  содержимое сообщений, имя контакта или отпечаток конкретной личности).
- Что угодно, что позволило бы единственному санирующему действию изменить состояние без
  подтверждения или без записи в журнал.

## Что не является проблемой безопасности

- Показание, которое выглядит «неправильно», но является честной правдой (например,
  линии RCS со стороны оператора читаются «Нет», пока RCS работает через бэкенд Google).
  См. [руководство пользователя](USER-GUIDE.md).
- Отсутствие вердикта Play Integrity. Этого вердикта нет на устройстве, и VD Google не
  станет его выдумывать.

## Поддерживаемые версии

Поддерживается только последняя выпущенная версия. Пожалуйста, воспроизведите на последней
сборке перед тем, как сообщать.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
