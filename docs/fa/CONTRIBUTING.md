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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · فارسی · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# مشارکت

از علاقه‌ای که به VD Google دارید سپاسگزاریم. مشارکت‌ها خوشامد است: ترجمه‌ها، گزارش‌های اشکال، مستندات و کد.

## قواعد پایه

- **‏VD Google حقیقت را می‌خواند و هرگز چیزی را جعل نمی‌کند.** مشارکت‌ها باید این را حفظ کنند. یک منفیِ واقعی منفی می‌ماند، یک حافظهٔ نهانِ کهنه به‌عنوان نهان‌شده برچسب می‌خورد، یک مقدار غایب نامشخص است. یک خوانش را برای زیباتر به‌نظر رساندن نرم نکنید.
- **حریم خصوصی مطلق است.** اپلیکیشن هیچ مجوزی اعلام نمی‌کند و تنها روی دستگاه می‌خواند. WebUI تنها برای یک چیز به شبکه وصل می‌شود، برای گرفتن به‌روزرسانی‌های امضاشدهٔ خودش و، روی دستگاهی که `curl` ندارد، یک نسخهٔ امضاشده از این ابزار. همین‌طور نگهش دارید: هرگز مجوزی به اپلیکیشن اضافه نکنید، هرگز تله‌متری اضافه نکنید، و هرگز چیزی دربارهٔ کاربر را از دستگاه بیرون نفرستید.
- **اپلیکیشن و WebUI یکسان‌اند.** هر تغییر در آنچه نشان داده می‌شود، یا در گزارش صادرشده، باید در هر دو، با همان واژگان، اعمال شود. آن‌ها هرگز نباید از هم فاصله بگیرند.
- **برچسب‌ها در هر دو جا هستند، به ۲۲ زبان.** هر رشته‌ای که کاربر می‌بیند برای اپلیکیشن (`res/values*/strings.xml`) و WebUI (`webroot/lang/`) تعریف می‌شود. اگر برچسبی اضافه یا تغییر دادید، همهٔ زبان‌ها را به‌روز کنید.

## ترجمه‌ها

ترجمه‌ها آسان‌ترین و ارزشمندترین مشارکت‌اند. فایل readme برای هر زبان (`README.<lang>.md`)، رشته‌های اپلیکیشن و WebUI برای هر زبان، و این مستندات زیر `docs/<lang>/` ترجمه می‌شوند. اصطلاحات را درون یک زبان یکدست نگه دارید، لحن موجود را رعایت کنید، و هرگز یک اصطلاح فنی را که از آن مطمئن نیستید ماشینی ترجمه نکنید.

## گزارش یک اشکال

یک issue با مدل دستگاه، نسخهٔ اندروید، و، اگر دربارهٔ یک خوانش است، یک **خروجی** باز کنید (خروجی هیچ دادهٔ شخصی ندارد). بخش تشخیصِ خروجی دقیقاً برای همین ساخته شده است.

## کد

- در حالت release بسازید، هرگز debug. روی یک دستگاه واقعیِ روت‌شده آزمایش کنید.
- توضیحات را از کد بیرون نگه دارید، نام‌ها نیت را توضیح می‌دهند. تنها سرآیند، بنر مجوز در بالای هر فایل منبع است.
- سبک موجود را رعایت کنید و تغییرها را متمرکز نگه دارید.

## مجوز

با مشارکت می‌پذیرید که مشارکت شما تحت **GNU AGPL-3.0-or-later** پروژه منتشر می‌شود.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است، به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
