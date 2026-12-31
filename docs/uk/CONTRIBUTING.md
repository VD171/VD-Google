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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · Українська · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Внесок

Дякуємо за інтерес до VD Google. Внески вітаються: переклади, повідомлення про помилки,
документація та код.

## Основні правила

- **VD Google читає правду і ніколи нічого не підробляє.** Внески повинні це зберігати. Справжній
  негативний результат залишається негативним, застарілий кеш позначається як кешований, відсутнє
  значення є Невідомим. Не пом'якшуйте показання, щоб вони виглядали краще.
- **Приватність є абсолютною.** Додаток не оголошує жодних дозволів і читає лише на пристрої.
  WebUI звертається до мережі лише задля одного, щоб отримати власні підписані оновлення, а на пристрої без `curl` ще й підписану копію цієї програми завантаження. Так і тримайте: ніколи не додавайте дозвіл додатка, ніколи не
  додавайте телеметрію і ніколи не надсилайте за межі пристрою нічого про користувача.
- **Додаток і WebUI ідентичні.** Будь-яка зміна в тому, що показується, або в експортованому
  звіті повинна потрапити в обидва, з однаковим формулюванням. Вони ніколи не повинні розходитися.
- **Написи існують в обох місцях, 22 мовами.** Кожен видимий користувачеві рядок визначений для
  додатка (`res/values*/strings.xml`) і WebUI (`webroot/lang/`). Якщо ви додаєте або змінюєте
  напис, оновіть усі мови.

## Переклади

Переклади є найпростішим і найціннішим внеском. Readme перекладається
по кожній мові (`README.<lang>.md`), рядки додатка і WebUI по кожній мові, а ця
документація розміщується під `docs/<lang>/`. Тримайте термінологію послідовною в межах однієї мови, дотримуйтесь
наявного тону і ніколи не перекладайте машинно технічний термін, у якому ви не впевнені.

## Повідомлення про помилку

Відкрийте issue з моделлю вашого пристрою, версією Android і, якщо йдеться про показання,
**експортом** (він не містить персональних даних). Діагностичний розділ експорту створено саме
для цього.

## Код

- Збирайте release, ніколи не debug. Тестуйте на справжньому, рутованому пристрої.
- Тримайте коментарі поза кодом, імена пояснюють намір. Єдиний заголовок: банер
  ліцензії на початку кожного файлу вихідного коду.
- Дотримуйтесь наявного стилю і тримайте зміни сфокусованими.

## Ліцензія

Роблячи внесок, ви погоджуєтеся, що ваш внесок ліцензовано згідно з
**GNU AGPL-3.0-or-later** проєкту.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
