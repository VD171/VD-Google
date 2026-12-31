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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · हिन्दी · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# AI एजेंट

VD Google, Google के अपने ही डिवाइस-स्तरीय रिकॉर्ड को ऐसी चीज़ में बदल देता है जिसे **एक AI एजेंट एक ही चरण में पढ़ सकता है**। कई Google ऐप और डेटाबेस खोलकर उनके अर्थ का अनुमान लगाने के बजाय, एजेंट एक अकेला संरचित **निर्यात** पढ़ता है और ठीक-ठीक जान लेता है कि डिवाइस RCS और Google Wallet / Google Pay के बारे में क्या रिपोर्ट करता है।

यह पृष्ठ README में प्रस्तुत विचार को विस्तार देता है।

## निर्यात

ऐप और WebUI दोनों एक ही JSON निर्यात बनाते हैं:

- **ऐप**: **निर्यात** क्रिया रिपोर्ट को साझा करती है या सहेजती है।
- **WebUI**: **निर्यात** क्रिया इसे `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json` में लिखती है।

दोनों का स्कीमा एक ही है, क्योंकि ऐप और WebUI को समान रखा जाता है। कहीं कुछ नहीं भेजा जाता: निर्यात डिवाइस पर लिखा जाता है और वहीं रहता है।

## इसमें क्या है

निर्यात एक अकेला JSON ऑब्जेक्ट है जिसमें ये शीर्ष-स्तरीय कुंजियाँ हैं:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: रिपोर्ट किसने बनाई, किस इंटरफ़ेस से (ऐप या WebUI), स्कीमा संस्करण और कब, डिवाइस के लेबल किए गए समय-क्षेत्र में।
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: मुख्य निर्णय एक सीधे true या false के रूप में, या null जब डिवाइस कोई उत्तर नहीं देता, ताकि एजेंट नीचे के विवरण से निकाले बिना उत्तर पढ़ ले।
- `device`: निर्माता, मॉडल, Android संस्करण और SDK स्तर।
- `rcs`: उपलब्धता, स्थिति, कॉन्फ़िगरेशन संस्करण, समर्थित संपर्क, कैरियर अनुमति, उपस्थिति (UCE) और संबंधित समय-चिह्न।
- `wallet`: कौन सा भुगतान ऐप इंस्टॉल है (Google Wallet और Google Pay), भुगतान सत्यापन, भुगतान अनुमति-सूची का सारांश (कितने ऐप जिन्होंने Google से इस डिवाइस पर भुगतान निर्णय माँगा, उन्हें अनुमति मिली), NFC हार्डवेयर, टैप-टू-पे की स्थिति, स्क्रीन लॉक की स्वीकृति और क्या कभी कोई कार्ड जोड़ा गया था। अगर Google Pay ने डिवाइस को ब्लॉक किया है, तो उसका सहेजा हुआ कारण भी दिखता है।
- `diagnostics`: एक स्व-जाँच खंड, जो बग रिपोर्ट के लिए बनाया गया है।

निर्यात में **कोई व्यक्तिगत डेटा नहीं** होता: न कोई फ़ोन नंबर, न कोई क्रेडेंशियल, न कोई संदेश सामग्री, न कोई संपर्क नाम। हर मान ईमानदार पठन है: वास्तविक "नहीं" `false` ही रहता है और अनुपस्थित मान `null` होता है। `available`, `state` और `featureEnabled` ऐसे फ़्लैग हैं जिन्हें Google कैश करता है और जो पुराने रह सकते हैं, इसलिए `rcsConnected` पर भरोसा करें।

## केवल-पठन, एक लॉग की गई क्रिया के साथ

VD Google पढ़ता है। एकमात्र अपवाद एक सफ़ाई क्रिया है (दोबारा जाँच कराने के लिए Google Wallet / Google Pay का कैश किया हुआ प्रमाणन परिणाम मिटाना)। स्थिति बदलने वाली हर क्रिया डिवाइस पर पुष्टि माँगती है और एक स्थानीय JSON क्रिया-लॉग में लिखी जाती है। WebUI चलाने वाला एजेंट वही पुष्टि और वही लॉग देखता है, कोई छिपा या बिना-लॉग वाला रास्ता नहीं है।

## एक फ़ाइल, नेटवर्क सेवा नहीं

VD Google आपके डेटा के लिए न कोई नेटवर्क API उजागर करता है, न कोई सॉकेट: ऐप कोई अनुमति घोषित ही नहीं करता, और WebUI केवल अपने स्वयं के हस्ताक्षरित अपडेट और, जिस डिवाइस पर `curl` नहीं है, वहाँ इस टूल की एक हस्ताक्षरित कॉपी के लिए नेटवर्क से जुड़ता है। एक एजेंट **निर्यात फ़ाइल** का उपयोग करता है, किसी सेवा को कॉल नहीं करता। यही गोपनीयता की गारंटी है, जो स्वचालन में भी बनी रहती है।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
