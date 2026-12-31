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

# VD Google

<p align="center">
  <img src="images/logo-wordmark.png" alt="VD Google" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/VD-Google?label=release&color=0969da" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/VD-Google/releases"><img src="https://img.shields.io/github/downloads/VD171/VD-Google/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/VD-Google/stargazers"><img src="https://img.shields.io/github/stars/VD171/VD-Google?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>خدمات Google الخاصة بك، تُقرأ على جهازك. لا شيء مما تراه يغادره أبدًا.</b><br>
  يعرض لك VD Google ما يسجّله Google نفسه على هاتفك بشأن ثلاثة أمور، ويشرح معنى كل عنصر، دون إرسال أي شيء إلى أي مكان.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-USER-GUIDE">دليل المستخدم</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-ARCHITECTURE">البنية</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-PRIVACY">الخصوصية</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-BINARIES">الملفات الثنائية المضمَّنة</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/ar-FILE-STRUCTURE">بنية الملفات</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · العربية · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/ar/about.png" height="420"/>
  <img src="docs/screenshots/ar/droidguard.png" height="420"/>
  <img src="docs/screenshots/ar/rcs.png" height="420"/>
  <img src="docs/screenshots/ar/wallet.png" height="420"/>
  <img src="docs/screenshots/ar/attestations.png" height="420"/>
</p>

---

## التطبيق أو WebUI

يأتي كل إصدار بطريقتين، وكلاهما يقرأ المعلومات نفسها على جهازك:

- **‏App**: ملف `.apk`، تطبيق أندرويد عادي.
- **WebUI**: ملف `.zip`، موديول تثبّته في مدير الروت لديك (KernelSU أو APatch أو Magisk) وتفتحه من هناك.

في كلتا الحالتين، الروت مطلوب.

## ما الذي يعرضه

### RCS
ما إذا كان RCS متاحًا لخطك، ورقم RCS الخاص بك، وحالة RCS، وإصدار الإعداد، وكم من جهات اتصالك تدعم RCS، وتخويل المشغّل، والحضور (UCE)، والطوابع الزمنية ذات الصلة (التهيئة، المزامنة، آخر رسالة، انتهاء الرمز المميز، وغيرها). ويُظهر أيضًا ما إذا كان Gemini في Google Messages جاهزًا: ميزة Magic Compose (مساعدة Gemini في الكتابة)، ومحرك الذكاء الاصطناعي على الجهاز (AICore الذي يشغّل Gemini Nano)، ومحادثة Gemini التي تصل عبر RCS.

### Google Wallet و Google Pay
أيُّ تطبيق دفع مثبَّت، Google Wallet أو Google Pay (توزِّع Google المدفوعات بين الاثنين حسب البلد)، وما إذا كان جهازك مُثبَتًا ومُدرَجًا في قائمة السماح للمدفوعات، وما إذا كان يملك عتاد NFC، وحالة خدمة الدفع والدفع باللمس، وما إذا كان قفل شاشتك مقبولًا، وما إذا سبق أن أُضيفت بطاقة. ويعرض أيضًا السبب الذي حفظه Google Pay إذا كان قد حظر الجهاز.

### DroidGuard
ما إذا كان Google Play يعترف بهذا الجهاز كجهاز معتمد. هذه هي شهادة Play Protect الظاهرة في متجر Play. الإثباتات التي خزّنها هذا الجهاز مؤقتًا لـ Play Integrity و DroidGuard. الوقت المعروض هو موعد انتهاء صلاحية كل منها.

### الإثباتات (Play Integrity)
التطبيقات التي طلبت مؤخرًا من Google Play Integrity أن يضمن جهازك، كل منها مع أيقونته واسمه والوقت الكامل لآخر طلب وعدد الطلبات التي أجراها في النافذة الحالية.

يرافق كل عنصر شرح قصير بلغة بسيطة لما يعنيه فعلًا.

## الخصوصية: بلا قياس عن بُعد

لا يعلن تطبيق VD Google عن **أي أذونات على الإطلاق**، ولا حتى الوصول إلى الإنترنت، ولا شيء مما يقرأه يغادر جهازك أبدًا: لا قياس عن بُعد ولا تحليلات. يمكنك التأكد من ذلك في ملف البيان وفي الكود المصدري. أما موديول WebUI فيمكنه أن يجلب عبر الشبكة تحديثاته الموقّعة، وكذلك نسخة موقّعة من أداة التنزيل `curl` على جهاز يخلو منها. وطلبات هذه الملفات هي الشيء الوحيد الذي يرسله على الإطلاق.

## المتطلبات

- ‏Android 8.0 (API 26) أو أحدث.
- يعمل على أجهزة arm وarm64 وx86 وx86_64: الهواتف والأجهزة اللوحية والمحاكيات وChromeOS.
- **الجذر مطلوب.** توجد المعلومات أعلاه في مناطق محمية من Android لا يصل إليها سوى النظام. يقرأها VD Google بوصول المستخدم الخارق ولا يفعل بها أي شيء آخر. بدون جذر، يعرض التطبيق فقط شاشة تشرح سبب الحاجة إلى الجذر.

## الطوابع الزمنية

تُعرض جميع الأوقات حسب المنطقة الزمنية الحالية لجهازك، والمنطقة الزمنية مُبيّنة دائمًا.

## وكلاء الذكاء الاصطناعي

يكتب VD Google **تصديرًا** واحدًا بصيغة JSON: لقطة منظمة وقابلة للقراءة آليًا لما يسجّله Google على جهازك بخصوص RCS وGoogle Wallet / Google Pay، دون أي بيانات شخصية فيها. يقرأ الوكيل الذي يدقّق جهازًا هذا الملف الواحد بدلاً من تتبع عدة تطبيقات وقواعد بيانات من Google يدويًا. ينتج التطبيق وWebUI المخطط نفسه تمامًا، ولا يستخدم توليد التصدير الشبكة أبدًا. راجع [docs/ar/AI-AGENTS.md](docs/ar/AI-AGENTS.md).

## البناء

دائمًا release ولا تستخدم debug أبدًا. يُبنى تطبيق Android من `VDGoogle/` بالأمر `./gradlew assembleRelease`، ويُحزَم موديول WebUI باستخدام `webui/package.sh`. الملف الثنائي الأصلي `sqlite3` مُجمَّع من amalgamation الخاصة بـ SQLite ذات الملكية العامة بواسطة Android NDK ويُسجَّل مع بصمته SHA-256. راجع [المساهمة](docs/ar/CONTRIBUTING.md) و[الملفات الثنائية المضمَّنة](https://github.com/VD171/VD-Google/wiki/ar-BINARIES) و[الويكي](https://github.com/VD171/VD-Google/wiki/ar-Home).

## التحديثات التزايدية (VDLU)

يتضمّن VD Google محرّك **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (مضمّن في `webui/vdlu/`): يحدّث موديول الـ WebUI نفسه بجلب الملفات التي تغيّرت فقط (كتل معنونة بالمحتوى مع `manifest.json` موقّع)، بدل إعادة تنزيل الـ `.zip` كاملًا. الوضع **hardened** يجعل توقيع ed25519 إلزاميًا ويمنع التخفيض، ويبقى الـ `.zip` الكامل صالحًا كبديل احتياطي. تطبيق الـ `.apk` غير متأثّر ويحتفظ بقراءاته على الجهاز بلا أي إذن.

- **حيّ، دون إعادة فلاش**: يُطبَّق التحديث في مكانه عند فتح WebUI أو من تبويب التحديثات، ويتحقّق `service.sh` أيضًا في الخلفية عند الإقلاع. وإذا تعذّر الوصول إلى أي خلاصة فلا يفعل شيئًا.
- **الحالة** توجد في `/data/adb/vdgoogle/vdlu/`، خارج الموديول، فتنجو من إعادة الفلاش.
- **WebUI**: تبويب **التحديثات** مع إشعار تقدّم وإلغاء، والتحديث التلقائي مفعّل افتراضيًا ويمكن إيقافه من هناك.

## التوثيق

- **‏[Wiki](https://github.com/VD171/VD-Google/wiki/ar-Home)**: كل الوثائق، قابلة للتصفّح عبر الإنترنت.
- **[دليل المستخدم](https://github.com/VD171/VD-Google/wiki/ar-USER-GUIDE)**: ما تعرضه كل شاشة وما يعنيه كل نتيجة.
- **[البنية](https://github.com/VD171/VD-Google/wiki/ar-ARCHITECTURE)** و**[بنية الملفات](https://github.com/VD171/VD-Google/wiki/ar-FILE-STRUCTURE)**: كيف يعمل وأين يوجد كل شيء.
- **[الخصوصية](https://github.com/VD171/VD-Google/wiki/ar-PRIVACY)**: كل قراءة تمر عبر الجذر، بلا قياس عن بُعد، ولا شيء مما تراه يغادر الجهاز أبدًا.
- **[الملفات الثنائية المضمَّنة](https://github.com/VD171/VD-Google/wiki/ar-BINARIES)**: المصدر وSHA-256 لكل ملف ثنائي مضمَّن، لتدقيق كامل.
- **[المساهمة](https://github.com/VD171/VD-Google/wiki/ar-CONTRIBUTING)** و**[الأمان](https://github.com/VD171/VD-Google/wiki/ar-SECURITY)**.
- **[Changelog](CHANGELOG.md)** و**[مدونة قواعد السلوك](https://github.com/VD171/VD-Google/wiki/ar-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## انظر أيضًا

- **‏[COPG-VD](https://github.com/VD171/COPG-VD)**: انتحال شامل لبصمة الجهاز، للجهاز بأكمله مع نطاق لكل تطبيق و WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: نسخ احتياطي واستعادة كاملان للتطبيقات والبيانات بصلاحية root، يُدار بالكامل من WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: خادم SSH مستقل يعمل بصلاحية root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: مثبّت تثبيت جانبي سلس بصلاحية root لملفات APK المفردة والمجمّعة والمقسّمة، مع مفتاح لمدقّق Play Protect وانتحال مصدر التثبيت.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: مُنقّح لطرق الجهاز يقرأ كل عنصر من خلال كل طريقة قادرة على قراءته ويقارن بينها جنبًا إلى جنب.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: محرّك تحديث ذاتي تزايدي بلا فلاش، مدمج في وحدات KernelSU و APatch و Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: موطن وفهرس نظام VD171 البيئي لأندرويد.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: مجموعة بيانات من بصمات `build.prop` لأجهزة Pixel (مشتق من [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: استخدم Telegram كمخزن كائنات من خلال أداة Go CLI صغيرة.

## جهات الاتصال

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/VD-Google.4803837/
- **GitHub:** @VD171 https://github.com/VD171

## الترخيص

**‏GNU AGPL-3.0-or-later**: راجع [LICENSE](LICENSE). حقوق متروكة تشمل بند الشبكة: من يشغّل نسخة معدّلة (حتى كخدمة) يجب أن يوفّر شفرتها المصدرية. اختيرت عمدًا لإبقاء الاشتقاقات مفتوحة.

## العلامات التجارية

‏VD Google مشروع مستقل غير رسمي. وهو غير تابع لـ Google LLC ولا معتمد منها ولا مموّل منها. إنّ "Google" و"Google Wallet" و"Google Pay" و"Google Play" و"Play Integrity" و"Android" والأسماء والشعارات ذات الصلة هي علامات تجارية لشركة Google LLC. لا يقرأ VD Google سوى ما هو موجود بالفعل على جهازك ولا يرسل أي شيء إلى أي مكان.

## الوسوم

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **انضم إلى القناة للتحديثات:** @Priv8_VD https://t.me/Priv8_VD
