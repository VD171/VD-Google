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
  <b>आपकी Google सेवाएँ, आपके डिवाइस पर पढ़ी गईं। आप जो देखते हैं वह कभी इसे नहीं छोड़ता।</b><br>
  VD Google आपको दिखाता है कि Google स्वयं आपके फ़ोन पर RCS, Wallet और Play Integrity के बारे में क्या दर्ज करता है, और बताता है कि हर आइटम का क्या मतलब है, कुछ भी कहीं भेजे बिना।
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-USER-GUIDE">उपयोगकर्ता मार्गदर्शिका</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-ARCHITECTURE">आर्किटेक्चर</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-PRIVACY">गोपनीयता</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-BINARIES">शामिल बाइनरी</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/hi-FILE-STRUCTURE">फ़ाइल संरचना</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · हिन्दी · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/hi/about.png" height="420"/>
  <img src="docs/screenshots/hi/droidguard.png" height="420"/>
  <img src="docs/screenshots/hi/rcs.png" height="420"/>
  <img src="docs/screenshots/hi/wallet.png" height="420"/>
  <img src="docs/screenshots/hi/attestations.png" height="420"/>
</p>

---

## ऐप या WebUI

हर रिलीज़ दो रूपों में आती है, और दोनों आपके डिवाइस पर वही जानकारी पढ़ती हैं:

- **App**: `.apk`, एक सामान्य Android ऐप।
- **WebUI**: `.zip`, एक मॉड्यूल जिसे आप अपने root मैनेजर (KernelSU, APatch या Magisk) में फ़्लैश करके वहीं से खोलते हैं।

दोनों ही स्थितियों में root आवश्यक है।

## यह क्या दिखाता है

### RCS
क्या आपकी लाइन के लिए RCS उपलब्ध है, आपका RCS नंबर, RCS स्थिति, कॉन्फ़िगरेशन संस्करण, आपके कितने संपर्क RCS का समर्थन करते हैं, कैरियर अधिकार, उपस्थिति (UCE), और संबंधित समय-चिह्न (प्रोविज़निंग, समन्वयन, अंतिम संदेश, टोकन समाप्ति आदि)। यह भी दिखाता है कि Google Messages में Gemini तैयार है या नहीं: Magic Compose (Gemini की लेखन सहायता), डिवाइस पर AI इंजन (AICore, जो Gemini Nano चलाता है), और Gemini चैट, जो RCS के ज़रिए दी जाती है।

### Google Wallet और Google Pay
कौन सा भुगतान ऐप इंस्टॉल है, Google Wallet या Google Pay (Google देश के अनुसार भुगतान को दोनों के बीच बाँटता है), क्या आपका डिवाइस भुगतान के लिए प्रमाणित और अनुमति-सूची में है, क्या इसमें NFC हार्डवेयर है, भुगतान सेवा और टैप करके भुगतान की स्थिति, क्या आपका स्क्रीन लॉक स्वीकृत है, और क्या कभी कोई कार्ड जोड़ा गया है। अगर Google Pay ने डिवाइस को ब्लॉक किया है, तो उसका सहेजा हुआ कारण भी दिखता है।

### DroidGuard
क्या Google Play इस डिवाइस को सर्टिफ़ाइड मानता है। यह Play Store में दिखाया जाने वाला Play Protect सर्टिफ़िकेशन है। वे प्रमाणन जो इस डिवाइस ने Play Integrity और DroidGuard के लिए कैश किए हैं। दिखाया गया समय वह है जब हर एक समाप्त होता है।

### प्रमाणन (Play Integrity)
वे ऐप जिन्होंने हाल ही में Google Play Integrity से आपके डिवाइस की पुष्टि करने को कहा, प्रत्येक अपने आइकन, नाम, अपने अंतिम अनुरोध के पूरे समय और वर्तमान अवधि में किए गए अनुरोधों की संख्या के साथ।

हर आइटम के साथ एक छोटा, सरल भाषा में स्पष्टीकरण होता है कि इसका वास्तव में क्या मतलब है।

## गोपनीयता: कोई टेलीमेट्री नहीं

VD Google ऐप **कोई भी अनुमति** घोषित नहीं करता, इंटरनेट पहुँच तक नहीं, और यह जो कुछ भी पढ़ता है वह कभी आपके डिवाइस से बाहर नहीं जाता: कोई टेलीमेट्री नहीं, कोई एनालिटिक्स नहीं। आप इसे मैनिफ़ेस्ट और स्रोत कोड में सत्यापित कर सकते हैं। WebUI मॉड्यूल नेटवर्क के ज़रिए अपने स्वयं के हस्ताक्षरित अपडेट ला सकता है और, जिस डिवाइस पर `curl` नहीं है, वहाँ इस डाउनलोड टूल की एक हस्ताक्षरित कॉपी भी। यह केवल इन्हीं फ़ाइलों के अनुरोध भेजता है, और कुछ नहीं।

## आवश्यकताएँ

- Android 8.0 (API 26) या नया।
- arm, arm64, x86 और x86_64 डिवाइसों पर चलता है: फ़ोन, टैबलेट, एमुलेटर और ChromeOS।
- **रूट आवश्यक है।** उपरोक्त जानकारी Android के सुरक्षित, केवल सिस्टम-सुलभ क्षेत्रों में रहती है। VD Google इसे सुपरयूज़र पहुँच से पढ़ता है और इसके साथ और कुछ नहीं करता। रूट के बिना, ऐप केवल एक स्क्रीन दिखाता है जो बताती है कि रूट क्यों आवश्यक है।

## समय-चिह्न

सभी समय आपके डिवाइस के वर्तमान समय क्षेत्र में दिखाए जाते हैं, और समय क्षेत्र हमेशा अंकित रहता है।

## AI एजेंट

VD Google एक अकेला JSON **निर्यात** लिखता है: इस बात का एक संरचित, मशीन-पठनीय स्नैपशॉट कि Google आपके डिवाइस पर RCS और Google Wallet / Google Pay के बारे में क्या दर्ज करता है, जिसमें कोई व्यक्तिगत डेटा नहीं होता। किसी डिवाइस का ऑडिट करने वाला एजेंट कई Google ऐप और डेटाबेस को हाथ से खंगालने के बजाय वही एक फ़ाइल पढ़ता है। ऐप और WebUI बिल्कुल एक ही स्कीमा बनाते हैं, और निर्यात बनाते समय नेटवर्क का कभी उपयोग नहीं होता। देखें [docs/hi/AI-AGENTS.md](docs/hi/AI-AGENTS.md)।

## बिल्ड

हमेशा release, कभी debug नहीं। Android ऐप `VDGoogle/` से `./gradlew assembleRelease` के साथ बनता है, WebUI मॉड्यूल `webui/package.sh` से पैकेज होता है। नेटिव बाइनरी `sqlite3` को सार्वजनिक-डोमेन SQLite amalgamation से Android NDK के साथ कंपाइल किया जाता है और उसके SHA-256 के साथ दर्ज किया जाता है। देखें [योगदान](docs/hi/CONTRIBUTING.md), [शामिल बाइनरी](https://github.com/VD171/VD-Google/wiki/hi-BINARIES) और [विकी](https://github.com/VD171/VD-Google/wiki/hi-Home)।

## इंक्रीमेंटल अपडेट (VDLU)

VD Google में **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** इंजन शामिल है (`webui/vdlu/` में वेंडर किया हुआ): WebUI मॉड्यूल पूरा `.zip` दोबारा डाउनलोड करने के बजाय केवल बदली हुई फ़ाइलें लाकर खुद को अपडेट करता है (कंटेंट-एड्रेस्ड ब्लॉब्स और एक हस्ताक्षरित `manifest.json`)। **hardened** प्रोफ़ाइल ed25519 हस्ताक्षर को अनिवार्य बनाती है और डाउनग्रेड रोकती है, और पूरा `.zip` फ़ॉलबैक के रूप में मान्य रहता है। `.apk` ऐप अप्रभावित रहता है और बिना किसी अनुमति के डिवाइस पर ही पढ़ता रहता है।

- **लाइव, बिना रीफ़्लैश**: जब आप WebUI खोलते हैं तब या अपडेट टैब से, अपडेट यथास्थान लागू हो जाता है, और `service.sh` बूट पर बैकग्राउंड में भी जाँच करता है। कोई फ़ीड उपलब्ध न हो तो यह कुछ नहीं करता।
- **स्टेट** `/data/adb/vdgoogle/vdlu/` में रहता है, मॉड्यूल के बाहर, इसलिए रीफ़्लैश में बचा रहता है।
- **WebUI**: प्रगति टोस्ट और रद्द के साथ एक **अपडेट** टैब, ऑटो-अपडेट डिफ़ॉल्ट रूप से चालू है और वहीं बंद किया जा सकता है।

## दस्तावेज़ीकरण

- **[Wiki](https://github.com/VD171/VD-Google/wiki/hi-Home)**: सारे दस्तावेज़, ऑनलाइन ब्राउज़ करने योग्य।
- **[उपयोगकर्ता मार्गदर्शिका](https://github.com/VD171/VD-Google/wiki/hi-USER-GUIDE)**: हर स्क्रीन क्या दिखाती है और हर परिणाम का क्या मतलब है।
- **[आर्किटेक्चर](https://github.com/VD171/VD-Google/wiki/hi-ARCHITECTURE)** और **[फ़ाइल संरचना](https://github.com/VD171/VD-Google/wiki/hi-FILE-STRUCTURE)**: यह कैसे काम करता है और सब कुछ कहाँ है।
- **[गोपनीयता](https://github.com/VD171/VD-Google/wiki/hi-PRIVACY)**: हर पठन root के ज़रिए होता है, कोई टेलीमेट्री नहीं, आप जो देखते हैं वह कभी डिवाइस से बाहर नहीं जाता।
- **[शामिल बाइनरी](https://github.com/VD171/VD-Google/wiki/hi-BINARIES)**: हर शामिल बाइनरी की उत्पत्ति और SHA-256, पूर्ण ऑडिट के लिए।
- **[योगदान](https://github.com/VD171/VD-Google/wiki/hi-CONTRIBUTING)** और **[सुरक्षा](https://github.com/VD171/VD-Google/wiki/hi-SECURITY)**।
- **[Changelog](CHANGELOG.md)** और **[आचार संहिता](https://github.com/VD171/VD-Google/wiki/hi-CODE_OF_CONDUCT)**।

<!-- /vd-docs -->

## यह भी देखें

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: वैश्विक डिवाइस फ़िंगरप्रिंट स्पूफिंग, प्रति-ऐप स्कोप और एक WebUI के साथ पूरे डिवाइस पर।
- **[VDBackup](https://github.com/VD171/VD-Backup)**: root के रूप में पूरा ऐप और डेटा बैकअप और रिस्टोर, पूरी तरह एक WebUI से संचालित।
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: एक स्वतंत्र, root युक्त SSH डीमन (Dropbear)।
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: सिंगल, बैच और स्प्लिट APKs के लिए एक सहज root साइडलोड इंस्टॉलर, जिसमें Play Protect वेरिफायर टॉगल और इंस्टॉल-सोर्स स्पूफिंग है।
- **[VDInfos](https://github.com/VD171/VD-Infos)**: एक डिवाइस मेथड डिबगर जो हर आइटम को उसे पढ़ सकने वाले हर मेथड से पढ़ता है और नतीजों को आमने-सामने रखकर उनकी तुलना करता है।
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: KernelSU, APatch और Magisk मॉड्यूल में एम्बेडेड एक फ्लैशलेस, वृद्धिशील सेल्फ-अपडेट इंजन।
- **[VDModules](https://github.com/VD171/VD-Modules)**: VD171 के Android इकोसिस्टम का घर और कैटलॉग।
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: Pixel `build.prop` फ़िंगरप्रिंट का एक डेटासेट ([@T3SL4](https://github.com/0x11DFE) का फ़ोर्क)।
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: एक छोटे Go CLI से Telegram को ऑब्जेक्ट स्टोर के रूप में उपयोग करें।

## संपर्क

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

## लाइसेंस

**GNU AGPL-3.0-or-later**: [LICENSE](LICENSE) देखें। नेटवर्क क्लॉज़ सहित कॉपीलेफ्ट: जो कोई संशोधित संस्करण चलाता है (सेवा के रूप में भी) उसे उसका सोर्स देना होगा। फोर्क खुले रखने के लिए जानबूझकर चुना गया।

## ट्रेडमार्क

VD Google एक स्वतंत्र, अनौपचारिक परियोजना है। यह Google LLC से संबद्ध, समर्थित या प्रायोजित नहीं है। "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" और संबंधित नाम तथा लोगो Google LLC के ट्रेडमार्क हैं। VD Google केवल वही पढ़ता है जो पहले से आपके डिवाइस पर है और कहीं कुछ नहीं भेजता।

## टैग

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **अपडेट के लिए चैनल से जुड़ें:** @Priv8_VD https://t.me/Priv8_VD
