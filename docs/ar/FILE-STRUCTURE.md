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

> **Languages:** [English](../FILE-STRUCTURE.md) · العربية · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# بنية الملفات

كيف يُنظَّم مستودع VD Google، كي تجد طريقك في الكود المصدري.

```
VD-Google/
├── README.md, README.<lang>.md       # ملف readme، بـ 22 لغة
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # ملاحظات إصدار موجَّهة للمستخدم
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # الحوكمة (الإنجليزية هي المرجع)
├── images/                           # الشعار والصور الترويجية
├── docs/                             # هذا التوثيق (مصدر الـ wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # لقطات شاشة التطبيق، لكل لغة
│   └── <lang>/                       # نفس المستندات بكل لغة
├── tools/                            # gen-update-json.sh، الذي يكتب update.json
├── .github/                          # CI وسير عمل الإصدار وwiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh، build_bin.sh، فحوصات provenance
└── VDGoogle/                         # مشروع Gradle
    ├── app/                          # تطبيق Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # القُرّاء ونماذج بياناتهم
    │       │   ├── ui/               # شاشات Compose ونموذج العرض
    │       │   ├── root/             # جسر libsu RootService
    │       │   └── util/             # التصدير، التنسيق، سجل الإجراءات
    │       ├── cpp/                  # ksusu.c، مساعد تنفيذ الجذر root-exec (مبني إلى .so)
    │       ├── aidl/                 # واجهة RootService IPC
    │       ├── res/                  # الأيقونات والسمات ونصوص الـ 22 لغة
    │       └── assets/bin/           # sqlite3 المُرفَق (راجع BINARIES.md)
    ├── dex/                          # مصدر ملف dex المساعد الخاص بـ WebUI
    └── webui/                        # موديول WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # sqlite3 المُرفَق، لكل ABI
        ├── etc/                      # vdgoogle_helper.dex، المساعد على الجهاز (مبني من dex/)
        ├── vdlu/                     # النظام الفرعي للتحديث الذاتي الموقَّع
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # المفتاح العام للمشروع
        │   └── verify/<abi>/         # مُحقِّق ed25519-mini (راجع BINARIES.md)
        └── webroot/                  # واجهة WebUI بتقنية HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # نصوص الـ 22 لغة الخاصة بـ WebUI
```

## أين يوجد كل شيء

- **القارئات**: ما يقرأه VD Google وكيف يقرأه، توجد فقط في
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (التطبيق) و
  `VDGoogle/webui/webroot/scripts.js` (WebUI). والاثنان يعكسان أحدهما الآخر تمامًا.
- **السلاسل النصية** تحمل كل عنوان بـ 22 لغة، في مجموعتين متطابقتين: التطبيق في
  `res/values*/strings.xml`، وWebUI في `webroot/lang/`. والعنوان الذي يتغيّر في إحداهما يتغيّر في الأخرى.
- **التوثيق** يوجد في `docs/`. وهو مصدر الحقيقة لويكي المشروع، وتُولَّد الويكي منه (راجع
  `.github/scripts/gen_wiki.sh`).
- **الأداة المرفقة** (`sqlite3`) توجد في `assets/bin/` للتطبيق و`bin/` للموديول، وهي
  موثّقة في [الثنائيات المرفقة](BINARIES.md).

## مُخرَج البناء

تنتج عمليات بناء release ملف الـ APK وأرشيف ZIP الخاص بـ WebUI. ولا تُلتزَم (commit)
مخرجات البناء. راجع الـ readme لمعرفة كيفية البناء.

## الحالة في وقت التشغيل

على الجهاز، يحتفظ موديول WebUI بحالته تحت `/data/adb/vdgoogle/`:

- ‏`.job-*`: الملفات المؤقتة قصيرة العمر الخاصة بقراءة واحدة في الخلفية: مُخرَجها ونسخ قاعدة البيانات المأخوذة جانبًا كي لا يمسّ أي استعلام الملف الحيّ أبدًا. وتحذف كل قراءة ما يخصّها، وأي بقايا من تشغيل انقطع تمسحها قراءة لاحقة. ولا يُحتفَظ هنا بأي شيء.
- `actions.jsonl`: السجل المحلي للإجراءات (مسح ذاكرة Google Wallet / Google Pay المؤقتة وكل تصدير)، كلٌّ في سطر JSON واحد، محدودًا بآخر 200 مُدخَل. وهو لا يغادر الجهاز أبدًا.
- `vdlu/`: إعدادات التحديث الذاتي وحالته، إضافةً إلى أداة التنزيل إذا لزم جلبها. وهي موجودة خارج الموديول، فلا تعيدها إعادةُ تثبيته إلى وضعها الأول.

أما التطبيق فيحتفظ بنسخ scratch القصيرة العمر نفسها في ذاكرته المؤقتة الخاصة بدلًا من ذلك،
ويكتب سجل إجراءاته داخل دليل ملفاته الخاص.

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها، راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
