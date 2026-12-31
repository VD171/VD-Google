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

> **Languages:** [English](../AI-AGENTS.md) · العربية · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# وكلاء الذكاء الاصطناعي

يحوّل VD Google سجلات Google نفسها على الجهاز إلى شيء **يستطيع وكيل الذكاء الاصطناعي قراءته في خطوة واحدة**. فبدلاً من فتح عدة تطبيقات وقواعد بيانات من Google وتخمين معناها، يقرأ الوكيل **تصديرًا** واحدًا منظمًا ويعرف بالضبط ما يبلّغ عنه الجهاز بخصوص RCS وGoogle Wallet / Google Pay.

توسّع هذه الصفحة الفكرة المطروحة في ملف README.

## التصدير

ينتج كل من التطبيق وWebUI التصدير نفسه بصيغة JSON:

- **التطبيق**: إجراء **تصدير** يشارك التقرير أو يحفظه.
- **WebUI**: إجراء **تصدير** يكتبه إلى `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

لكليهما المخطط نفسه، لأن التطبيق وWebUI يُبقيان متطابقين. لا يُرسَل أي شيء إلى أي مكان: يُكتَب التصدير على الجهاز ويبقى فيه.

## ما الذي يحتويه

التصدير كائن JSON واحد يضم هذه المفاتيح العليا:

- ‏`app` و`surface` و`schemaVersion` و`version` و`exportedAt` و`timezone`: ما الذي أنتج التقرير، ومن أي واجهة (التطبيق أو WebUI)، وإصدار المخطط، ومتى، بالمنطقة الزمنية المعنونة للجهاز.
- `rcsConnected` و`walletAttested` و`paymentAllowlisted`: الأحكام الرئيسية كقيمة true أو false صريحة، أو null عندما لا يقدّم الجهاز إجابة، كي يقرأ الوكيل الإجابة دون استنتاجها من التفاصيل أدناه.
- `device`: الشركة المصنّعة والطراز وإصدار Android ومستوى SDK.
- `rcs`: التوفر والحالة وإصدار الإعداد وجهات الاتصال المتوافقة وتصريح المشغّل والحضور (UCE) والطوابع الزمنية ذات الصلة.
- `wallet`: أيُّ تطبيق دفع مثبَّت (Google Wallet و Google Pay)، وتوثيق الدفع، وملخّص قائمة السماح للدفع (كم عدد التطبيقات التي طلبت من Google حكم دفع على هذا الجهاز وسُمِح لها)، وعتاد NFC، وحالة الدفع باللمس، وقبول قفل الشاشة، وما إذا سبق أن أُضيفت بطاقة. ويعرض أيضًا السبب الذي حفظه Google Pay إذا كان قد حظر الجهاز.
- `diagnostics`: قسم فحص ذاتي، أُعدّ لتقارير الأخطاء.

لا يحمل التصدير **أي بيانات شخصية**: لا رقم هاتف ولا بيانات اعتماد ولا محتوى رسائل ولا اسم جهة اتصال. كل قيمة هي القراءة الصادقة: يبقى النفي الحقيقي `false`، والقيمة الغائبة تكون `null`. أما `available` و`state` و`featureEnabled` فهي أعلام يخزّنها Google مؤقتًا وقد تتأخر، لذا ثِق بـ `rcsConnected`.

## للقراءة فقط، مع إجراء واحد مسجّل

يقرأ VD Google. الاستثناء الوحيد هو إجراء تطهير (مسح نتيجة الإثبات المخزّنة مؤقتًا في Google Wallet / Google Pay لفرض إعادة فحص). كل إجراء يغيّر الحالة يطلب تأكيدًا على الجهاز ويُكتَب في سجل إجراءات محلي بصيغة JSON. والوكيل الذي يشغّل WebUI يرى التأكيد نفسه والسجل نفسه، فلا يوجد أي مسار خفي أو غير مسجّل.

## ملف، لا خدمة شبكية

لا يكشف VD Google أي واجهة برمجة شبكية ولا أي مقبس لبياناتك: فهو لا يعلن أي أذونات على الإطلاق، وتصل WebUI إلى الشبكة فقط لتحديثاتها الموقَّعة، وكذلك لنسخة موقَّعة من أداة `curl` على جهاز يخلو منها. يستهلك الوكيل **ملف التصدير**، ولا يستدعي أي خدمة. هذا هو ضمان الخصوصية، المحفوظ حتى مع الأتمتة.

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها، راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
