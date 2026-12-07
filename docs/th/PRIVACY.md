<!--
  ======================================================================
   VD GOOGLE  ::  your Google services, read on-device
   RCS, Google Wallet and Play Integrity attestations: local, no internet.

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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · ไทย · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# ความเป็นส่วนตัว

ความเป็นส่วนตัวไม่ใช่ฟีเจอร์หนึ่งของ VD Google มันคือแก่นทั้งหมด หน้านี้ระบุอย่างชัดเจนว่า
แอปทำและไม่ทำอะไรกับข้อมูลของคุณบ้าง ด้วยถ้อยคำเรียบง่ายที่คุณตรวจสอบได้

## คำสัญญา

- **ไม่มีการให้สิทธิ์อินเทอร์เน็ต** แมนิเฟสต์ของแอปไม่ประกาศสิทธิ์ใด ๆ เลย: ไม่มีอินเทอร์เน็ต
  ไม่มีที่เก็บข้อมูล ไม่มีรายชื่อผู้ติดต่อ ไม่มีอะไรทั้งสิ้น ไม่มีอะไรให้อนุญาต
- **ไม่มีอะไรถูกจัดเก็บ ส่ง หรือส่งต่อ** ไปยังไฟล์หรือเซิร์ฟเวอร์ใด ๆ นอกอุปกรณ์ของคุณ
- การอ่านทุกครั้งเกิดขึ้น **ในเครื่อง ผ่าน root** และอยู่บนอุปกรณ์เท่านั้น

## เหตุใดมันจึงต้องใช้ root แทนสิทธิ์

สถานะ RCS, Wallet และการรับรองที่ VD Google อธิบายนั้นอยู่ในพื้นที่ที่ได้รับการป้องกันซึ่ง
เฉพาะระบบเท่านั้นที่เข้าถึงได้ใน Android ซึ่งแอปปกติมองไม่เห็น VD Google อ่านมันด้วย root แทน
ที่จะขอสิทธิ์แบบกว้าง ๆ จากคุณ root เป็นทางเข้าที่แคบและตรวจสอบได้ ในขณะที่กองสิทธิ์ขณะรันไทม์
จะเป็นทางที่กว้างและรั่วไหล แอปเลือกทางที่แคบ

## การส่งออกผ่านการล้างข้อมูล

เมื่อคุณส่งออกรายงาน VD Google จะล้างข้อมูล (sanitize) ก่อนที่จะเขียน:

- **ไม่รวมอยู่เด็ดขาด:** หมายเลขโทรศัพท์ของคุณ ข้อมูลรับรอง คุกกี้หรือโทเคนใด ๆ เนื้อหาข้อความ
  ชื่อผู้ติดต่อ หรือ blob ความสามารถดิบ
- **ถูกเซ็นเซอร์:** ชุดตัวเลขยาว ๆ และค่าที่ดูเหมือนความลับจะถูกแทนที่ด้วยตัวยึดตำแหน่ง
  (placeholder)
- **การวินิจฉัย (diagnostics)** บรรจุเพียงโครงสร้าง (ชื่อสคีมา จำนวน ขนาด เวอร์ชัน) ลายนิ้วมือ
  ต่อตัวตน (per-identity fingerprint) ใด ๆ ที่บังเอิญปรากฏอยู่ภายในชื่อจะถูกยุบทิ้งไป

รายงานนี้เป็นของคุณ มันถูกเขียนที่ที่คุณเลือก มันถูกแบ่งปันก็ต่อเมื่อคุณแบ่งปันมันเท่านั้น และมัน
ไม่มีสิ่งใดที่ระบุตัวคุณได้

## การกระทำนั้นชัดเจนและถูกบันทึก

VD Google สามารถล้างผลการรับรองที่แคชไว้ของ Google Wallet เพื่อให้การตรวจสอบใหม่ในอนาคต
เริ่มต้นใหม่หมดจด การกระทำใด ๆ ที่เปลี่ยนสถานะจะ:

1. ขอให้คุณยืนยันก่อน และ
2. ถูกเขียนลงล็อก JSON ในเครื่องบนอุปกรณ์

ไม่มีการกระทำใดเข้าถึงเครือข่าย และไม่มีอะไรออกจากโทรศัพท์ของคุณ

## ตรวจสอบด้วยตัวคุณเอง

คุณไม่จำเป็นต้องเชื่อสิ่งเหล่านี้โดยไม่พิสูจน์:

- ซอร์สโค้ดเป็นสาธารณะ: <https://github.com/VD171/VD-Google>
- แมนิเฟสต์อยู่ในซอร์สโค้ด ยืนยันว่ามันไม่ประกาศสิทธิ์ใด ๆ
- Content-Security-Policy ของ WebUI อยู่ในซอร์สโค้ด ยืนยันว่ามันบล็อกต้นทางระยะไกลทุกแห่ง
- ไบนารีที่มาพร้อมในตัวมีบันทึกพร้อมเช็กซัมไว้ใน [ไบนารีที่มาพร้อมในตัว](BINARIES.md)

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
