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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · Русский · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# ИИ-агенты

VD Google превращает собственные записи Google на устройстве в то, что **ИИ-агент может прочитать за один шаг**. Вместо того чтобы открывать несколько приложений и баз данных Google и угадывать их смысл, агент читает единый структурированный **экспорт** и точно знает, что устройство сообщает о RCS, Google Wallet и Play Integrity.

Эта страница развивает идею, представленную в README.

## Экспорт

И приложение, и WebUI создают один и тот же экспорт JSON:

- **Приложение**: действие **Экспорт** делится отчётом или сохраняет его.
- **WebUI**: действие **Экспорт** записывает его в `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

У обоих одинаковая схема, потому что приложение и WebUI поддерживаются идентичными. Ничего никуда не отправляется: экспорт записывается на устройстве и остаётся на нём.

## Что в нём есть

Экспорт, это один объект JSON со следующими ключами верхнего уровня:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone` - что создало отчёт, из какой поверхности (приложение или WebUI), версию схемы и когда, в помеченном часовом поясе устройства.
- `rcsConnected`, `walletAttested` - итоговый вердикт в виде простого true или false, либо null, когда устройство не даёт ответа, чтобы агент читал ответ, не выводя его из подробностей ниже.
- `device` - производитель, модель, версия Android и уровень SDK.
- `rcs` - доступность, состояние, версия конфигурации, совместимые контакты, разрешение оператора, присутствие (UCE) и связанные метки времени.
- `wallet` - аттестация платежей, оборудование NFC, состояние бесконтактной оплаты, принятие блокировки экрана и добавлялась ли когда-либо карта.
- `diagnostics` - раздел самопроверки, созданный для отчётов об ошибках.

Экспорт не содержит **никаких персональных данных**: ни номера телефона, ни учётных данных, ни содержимого сообщений, ни имени контакта. Каждое значение, это честное чтение: реальное нет остаётся нет, устаревший кэш помечается как кэшированный, отсутствующее значение, Неизвестно.

## Только чтение, с одним регистрируемым действием

VD Google читает. Единственное исключение, действие очистки (удаление кэшированного результата аттестации Google Wallet, чтобы принудительно выполнить повторную проверку). Каждое действие, изменяющее состояние, запрашивает подтверждение на устройстве и записывается в локальный журнал действий в формате JSON. Агент, управляющий WebUI, видит то же подтверждение и тот же журнал, нет никакого скрытого или нерегистрируемого пути.

## Файл, а не сетевой сервис

VD Google не предоставляет ни сетевого API, ни сокета для ваших данных: он не объявляет вообще никаких разрешений, а WebUI обращается к сети только для собственных подписанных обновлений. Агент использует **файл экспорта**, он не вызывает сервис. Это и есть гарантия приватности, сохраняемая даже при автоматизации.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
