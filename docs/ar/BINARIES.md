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

> **Languages:** [English](../BINARIES.md) · العربية · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# الثنائيات المرفقة: الأصل والتدقيق

يَعِد VD Google بأنه لا يُشحن بداخله شيء غامض. فهو يعمل بصلاحيات الـ root ويقرأ أخصّ
حالاتك خصوصية، لذا يجب أن تكون قادرًا على رؤية ما يحمله بالضبط. تسرد هذه الصفحة كل أداة
أصلية يُرفِقها التطبيق والموديول، ومن أين تأتي كل واحدة، وكيف تتحقق منها.

## المبدأ

يُرفِق VD Google أداتين أصليتين، كلتاهما مُجمَّعة من المصدر. يحمل كلٌّ من التطبيق وموديول WebUI
أمر `sqlite3`، وهو مطلوب لأن SQLite الخاصة بإطار عمل Android تفشل في فتح قواعد بيانات التطبيقات
الأخرى على بعض أنظمة ROM من الشركات المصنّعة، ما يجعل VD Google لا يقرأ شيئًا على تلك الأجهزة
(راجع [البنية المعمارية](ARCHITECTURE.md) لمعرفة السبب). ويحمل موديول WebUI إضافةً إلى ذلك
`ed25519-mini`، وهو مُتحقِّق توقيع صغير يشغّله نظام التحديث الذاتي للتأكد من أن كل تحديث يجلبه
موقَّع بمفتاح المشروع قبل تطبيقه.

- **مُجمَّعة من المصدر، لا من جهاز قط.** تُبنى الأداتان كلتاهما من مصدرهما الرسمي ذي الملكية
  العامة بواسطة Android NDK، لا منسوخة أبدًا من هاتف ولا مشحونة كحزمة مُسبقة البناء. و`sqlite3`
  مرتبطة فقط بمكتبة C الخاصة بـ Android نفسه، فلا تحمل أي مكتبات مُرفقة خاصة بها.
- **البايتات نفسها في كل مكان.** تُشحن `sqlite3` المتطابقة في التطبيق (تحت `assets/bin/`) وفي
  موديول WebUI (تحت `bin/`)، فيقرأ كلاهما بمحرك واحد ويتفقان.
- **المجموع الاختباري هو الهوية.** أيًّا كان المسار الذي تقبع فيه نسخة، فهي الأداة الحقيقية
  فقط إذا طابق SHA-256 الخاص بها القيمة المسجَّلة.
- **أثر تدقيق مسجَّل.** يحمل كل دليل ABI ملف `PROVENANCE.json` يسجّل المصدر (الإصدار، والرابط،
  وSHA-256)، وأعلام التجميع، وسلسلة الأدوات، وSHA-256 للثنائية المشحونة. لا يُرفَق شيء دون مُدخَل
  يمكنك التحقق منه.

## الأصل

يبني `.github/scripts/build_bin.sh` الأداة `sqlite3` في ثلاث خطوات:

1. ينزّل **amalgamation الخاصة بـ SQLite** الرسمية من `sqlite.org`، وهي `sqlite3.c` واحدة ذات
   ملكية عامة، مثبّتة ومُتحقَّق منها مقابل SHA-256 مسجَّل.
2. يجمّعها لكل ABI بواسطة Android NDK (`clang`، API 26) إلى قشرة سطر الأوامر `sqlite3`، مع ترك ميزات
   القشرة التفاعلية (`readline`، و`ncurses`) جانبًا، لأن VD Google لا يشغّلها إلا بشكل غير
   تفاعلي.
3. يجرّد كل ثنائية من الرموز (strip) ويكتب ملف `PROVENANCE.json` الخاص بها.

ولأنها مبنية مقابل مكتبة C الخاصة بـ Android (`bionic`) ولا شيء غيرها، فإن الثنائية مكتفية
ذاتيًا: لا يوجد إغلاق مكتبات مشتركة لشحنه ولا `LD_LIBRARY_PATH` لضبطه. والميزات الوحيدة
المُجمَّعة فيها هي محرك الاستعلام القياسي، إضافةً إلى FTS5 وR*Tree والدوال الرياضية وجدول `dbstat`. وتحميل
الامتدادات الخارجية مُعطَّل.

## الملفات

قشرة سطر الأوامر لـ **SQLite** من المصدر الأصلي، مبنية من **amalgamation الخاصة بـ SQLite
3.55.0**. ثنائية واحدة مكتفية ذاتيًا لكل ABI، دون أي مكتبات مُرفقة. كل ثنائية، مع SHA-256
وحجمها:

`arm64-v8a`:

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a`:

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86`:

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64`:

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

تُسجَّل المجاميع الاختبارية نفسها في كل `bin/<abi>/PROVENANCE.json`، الذي يُشحَن بجوار
الثنائية.

## مُتحقِّق التحديث

يشحن موديول WebUI أيضًا `ed25519-mini`، ثنائية صغيرة واحدة لكل ABI، تحت
`webui/vdlu/verify/<abi>/`. وهو المُتحقِّق الذي يشغّله نظام التحديث الذاتي للتحقق من توقيع
Ed25519 على كل تحديث قبل تطبيقه. ولا يُثبَّت أي شيء لم يوقّعه مفتاح المشروع. وكما هي الحال مع
`sqlite3`، فإنه يُبنى من المصدر (TweetNaCl 20140427، ملكية عامة) بواسطة Android NDK،
ويحمل كل دليل ABI ملف `PROVENANCE.json` الخاص به (رابط المصدر، والإصدار،
وأعلام البناء، وسلسلة الأدوات، وSHA-256). ويوجد كوده المصدري وسكربت بنائه في مستودع [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

كل مُتحقِّق مشحون، مع SHA-256 وحجمه:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## تحقّق بنفسك

من نسخة مسحوبة من الكود المصدري، تأكّد من كل ملف مشحون:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

يجب أن يطابق كل hash القائمة أعلاه، ويجب أن تتطابق نسخ `sqlite3` في التطبيق وWebUI فيما
بينها. ولتدقيق أداة من البداية إلى النهاية، أعد جلب المصدر المثبّت المدرج في `PROVENANCE.json`
الخاص بها، وتحقّق من SHA-256 الخاص به، وأعد تجميعها بالأعلام وسلسلة الأدوات المسجَّلة، وقارن
النتيجة بالثنائية المشحونة. بناء `sqlite3` قابل لإعادة الإنتاج: الكود المصدري نفسه والأعلام نفسها ومراجعة NDK نفسها تعطي البايتات نفسها، أيًا كان الدليل الذي يُبنى فيه.

## السلامة أثناء الفلاش

يتحقّق موديول WebUI من نفسه أثناء تثبيته. يُشحن كل ملف مضمَّن إلى جانب رفيق `.sha256`،
ويتحقّق `customize.sh` من كل واحد منها قبل أن يمسّ النظام. فإن تلِف ملف أو اقتُطع ملف `.zip`
أثناء النقل، يُجهَض الفلاش برسالة واضحة بدلاً من تثبيت حمولة تالفة. وإذا كان
`sha256sum` على الجهاز لا يفهم `-c`، يُتخطّى هذا الفحص مع إشعار، ويظل `sqlite3` المرفق يُفحَص مقابل قيمة SHA-256 المسجّلة له.

## فيمَ تُستخدم

تُشغَّل `sqlite3` بصلاحيات الـ root، على نسخة من قاعدة بيانات مأخوذة جانبًا، لغرض
**القراءة** محضًا. ولا تُستخدم أبدًا للكتابة في أي من قواعد بيانات Google. ومهمتها الوحيدة
هي أن تجعل VD Google يقرأ القيم نفسها على كل جهاز. والثنائية الوحيدة الأخرى المرفقة هي
مُتحقِّق `ed25519-mini` الموصوف أعلاه. ويحمل موديول WebUI أيضًا `etc/vdgoogle_helper.dex`، وهو مساعد صغير يُجمَّع من `VDGoogle/dex/` في هذا المستودع عند بناء الإصدار، ويُستخدم فقط لعرض أسماء التطبيقات وأيقوناتها في قائمة الإثباتات. ويحمل التطبيق أيضًا مكتبتين صغيرتين تُضافان عند بناء ملف APK: `libksusu.so` المُجمَّعة من `ksusu.c` في هذا المستودع، و`libandroidx.graphics.path.so` وهي جزء من AndroidX من Google.

على جهاز يخلو من `curl`، ينزّل موديول WebUI نسخة منه من مصدر التحديث نفسه في أول مرة يبحث فيها عن تحديثات. ويُتحقَّق من بيانها الموقَّع ومن قيمة SHA-256 الخاصة بها قبل استخدامها، وتُحفَظ في `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها، راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
