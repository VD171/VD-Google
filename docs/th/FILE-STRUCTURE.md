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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · ไทย · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# โครงสร้างไฟล์

การจัดวางของที่เก็บโค้ด (repository) VD Google เพื่อให้คุณหาทางไปมาในซอร์สโค้ดได้

```
VD-Google/
├── README.md, README.<lang>.md       # ไฟล์ readme ใน 22 ภาษา
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # บันทึกรีลีสสำหรับผู้ใช้
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # ธรรมาภิบาล (ภาษาอังกฤษเป็นฉบับหลัก)
├── images/                           # โลโก้และภาพโปรโมต
├── docs/                             # เอกสารนี้ (แหล่งที่มาของ wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # ภาพหน้าจอของแอป แยกตามภาษา
│   └── <lang>/                       # เอกสารเดียวกันในแต่ละภาษา
├── tools/                            # gen-update-json.sh ซึ่งเขียน update.json
├── .github/                          # เวิร์กโฟลว์ CI, รีลีส และ wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, การตรวจ provenance
└── VDGoogle/                         # โปรเจกต์ Gradle
    ├── app/                          # แอป Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # ตัวอ่านและโมเดลข้อมูลของพวกมัน
    │       │   ├── ui/               # หน้าจอ Compose และวิวโมเดล
    │       │   ├── root/             # บริดจ์ libsu RootService
    │       │   └── util/             # ส่งออก จัดรูปแบบ บันทึกการกระทำ
    │       ├── cpp/                  # ksusu.c ตัวช่วย root-exec (สร้างเป็น .so)
    │       ├── aidl/                 # อินเทอร์เฟซ RootService IPC
    │       ├── res/                  # ไอคอน ธีม และสตริง 22 ภาษา
    │       └── assets/bin/           # sqlite3 ที่มาพร้อมกัน (ดู BINARIES.md)
    ├── dex/                          # ซอร์สของ dex ตัวช่วยสำหรับ WebUI
    └── webui/                        # โมดูล WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # sqlite3 ที่มาพร้อมกัน ต่อ ABI
        ├── etc/                      # vdgoogle_helper.dex ตัวช่วยบนอุปกรณ์ (สร้างจาก dex/)
        ├── vdlu/                     # ระบบย่อยการอัปเดตตัวเองที่เซ็นแล้ว
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # พับลิกคีย์ของโปรเจกต์
        │   └── verify/<abi>/         # ตัวตรวจสอบ ed25519-mini (ดู BINARIES.md)
        └── webroot/                  # WebUI แบบ HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # สตริง 22 ภาษาสำหรับ WebUI
```

## อะไรอยู่ที่ไหน

- **ตัวอ่าน (readers)**: สิ่งที่ VD Google อ่านและวิธีที่มันอ่าน อยู่เพียงใน `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (แอป) และ `VDGoogle/webui/webroot/scripts.js` (WebUI) ทั้งสองสะท้อนซึ่งกันและกันอย่างเป๊ะ
- **สตริง** เก็บป้ายกำกับทุกตัวใน 22 ภาษา เป็นสองชุดที่ตรงกัน: แอปอยู่ภายใต้ `res/values*/strings.xml` ส่วน WebUI อยู่ภายใต้ `webroot/lang/` ป้ายกำกับที่เปลี่ยนในชุดหนึ่งจะถูกเปลี่ยนในอีกชุดหนึ่งด้วย
- **เอกสาร** อยู่ใน `docs/` มันเป็นแหล่งความจริงของวิกิโครงการ วิกิถูกสร้างขึ้นจากมัน (ดู `.github/scripts/gen_wiki.sh`)
- **เครื่องมือที่มาพร้อมในตัว** (`sqlite3`) อยู่ใน `assets/bin/` สำหรับแอป และ `bin/` สำหรับโมดูล และมีบันทึกไว้ใน [ไบนารีที่มาพร้อมในตัว](BINARIES.md)

## ผลลัพธ์ของการบิลด์

การบิลด์แบบ release สร้าง APK และ WebUI ZIP อาร์ติแฟกต์ของการบิลด์จะไม่ถูกคอมมิต ดู readme สำหรับวิธีการบิลด์

## สถานะขณะรันไทม์

บนอุปกรณ์ โมดูล WebUI เก็บสถานะของมันไว้ภายใต้ `/data/adb/vdgoogle/`:

- `.job-*`: พื้นที่ทำงานชั่วคราวที่มีอายุสั้นของการอ่านเบื้องหลังหนึ่งครั้ง: เอาต์พุตของมันและสำเนาของฐานข้อมูลที่คัดลอกออกมาแยกไว้เพื่อให้คิวรีไม่แตะต้องไฟล์ที่กำลังใช้งานจริง การอ่านแต่ละครั้งจะลบของตัวเอง และสิ่งตกค้างใด ๆ จากการรันที่ถูกขัดจังหวะจะถูกล้างโดยการอ่านครั้งหลัง ไม่มีอะไรที่นี่ถูกเก็บไว้
- `actions.jsonl`: ล็อกในเครื่องของการกระทำ (การล้างแคชของ Google Wallet / Google Pay และการส่งออกแต่ละครั้ง) บรรทัดละหนึ่ง JSON จำกัดไว้ที่ 200 รายการล่าสุด มันไม่เคยออกจากอุปกรณ์
- `vdlu/`: การตั้งค่าและสถานะของการอัปเดตตัวเอง รวมถึงเครื่องมือดาวน์โหลดหากจำเป็นต้องดึงมา ทั้งหมดนี้อยู่นอกโมดูล ดังนั้นการติดตั้งโมดูลใหม่จึงไม่รีเซ็ตมัน

ส่วนแอปจะเก็บสำเนา scratch ที่มีอายุสั้นแบบเดียวกันไว้ในแคชส่วนตัวของตัวเองแทน และเขียนล็อกการกระทำของมันไว้ภายในไดเรกทอรีไฟล์ส่วนตัวของตัวเอง

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
