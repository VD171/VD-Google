<!--
  ======================================================================
   VD GOOGLE  ::  your Google services, read on-device
   RCS, Google Wallet and Play Integrity attestations: local, no internet.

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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · فارسی · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# حریم خصوصی

حریم خصوصی یک ویژگیِ VD Google نیست، بلکه کل هدف آن است. این صفحه دقیقاً بیان می‌کند که اپلیکیشن با داده‌های شما چه می‌کند و چه نمی‌کند، با عباراتی روشن که می‌توانید راستی‌آزمایی کنید.

## قول

- **هیچ مجوز اینترنتی داده نمی‌شود.** مانیفست اپلیکیشن هیچ مجوزی اعلام نمی‌کند: نه اینترنت، نه حافظه، نه مخاطبان، هیچ. چیزی برای اجازه دادن وجود ندارد.
- **هیچ‌چیز ذخیره، ارسال یا منتقل نمی‌شود** به هیچ فایل یا سرور بیرون از دستگاه شما.
- هر خواندن **به‌صورت محلی، از طریق root** رخ می‌دهد و روی دستگاه می‌ماند.

## چرا به‌جای مجوزها به root نیاز دارد

وضعیت RCS، Wallet و اتستیشنی که VD Google توضیح می‌دهد در نواحیِ محافظت‌شده و تنها-سیستمیِ اندروید قرار دارد که اپلیکیشن‌های عادی نمی‌توانند آن را ببینند. VD Google آن‌ها را با root می‌خواند، نه با درخواست مجوزهای گسترده از شما. root راهِ ورودِ باریک و قابل‌حسابرسی است؛ انبوهی از مجوزهای زمان‌اجرا راهِ گسترده و نشت‌دار خواهد بود. اپلیکیشن راهِ باریک را برمی‌گزیند.

## خروجی پاک‌سازی می‌شود

وقتی گزارشی را خروجی می‌گیرید، VD Google پیش از نوشتن آن را پاک‌سازی می‌کند:

- **هرگز گنجانده نمی‌شود:** شمارهٔ تلفن شما، هر اعتبارنامه، کوکی یا توکن، محتوای پیام، نام مخاطبان، یا blobهای خامِ قابلیت‌ها.
- **پنهان‌شده:** رشته‌های طولانی از ارقام و مقادیری که شبیه راز هستند با یک جانگهدار جایگزین می‌شوند.
- **تشخیص‌ها** تنها ساختار را حمل می‌کنند (نام‌های شِما، شمارش‌ها، اندازه‌ها، نسخه‌ها). هر اثرانگشتِ مختص به یک هویت که اتفاقاً درون یک نام پدیدار شود فشرده و حذف می‌شود.

گزارش از آنِ شماست. هر جا که انتخاب کنید نوشته می‌شود، تنها در صورتی به اشتراک گذاشته می‌شود که شما آن را به اشتراک بگذارید، و چیزی که شما را شناسایی کند در آن نیست.

## کنش‌ها صریح و ثبت‌شده‌اند

VD Google می‌تواند نتیجهٔ اتستیشنِ نهان‌شدهٔ Google Wallet را پاک کند تا یک بازبینیِ آینده از نو آغاز شود. هر کنشی که وضعیت را تغییر می‌دهد:

1. نخست از شما می‌خواهد که تأیید کنید، و
2. در یک گزارشِ محلیِ JSON روی دستگاه نوشته می‌شود.

هیچ کنشی هرگز به شبکه نمی‌رسد، و هیچ‌چیز از تلفن شما بیرون نمی‌رود.

## خودتان راستی‌آزمایی کنید

لازم نیست هیچ‌یک از این‌ها را بر اساس اعتماد بپذیرید:

- کد منبع عمومی است: <https://github.com/VD171/VD-Google>.
- مانیفست در کد منبع است؛ تأیید کنید که هیچ مجوزی اعلام نمی‌کند.
- Content-Security-Policy مربوط به WebUI در کد منبع است؛ تأیید کنید که هر مبدأ راه‌دور را مسدود می‌کند.
- باینری‌های همراه با جمع‌های کنترلی در [باینری‌های همراه](BINARIES.md) مستند شده‌اند.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است؛ به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
