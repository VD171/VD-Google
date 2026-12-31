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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · ไทย · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# การร่วมพัฒนา

ขอบคุณสำหรับความสนใจใน VD Google เรายินดีรับการร่วมพัฒนา ไม่ว่าจะเป็นการแปล รายงานบั๊ก เอกสาร และโค้ด

## กฎพื้นฐาน

- **VD Google อ่านความจริงและไม่เคยปลอมอะไรเลย** การร่วมพัฒนาต้องรักษาสิ่งนั้นไว้ ค่าลบจริงยังคงเป็นลบ แคชที่เก่าค้างจะถูกระบุว่าเป็นแคช ค่าที่ขาดหายไปคือ "ไม่ทราบ" อย่าทำให้ผลการอ่านนุ่มนวลลงเพื่อให้ดูดีขึ้น
- **ความเป็นส่วนตัวคือเด็ดขาด** แอปไม่ประกาศสิทธิ์ใด ๆ และอ่านบนอุปกรณ์เท่านั้น WebUI เข้าถึงเครือข่ายเพื่อสิ่งเดียวเท่านั้น คือดึงการอัปเดตที่เซ็นรับรองแล้วของตัวเอง และบนอุปกรณ์ที่ไม่มี `curl` ก็ดึงสำเนาที่เซ็นชื่อของเครื่องมือนี้ด้วย จงรักษาไว้แบบนั้น อย่าเพิ่มสิทธิ์ให้แอป อย่าเพิ่มเทเลเมทรี และอย่าส่งสิ่งใดเกี่ยวกับผู้ใช้ออกจากอุปกรณ์
- **แอปและ WebUI เหมือนกัน** การเปลี่ยนแปลงใด ๆ ต่อสิ่งที่แสดง หรือต่อรายงานที่ส่งออก ต้องเกิดขึ้นทั้งสองที่ โดยใช้ถ้อยคำเดียวกัน ทั้งสองต้องไม่เลื่อนไหลออกจากกันเด็ดขาด
- **ป้ายกำกับมีอยู่ในทั้งสองที่ ใน 22 ภาษา** สตริงที่ผู้ใช้เห็นทุกตัวถูกนิยามไว้สำหรับแอป (`res/values*/strings.xml`) และ WebUI (`webroot/lang/`) หากคุณเพิ่มหรือเปลี่ยนป้ายกำกับ ให้อัปเดตทุกภาษา

## การแปล

การแปลเป็นการร่วมพัฒนาที่ง่ายที่สุดและมีคุณค่าที่สุด readme ถูกแปลแยกตามภาษา (`README.<lang>.md`) สตริงของแอปและ WebUI แยกตามภาษา และเอกสารนี้อยู่ภายใต้ `docs/<lang>/` รักษาคำศัพท์ให้สอดคล้องกันภายในแต่ละภาษา ให้เข้ากับโทนที่มีอยู่เดิม และอย่าแปลศัพท์เทคนิคที่คุณไม่แน่ใจด้วยเครื่องแปลภาษาอัตโนมัติ

## การรายงานบั๊ก

เปิด issue พร้อมระบุรุ่นอุปกรณ์ เวอร์ชัน Android และ (หากเป็นเรื่องเกี่ยวกับผลการอ่าน) ให้แนบ **export** (ซึ่งไม่มีข้อมูลส่วนบุคคล) ส่วนการวินิจฉัย (diagnostics) ของ export ถูกสร้างมาเพื่อการนี้โดยเฉพาะ

## โค้ด

- บิลด์แบบ release เสมอ ไม่เคยบิลด์แบบ debug ทดสอบบนอุปกรณ์จริงที่รูทแล้ว
- อย่าใส่คอมเมนต์ในโค้ด ชื่อต่าง ๆ อธิบายเจตนาอยู่แล้ว ส่วนหัวเดียวที่มีคือแบนเนอร์ใบอนุญาตที่ด้านบนของไฟล์ซอร์สแต่ละไฟล์
- ให้เข้ากับสไตล์ที่มีอยู่เดิมและทำให้การเปลี่ยนแปลงอยู่ในขอบเขตที่โฟกัส

## ใบอนุญาต

ด้วยการร่วมพัฒนา คุณตกลงว่าการร่วมพัฒนาของคุณได้รับอนุญาตภายใต้ **GNU AGPL-3.0-or-later** ของโครงการ

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
