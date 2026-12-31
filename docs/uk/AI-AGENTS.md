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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · Українська · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Агенти ШІ

VD Google перетворює власні записи Google на пристрої на те, що **агент ШІ може прочитати за один крок**. Замість того щоб відкривати кілька додатків і баз даних Google та вгадувати їхнє значення, агент читає єдиний структурований **експорт** і точно знає, що пристрій повідомляє про RCS і Google Wallet / Google Pay.

Ця сторінка розгортає ідею, представлену в README.

## Експорт

І додаток, і WebUI створюють той самий експорт JSON:

- **Додаток**: дія **Експортувати** ділиться звітом або зберігає його.
- **WebUI**: дія **Експортувати** записує його в `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Обидва мають однакову схему, бо додаток і WebUI тримають ідентичними. Нічого нікуди не надсилається: експорт записується на пристрої й залишається на ньому.

## Що в ньому є

Експорт, це один об'єкт JSON із такими ключами верхнього рівня:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: що створило звіт, з якої поверхні (додаток або WebUI), версію схеми і коли, у позначеному часовому поясі пристрою.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: підсумкові вердикти у вигляді простого true чи false, або null, коли пристрій не дає відповіді, щоб агент читав відповідь, не виводячи її з деталей нижче.
- `device`: виробник, модель, версія Android і рівень SDK.
- `rcs`: доступність, стан, версія конфігурації, сумісні контакти, дозвіл оператора, присутність (UCE) та пов'язані позначки часу.
- `wallet`: який платіжний додаток встановлено (Google Wallet і Google Pay), атестація платежів, зведення списку дозволених для платежів (скільком додаткам, що запитували в Google платіжний вердикт на цьому пристрої, було дозволено), обладнання NFC, стан безконтактної оплати, прийняття блокування екрана і чи колись додавалася картка. Також показано причину, яку Google Pay зберіг, якщо він заблокував пристрій.
- `diagnostics`: розділ самоперевірки, створений для звітів про помилки.

Експорт не містить **жодних персональних даних**: ні номера телефону, ні облікових даних, ні вмісту повідомлень, ні імені контакту. Кожне значення є чесним зчитуванням: справжнє заперечне значення залишається `false`, а відсутнє дорівнює `null`. `available`, `state` і `featureEnabled` є прапорцями, які кешує Google, і вони можуть відставати, тож довіряйте `rcsConnected`.

## Лише читання, з однією реєстрованою дією

VD Google читає. Єдиним винятком є дія очищення (видалення кешованого результату атестації Google Wallet / Google Pay, щоб примусити повторну перевірку). Кожна дія, що змінює стан, запитує підтвердження на пристрої й записується до локального журналу дій у форматі JSON. Агент, що керує WebUI, бачить те саме підтвердження і той самий журнал, немає жодного прихованого чи нереєстрованого шляху.

## Файл, а не мережева служба

VD Google не надає ні мережевого API, ні сокета для ваших даних: він не оголошує жодних дозволів, а WebUI звертається до мережі лише щоб завантажити власні підписані оновлення, а на пристрої без `curl` ще й підписану копію цієї програми завантаження. Агент споживає **файл експорту**, він не викликає сервіс. Це і є гарантія приватності, збережена навіть для автоматизації.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
