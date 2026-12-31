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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · فارسی · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# ساختار فایل‌ها

چیدمان مخزن VD Google چگونه است، تا بتوانید در کد منبع راه خود را بیابید.

```
VD-Google/
├── README.md, README.<lang>.md       # فایل readme، به 22 زبان
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # یادداشت‌های انتشار برای کاربر
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # حاکمیت (نسخه انگلیسی مرجع)
├── images/                           # لوگو و تصاویر تبلیغاتی
├── docs/                             # این مستندات (منبع ویکی)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # تصاویر صفحهٔ برنامه، به تفکیک زبان
│   └── <lang>/                       # همان مستندات در هر زبان
├── tools/                            # gen-update-json.sh، که update.json را می‌نویسد
├── .github/                          # گردش‌کارهای CI، انتشار و wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh، build_bin.sh، بررسی‌های provenance
└── VDGoogle/                         # پروژه Gradle
    ├── app/                          # اپ Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # خواننده‌ها و مدل‌های داده آن‌ها
    │       │   ├── ui/               # صفحه‌های Compose و ویومدل
    │       │   ├── root/             # پل libsu RootService
    │       │   └── util/             # خروجی‌گرفتن، قالب‌بندی، گزارش کنش‌ها
    │       ├── cpp/                  # ksusu.c، یاور root-exec اجرای ریشه (ساخته‌شده به .so)
    │       ├── aidl/                 # رابط RootService IPC
    │       ├── res/                  # آیکون‌ها، پوسته‌ها و رشته‌های 22 زبان
    │       └── assets/bin/           # sqlite3 همراه‌شده (نگاه کنید به BINARIES.md)
    ├── dex/                          # کد منبع dex یاور WebUI
    └── webui/                        # ماژول WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # sqlite3 همراه‌شده، به ازای هر ABI
        ├── etc/                      # vdgoogle_helper.dex، یاور روی دستگاه (ساخته‌شده از dex/)
        ├── vdlu/                     # زیرسیستم خودبه‌روزرسانی امضاشده
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # کلید عمومی پروژه
        │   └── verify/<abi>/         # تأییدگر ed25519-mini (نگاه کنید به BINARIES.md)
        └── webroot/                  # رابط WebUI با HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # رشته‌های 22 زبان برای WebUI
```

## هر چیز کجا قرار دارد

- **خواننده‌ها**: آنچه VD Google می‌خواند و شیوهٔ خواندن آن، تنها در `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (اپلیکیشن) و `VDGoogle/webui/webroot/scripts.js` (WebUI) قرار دارند. این دو دقیقاً آینهٔ یکدیگرند.
- **رشته‌ها** هر برچسب را در ۲۲ زبان نگه می‌دارند، در دو مجموعهٔ آینهٔ هم: اپلیکیشن در `res/values*/strings.xml`، و WebUI در `webroot/lang/`. برچسبی که در یکی تغییر کند در دیگری هم تغییر می‌کند.
- **مستندات** در `docs/` قرار دارند. این‌ها منبع حقیقتِ ویکی پروژه‌اند، و ویکی از روی آن‌ها تولید می‌شود (به `.github/scripts/gen_wiki.sh` مراجعه کنید).
- **ابزار همراه** (`sqlite3`) برای اپلیکیشن در `assets/bin/` و برای ماژول در `bin/` قرار دارد، و در [باینری‌های همراه](BINARIES.md) مستند شده است.

## خروجی ساخت

ساخت‌های release فایل APK و ZIP مربوط به WebUI را تولید می‌کنند. فرآورده‌های ساخت در مخزن ثبت نمی‌شوند. برای نحوهٔ ساخت به readme مراجعه کنید.

## وضعیت زمان اجرا

روی دستگاه، ماژول WebUI وضعیت خود را زیر `/data/adb/vdgoogle/` نگه می‌دارد:

- ‏`.job-*`: فضای کارِ زودگذرِ یک خواندنِ پس‌زمینه: خروجی آن و نسخه‌هایی از یک پایگاه داده که کنار گذاشته می‌شوند تا یک پرس‌وجو هرگز به فایل زنده دست نزند. هر خواندن مالِ خودش را حذف می‌کند، و هر باقی‌مانده از یک اجرای قطع‌شده را خواندنی بعدی پاک می‌کند. هیچ‌چیز در اینجا نگه داشته نمی‌شود.
- `actions.jsonl`: گزارش محلیِ کنش‌ها (پاک کردن حافظهٔ نهانِ Google Wallet / Google Pay و هر خروجی)، هر کدام یک خط JSON، محدود به ۲۰۰ ورودیِ آخر. هرگز از دستگاه خارج نمی‌شود.
- `vdlu/`: تنظیمات و وضعیتِ به‌روزرسانیِ خودِ ماژول، به‌همراه ابزار دانلود اگر دریافت آن لازم شده باشد. این‌ها بیرون از ماژول قرار دارند، پس نصب دوبارهٔ آن بازنشانی‌شان نمی‌کند.

اپلیکیشن همان نسخه‌های زودگذرِ scratch را در عوض در حافظهٔ نهانِ خصوصیِ خودش نگه می‌دارد، و گزارش کنش خود را درون پوشهٔ فایل‌های خصوصیِ خودش می‌نویسد.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است، به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
