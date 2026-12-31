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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · हिन्दी · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# योगदान

VD Google में आपकी रुचि के लिए धन्यवाद। योगदान का स्वागत है: अनुवाद, बग रिपोर्ट, दस्तावेज़ीकरण और कोड।

## बुनियादी नियम

- **VD Google सच पढ़ता है और कभी कुछ नकली नहीं बनाता।** योगदानों को इसे वैसा ही बनाए रखना होगा। एक वास्तविक नकारात्मक नकारात्मक ही रहता है, एक पुराना कैश कैश्ड के रूप में लेबल किया जाता है, एक अनुपस्थित मान Unknown होता है। किसी रीडिंग को बेहतर दिखाने के लिए उसे नरम मत करो।
- **निजता पूर्ण है।** ऐप कोई अनुमति घोषित नहीं करता और केवल डिवाइस पर पढ़ता है। WebUI नेटवर्क तक केवल एक ही चीज़ के लिए पहुँचता है, अपने स्वयं के हस्ताक्षरित अपडेट और, जिस डिवाइस पर `curl` नहीं है, वहाँ इस टूल की एक हस्ताक्षरित कॉपी लाने के लिए। इसे वैसा ही बनाए रखें: ऐप में कभी कोई अनुमति न जोड़ें, कभी टेलीमेट्री न जोड़ें, और उपयोगकर्ता के बारे में कभी कुछ भी डिवाइस से बाहर न भेजें।
- **ऐप और WebUI एक जैसे हैं।** जो दिखाया जाता है, या एक्सपोर्ट की गई रिपोर्ट में, किसी भी बदलाव को दोनों में, वही शब्दावली के साथ उतरना होगा। उन्हें कभी अलग नहीं होना चाहिए।
- **लेबल दोनों में रहते हैं, 22 भाषाओं में।** उपयोगकर्ता को दिखने वाली हर स्ट्रिंग ऐप (`res/values*/strings.xml`) और WebUI (`webroot/lang/`) के लिए परिभाषित है। यदि आप कोई लेबल जोड़ते या बदलते हैं, तो सभी भाषाओं को अपडेट करें।

## अनुवाद

अनुवाद सबसे आसान और सबसे मूल्यवान योगदान हैं। readme का अनुवाद प्रति भाषा (`README.<lang>.md`), ऐप और WebUI स्ट्रिंग्स का प्रति भाषा, और यह दस्तावेज़ीकरण `docs/<lang>/` के अंतर्गत किया जाता है। किसी भाषा के भीतर शब्दावली को सुसंगत रखें, मौजूदा टोन से मेल खाएँ, और किसी तकनीकी शब्द का मशीन-अनुवाद कभी मत करें जिसके बारे में आप अनिश्चित हों।

## बग की रिपोर्ट करना

अपने डिवाइस मॉडल, Android संस्करण के साथ एक issue खोलें, और, यदि यह किसी रीडिंग के बारे में है, तो एक **export** (इसमें कोई व्यक्तिगत डेटा नहीं होता)। export का डायग्नोस्टिक्स अनुभाग बिल्कुल इसी के लिए बनाया गया है।

## कोड

- release बिल्ड करें, कभी debug नहीं। एक वास्तविक, rooted डिवाइस पर परीक्षण करें।
- कोड से टिप्पणियाँ बाहर रखें, नाम मंशा समझाते हैं। एकमात्र हेडर हर सोर्स फ़ाइल के शीर्ष पर लाइसेंस बैनर है।
- मौजूदा शैली से मेल खाएँ और बदलावों को केंद्रित रखें।

## लाइसेंस

योगदान देकर आप सहमत होते हैं कि आपका योगदान परियोजना के **GNU AGPL-3.0-or-later** के तहत लाइसेंस प्राप्त है।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
