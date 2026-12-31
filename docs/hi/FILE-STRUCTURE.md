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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · हिन्दी · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# फ़ाइल संरचना

VD Google रिपॉज़िटरी कैसे व्यवस्थित है, ताकि आप सोर्स में अपना रास्ता ढूँढ़ सकें।

```
VD-Google/
├── README.md, README.<lang>.md       # readme, 22 भाषाओं में
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # यूज़र-फ़ेसिंग रिलीज़ नोट्स
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # गवर्नेंस (अंग्रेज़ी प्रामाणिक)
├── images/                           # लोगो और प्रचार चित्र
├── docs/                             # यह डॉक्यूमेंटेशन (wiki का स्रोत)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # ऐप के स्क्रीनशॉट, हर भाषा के लिए
│   └── <lang>/                       # हर भाषा में वही दस्तावेज़
├── tools/                            # gen-update-json.sh, जो update.json लिखता है
├── .github/                          # CI, रिलीज़ और wiki-sync वर्कफ़्लो
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, provenance जाँच
└── VDGoogle/                         # Gradle प्रोजेक्ट
    ├── app/                          # Android ऐप
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # रीडर और उनके डेटा मॉडल
    │       │   ├── ui/               # Compose स्क्रीन और व्यू मॉडल
    │       │   ├── root/             # libsu RootService ब्रिज
    │       │   └── util/             # एक्सपोर्ट, फ़ॉर्मैटिंग, एक्शन लॉग
    │       ├── cpp/                  # ksusu.c, root-exec हेल्पर (.so में बिल्ट)
    │       ├── aidl/                 # RootService IPC इंटरफ़ेस
    │       ├── res/                  # आइकन, थीम और 22-भाषाओं की स्ट्रिंग्स
    │       └── assets/bin/           # बंडल किया गया sqlite3 (देखें BINARIES.md)
    ├── dex/                          # WebUI हेल्पर dex का सोर्स
    └── webui/                        # WebUI मॉड्यूल
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # बंडल किया गया sqlite3, प्रति ABI
        ├── etc/                      # vdgoogle_helper.dex, ऑन-डिवाइस हेल्पर (dex/ से बिल्ट)
        ├── vdlu/                     # साइन किया गया सेल्फ-अपडेट सबसिस्टम
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # प्रोजेक्ट की पब्लिक की
        │   └── verify/<abi>/         # ed25519-mini वेरिफ़ायर (देखें BINARIES.md)
        └── webroot/                  # HTML/JS/CSS WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # WebUI के लिए 22-भाषाओं की स्ट्रिंग्स
```

## चीज़ें कहाँ रहती हैं

- **रीडर्स**: VD Google क्या पढ़ता है और कैसे पढ़ता है, केवल `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (ऐप) और `VDGoogle/webui/webroot/scripts.js` (WebUI) में रहते हैं। दोनों एक-दूसरे की ठीक-ठीक दर्पण-छवि हैं।
- **स्ट्रिंग्स** में हर लेबल 22 भाषाओं में रहता है, दो दर्पण-छवि सेटों में: ऐप `res/values*/strings.xml` के अंतर्गत, WebUI `webroot/lang/` के अंतर्गत। एक में बदला गया लेबल दूसरे में भी बदला जाता है।
- **दस्तावेज़ीकरण** `docs/` में रहता है। यह परियोजना wiki के लिए सत्य का स्रोत है, wiki इसी से उत्पन्न होती है (`.github/scripts/gen_wiki.sh` देखें)।
- **बंडल किया गया टूल** (`sqlite3`) ऐप के लिए `assets/bin/` में और मॉड्यूल के लिए `bin/` में रहता है, और [बंडल की गई बाइनरीज़](BINARIES.md) में प्रलेखित है।

## बिल्ड आउटपुट

Release बिल्ड APK और WebUI ZIP उत्पन्न करते हैं। बिल्ड आर्टिफ़ैक्ट कमिट नहीं किए जाते। बिल्ड कैसे करें, इसके लिए readme देखें।

## रनटाइम स्थिति

डिवाइस पर, WebUI मॉड्यूल अपनी स्थिति `/data/adb/vdgoogle/` के अंतर्गत रखता है:

- `.job-*`: किसी एक बैकग्राउंड रीड की अल्पकालिक अस्थायी सामग्री: उसका आउटपुट और डेटाबेस की वे कॉपियाँ जो अलग ले ली जाती हैं ताकि कोई क्वेरी कभी लाइव फ़ाइल को न छुए। हर रीड अपनी सामग्री खुद मिटा देती है, और किसी बाधित रन से बची हुई कोई भी चीज़ किसी बाद की रीड से साफ़ हो जाती है। यहाँ कुछ भी नहीं रखा जाता।
- `actions.jsonl`: क्रियाओं (Google Wallet / Google Pay कैश साफ़ करना और हर एक्सपोर्ट) का स्थानीय लॉग, हर क्रिया एक JSON लाइन में, अंतिम 200 प्रविष्टियों तक सीमित। यह कभी डिवाइस से बाहर नहीं जाता।
- `vdlu/`: सेल्फ-अपडेट की सेटिंग्स और स्थिति, साथ ही डाउनलोड टूल, अगर उसे लाना पड़ा हो। ये मॉड्यूल के बाहर रहती हैं, इसलिए मॉड्यूल को दोबारा इंस्टॉल करने पर ये रीसेट नहीं होतीं।

ऐप वही अल्पकालिक scratch कॉपियाँ इसके बजाय अपने निजी कैश में रखता है, और अपना क्रिया लॉग अपनी निजी फ़ाइल्स डायरेक्टरी के भीतर लिखता है।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
