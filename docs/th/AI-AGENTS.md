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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · ไทย · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# เอเจนต์ AI

VD Google เปลี่ยนบันทึกของ Google เองบนอุปกรณ์ให้เป็นสิ่งที่ **เอเจนต์ AI อ่านได้ในขั้นตอนเดียว** แทนที่จะเปิดแอปและฐานข้อมูลของ Google หลายรายการแล้วเดาความหมาย เอเจนต์จะอ่าน **ไฟล์ส่งออก** ที่มีโครงสร้างเพียงไฟล์เดียว และรู้ได้อย่างแม่นยำว่าอุปกรณ์รายงานอะไรเกี่ยวกับ RCS และ Google Wallet / Google Pay

หน้านี้ขยายความแนวคิดที่นำเสนอใน README

## ไฟล์ส่งออก

ทั้งแอปและ WebUI สร้างไฟล์ส่งออก JSON เดียวกัน:

- **แอป**: การกระทำ **ส่งออก** จะแชร์หรือบันทึกรายงาน
- **WebUI**: การกระทำ **ส่งออก** จะเขียนไปที่ `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`

ทั้งสองมีสคีมาเดียวกัน เพราะแอปและ WebUI ถูกทำให้เหมือนกัน ไม่มีอะไรถูกส่งไปที่ใด: ไฟล์ส่งออกถูกเขียนบนอุปกรณ์และอยู่ที่นั่น

## ในนั้นมีอะไร

ไฟล์ส่งออกเป็นออบเจกต์ JSON เดียวที่มีคีย์ระดับบนสุดเหล่านี้:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: อะไรสร้างรายงาน จากพื้นผิวใด (แอปหรือ WebUI) เวอร์ชันสคีมา และเมื่อใด ตามเขตเวลาที่ติดป้ายของอุปกรณ์
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: คำตัดสินหลักในรูปแบบ true หรือ false ธรรมดา หรือ null เมื่ออุปกรณ์ไม่ให้คำตอบ เพื่อให้เอเจนต์อ่านคำตอบได้โดยไม่ต้องอนุมานจากรายละเอียดด้านล่าง
- `device`: ผู้ผลิต รุ่น เวอร์ชัน Android และระดับ SDK
- `rcs`: ความพร้อมใช้งาน สถานะ เวอร์ชันการกำหนดค่า รายชื่อที่รองรับ สิทธิ์ของผู้ให้บริการ การแสดงตน (UCE) และการประทับเวลาที่เกี่ยวข้อง
- `wallet`: แอปชำระเงินใดที่ติดตั้งไว้ (Google Wallet และ Google Pay) การรับรองการชำระเงิน สรุปรายการที่อนุญาตสำหรับการชำระเงิน (มีกี่แอปที่ขอคำตัดสินการชำระเงินจาก Google บนอุปกรณ์นี้แล้วได้รับอนุญาต) ฮาร์ดแวร์ NFC สถานะแตะเพื่อจ่าย การยอมรับการล็อกหน้าจอ และเคยมีการเพิ่มบัตรหรือไม่ และยังแสดงเหตุผลที่ Google Pay บันทึกไว้หากบล็อกอุปกรณ์
- `diagnostics`: ส่วนตรวจสอบตนเอง สร้างขึ้นสำหรับการรายงานข้อบกพร่อง

ไฟล์ส่งออกไม่มี **ข้อมูลส่วนบุคคลใด ๆ**: ไม่มีหมายเลขโทรศัพท์ ไม่มีข้อมูลรับรอง ไม่มีเนื้อหาข้อความ ไม่มีชื่อผู้ติดต่อ ทุกค่าเป็นการอ่านที่ซื่อตรง: ค่าปฏิเสธจริงยังคงเป็น `false` และค่าที่ขาดหายไปคือ `null` ส่วน `available`, `state` และ `featureEnabled` เป็นแฟล็กที่ Google แคชไว้และอาจตามไม่ทัน ดังนั้นให้เชื่อ `rcsConnected`

## อ่านอย่างเดียว พร้อมการกระทำที่บันทึกไว้หนึ่งอย่าง

VD Google อ่าน ข้อยกเว้นเดียวคือการกระทำทำความสะอาด (ล้างผลการรับรองที่แคชไว้ของ Google Wallet / Google Pay เพื่อบังคับให้ประเมินใหม่) ทุกการกระทำที่เปลี่ยนสถานะจะขอการยืนยันบนอุปกรณ์และถูกเขียนลงในบันทึกการกระทำภายในแบบ JSON เอเจนต์ที่ขับเคลื่อน WebUI เห็นการยืนยันเดียวกันและบันทึกเดียวกัน ไม่มีเส้นทางที่ซ่อนอยู่หรือไม่ได้บันทึก

## ไฟล์ ไม่ใช่บริการเครือข่าย

VD Google ไม่เปิดเผย API เครือข่ายและไม่มีซ็อกเก็ตสำหรับข้อมูลของคุณ แอปไม่ประกาศสิทธิ์ใด ๆ เลย และ WebUI เข้าถึงเครือข่ายเพียงเพื่ออัปเดตที่เซ็นชื่อของตัวเอง และบนอุปกรณ์ที่ไม่มี `curl` ก็เพื่อสำเนาที่เซ็นชื่อของเครื่องมือนี้ด้วย เท่านั้น เอเจนต์ใช้ **ไฟล์ส่งออก** ไม่ได้เรียกบริการ นั่นคือการรับประกันความเป็นส่วนตัว ซึ่งคงไว้แม้ในการทำงานอัตโนมัติ

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
