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

> **Languages:** [English](../PRIVACY.md) · العربية · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# الخصوصية

الخصوصية ليست ميزة في VD Google. إنها كامل الغاية منه. تبيّن هذه الصفحة بالضبط ما يفعله
التطبيق ببياناتك وما لا يفعله، بعبارات واضحة يمكنك التحقق منها.

## الوعد

- **لا يُمنَح أي إذن للإنترنت.** لا يصرّح بيان (manifest) التطبيق بأي أذونات على الإطلاق:
  لا إنترنت، ولا تخزين، ولا جهات اتصال، لا شيء. فلا شيء يُسمَح به.
- **لا يُخزَّن ولا يُرسَل ولا يُنقَل شيء مما تقرؤه** خارج جهازك. يستطيع موديول WebUI جلب تحديثاته الموقَّعة، وكذلك نسخة موقَّعة من أداة التنزيل `curl` على جهاز يخلو منها، لكنه لا يرسل أي شيء عنك.
- تحدث كل قراءة **محليًا، عبر الـ root**، وتبقى على الجهاز.

## لماذا يحتاج إلى root بدلًا من الأذونات

توجد حالة RCS وWallet والإثباتات التي يشرحها VD Google في مناطق محمية وخاصة بالنظام في
Android لا تستطيع التطبيقات العادية رؤيتها. يقرأها VD Google بالـ root بدلًا من أن يطلب
منك أذونات واسعة. فالـ root هو المدخل الضيّق القابل للتدقيق، وكومة من أذونات التشغيل ستكون
المدخل الواسع المتسرّب. ويختار التطبيق المدخل الضيّق.

## التصدير مطهَّر

حين تصدّر تقريرًا، يطهّره VD Google قبل الكتابة:

- **لا يُضمَّن أبدًا:** رقم هاتفك، أو أي بيانات اعتماد أو كوكي أو رمز (token)، أو محتوى
  الرسائل، أو أسماء جهات الاتصال، أو كتل القدرات الخام.
- **يُحذَف أو يُحجَب:** تُترَك المفاتيح والقيم التي تبدو كأسرار خارج التقرير، وتُستبدَل سلاسل الأرقام الطويلة بعنصر نائب.
- **التشخيص** لا يحمل سوى البنية (أسماء المخططات، والأعداد، والأحجام، والإصدارات، وأعلام ميزات RCS). وتُطوى
  بعيدًا أي بصمة مرتبطة بهوية معيّنة تصادف ظهورها داخل اسم.

التقرير لك. يكتبه التطبيق حيث تختار، وتكتبه WebUI في مجلد التنزيلات لديك، ولا يُشارَك إلا إذا شاركته أنت، ولا يحتوي على أي شيء يعرّف بك.

## الإجراءات صريحة ومسجَّلة

يستطيع VD Google مسح نتيجة إثبات Google Wallet / Google Pay المخزّنة مؤقتًا كي تبدأ عملية إعادة فحص
مستقبلية من جديد، وهذا يعيد تشغيل خدمات Google Play لفترة وجيزة. وأي إجراء يغيّر الحالة:

1. يطلب منك التأكيد أولًا، و
2. يُكتَب في سجل JSON محلي على الجهاز.

ولا يصل أي إجراء من هذا القبيل إلى الشبكة أبدًا، ولا يغادر شيء مما يفعله هاتفك.

## تحقّق بنفسك

لست مضطرًا لأخذ أي من هذا على محمل الثقة:

- الكود المصدري عام: <https://github.com/VD171/VD-Google>.
- البيان (manifest) موجود في الكود المصدري، فتأكّد من أنه لا يصرّح بأي أذونات.
- Content-Security-Policy الخاصة بـ WebUI موجودة في الكود المصدري، فتأكّد من أنها تسمح بأصل موجز التحديث وحده وتحجب كل الأصول الأخرى.
- الثنائيات المرفقة موثّقة بمجاميعها الاختبارية في [الثنائيات المرفقة](BINARIES.md).

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها، راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
