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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · فارسی · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# عامل‌های هوش مصنوعی

‏VD Google سوابق خودِ Google روی دستگاه را به چیزی تبدیل می‌کند که **یک عامل هوش مصنوعی می‌تواند در یک گام بخواند**. به‌جای باز کردن چند برنامه و پایگاه‌داده Google و حدس زدن معنای آن‌ها، عامل یک **خروجی** ساختارمند واحد را می‌خواند و دقیقاً می‌داند دستگاه درباره RCS و Google Wallet / Google Pay چه گزارش می‌دهد.

این صفحه ایده‌ای را که در README معرفی شد گسترش می‌دهد.

## خروجی

هم برنامه و هم WebUI همان خروجی JSON را تولید می‌کنند:

- **برنامه**: کنش **برون‌بری** گزارش را به اشتراک می‌گذارد یا ذخیره می‌کند.
- **WebUI**: کنش **برون‌بری** آن را در `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json` می‌نویسد.

هر دو طرح‌واره یکسانی دارند، چون برنامه و WebUI یکسان نگه داشته می‌شوند. هیچ چیزی به هیچ‌جا ارسال نمی‌شود: خروجی روی دستگاه نوشته می‌شود و همان‌جا می‌ماند.

## چه چیزی در آن است

خروجی یک شیء JSON واحد با این کلیدهای سطح‌بالا است:

- ‏`app` و `surface` و `schemaVersion` و `version` و `exportedAt` و `timezone`: چه چیزی گزارش را تولید کرده، از کدام رابط (اپلیکیشن یا WebUI)، نسخه شِما و چه زمانی، در منطقه زمانی برچسب‌خورده دستگاه.
- `rcsConnected` و `walletAttested` و `paymentAllowlisted`: احکام اصلی به‌صورت true یا false ساده، یا null هنگامی که دستگاه پاسخی نمی‌دهد، تا عامل پاسخ را بدون استنتاج آن از جزئیات پایین بخواند.
- `device`: سازنده، مدل، نسخه Android و سطح SDK.
- `rcs`: در دسترس بودن، وضعیت، نسخه پیکربندی، مخاطبان سازگار، مجوز اپراتور، حضور (UCE) و مُهرهای زمانی مرتبط.
- `wallet`: اینکه کدام برنامهٔ پرداخت نصب است (Google Wallet و Google Pay)، گواهی پرداخت، خلاصهٔ فهرست مجاز پرداخت (چند برنامه‌ای که از Google درخواست حکم پرداخت روی این دستگاه کردند مجاز شدند)، سخت‌افزار NFC، وضعیت پرداخت لمسی، پذیرش قفل صفحه و اینکه آیا تا به حال کارتی افزوده شده است. همچنین اگر Google Pay دستگاه را مسدود کرده باشد، دلیلی را که ذخیره کرده نشان می‌دهد.
- `diagnostics`: بخش خودبررسی، ساخته‌شده برای گزارش اشکال.

خروجی **هیچ داده شخصی** ندارد: نه شماره تلفن، نه اعتبارنامه، نه محتوای پیام، نه نام مخاطب. هر مقدار همان خوانش صادقانه است: یک منفی واقعی `false` می‌ماند و مقداری که وجود ندارد `null` است. `available`، `state` و `featureEnabled` پرچم‌هایی هستند که گوگل نهان می‌کند و ممکن است عقب بمانند، پس به `rcsConnected` اعتماد کنید.

## فقط‌خواندنی، با یک کنش ثبت‌شده

‏VD Google می‌خواند. تنها استثنا یک کنش پاک‌سازی است (پاک کردن نتیجه گواهی نهان‌شده Google Wallet / Google Pay برای وادار کردن به ارزیابی دوباره). هر کنشی که وضعیت را تغییر می‌دهد روی دستگاه درخواست تأیید می‌کند و در یک گزارش کنش محلی به شکل JSON نوشته می‌شود. عاملی که WebUI را هدایت می‌کند همان تأیید و همان گزارش را می‌بیند، و هیچ مسیر پنهان یا ثبت‌نشده‌ای وجود ندارد.

## یک فایل، نه یک سرویس شبکه

‏VD Google هیچ API شبکه و هیچ سوکتی برای داده‌های شما عرضه نمی‌کند: اصلاً هیچ مجوزی اعلام نمی‌کند، و WebUI تنها برای به‌روزرسانی‌های امضاشدهٔ خود و، روی دستگاهی که `curl` ندارد، یک نسخهٔ امضاشده از این ابزار به شبکه دسترسی پیدا می‌کند. یک عامل **فایل خروجی** را مصرف می‌کند، نه اینکه سرویسی را فراخوانی کند. این همان تضمین حریم خصوصی است که حتی در خودکارسازی هم حفظ می‌شود.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است، به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
