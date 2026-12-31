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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · فارسی · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# سیاست امنیتی

‏VD Google یک ابزار حریم خصوصی است. به‌صورت root اجرا می‌شود و وضعیت حساس را می‌خواند، پس گزارش‌های امنیتی جدی گرفته می‌شوند.

## گزارش یک آسیب‌پذیری

لطفاً مسائل امنیتی را **به‌صورت خصوصی** گزارش دهید، نه در یک issue عمومی:

- به **vd.priv8@pm.me** ایمیل بزنید.
- مشکل، نسخهٔ متأثر، و نحوهٔ بازتولید آن را شرح دهید.
- اگر به افشای داده مربوط است، دستهٔ مشکل را شرح دهید، لازم نیست یک اکسپلویتِ کارآمد پیوست کنید.

هرچه زودتر پاسخی دریافت خواهید کرد. لطفاً پیش از هر افشای عمومی، بازهٔ زمانیِ معقولی برای رفع مشکل در نظر بگیرید.

## چه چیزی مسئلهٔ امنیتی به‌شمار می‌آید

به‌دلیل آنچه VD Google قول می‌دهد، موارد زیر به‌ویژه مهم‌اند:

- هر چیزی که باعث شود اپلیکیشن به شبکه برسد، یا هر داده‌ای را از دستگاه بیرون بفرستد.
- هر چیزی که باعث شود داده‌های شخصی به یک **خروجی** نشت کند (یک شمارهٔ تلفن، اعتبارنامه، محتوای پیام، نام مخاطب، یا یک اثرانگشتِ مختص به یک هویت).
- هر چیزی که به تنها کنشِ پاک‌سازی اجازه دهد وضعیت را بدون تأیید یا بدون ثبت‌شدن تغییر دهد.

## چه چیزی مسئلهٔ امنیتی نیست

- یک خوانش که «نادرست» به‌نظر می‌رسد اما حقیقتِ صادقانه است (برای نمونه، خطوط RCS سمتِ اپراتور که خیر می‌خوانند در حالی که RCS روی backend گوگل اجرا می‌شود). به [راهنمای کاربر](USER-GUIDE.md) مراجعه کنید.
- نبودِ یک حکم Play Integrity. آن حکم روی دستگاه نیست و VD Google آن را از خود نمی‌سازد.

## نسخه‌های پشتیبانی‌شده

تنها آخرین نسخهٔ منتشرشده پشتیبانی می‌شود. لطفاً پیش از گزارش، مشکل را روی آخرین ساخت بازتولید کنید.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است، به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
