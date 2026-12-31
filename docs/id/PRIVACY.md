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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · Bahasa Indonesia · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privasi

Privasi bukanlah sebuah fitur VD Google: itulah seluruh inti dari keberadaannya. Halaman ini menyatakan persis apa yang aplikasi lakukan dan tidak lakukan terhadap data Anda, dalam istilah yang jelas yang bisa Anda verifikasi.

## Janji

- **Tidak ada izin internet yang diberikan.** Manifes aplikasi tidak mendeklarasikan izin apa pun: tidak internet, tidak penyimpanan, tidak kontak, tidak ada apa-apa. Tidak ada yang perlu diizinkan.
- **Tidak ada yang Anda baca yang disimpan, dikirim, atau ditransmisikan** ke luar perangkat Anda. Modul WebUI bisa mengambil pembaruan bertanda tangannya sendiri dan, pada perangkat tanpa `curl`, salinan bertanda tangan dari alat pengunduh itu, tapi tidak mengirim apa pun tentang Anda.
- Setiap pembacaan terjadi **secara lokal, melalui root**, dan tetap berada di perangkat.

## Mengapa ia membutuhkan root alih-alih izin

Status RCS, Wallet, dan atestasi yang dijelaskan VD Google berada di area Android yang terlindungi dan hanya-sistem yang tidak bisa dilihat aplikasi biasa. VD Google membacanya dengan root alih-alih meminta izin yang luas kepada Anda. Root adalah jalan masuk yang sempit dan dapat diaudit, setumpuk izin runtime akan menjadi jalan yang luas dan bocor. Aplikasi memilih yang sempit.

## Ekspor telah dibersihkan

Ketika Anda mengekspor sebuah laporan, VD Google membersihkannya sebelum menulis:

- **Tidak pernah disertakan:** nomor telepon Anda, kredensial, cookie, atau token apa pun, isi pesan, nama kontak, atau blob kapabilitas mentah.
- **Dibuang atau disamarkan:** kunci dan nilai yang tampak seperti rahasia tidak disertakan, dan rangkaian digit panjang diganti dengan placeholder.
- **Diagnostik** hanya memuat struktur (nama skema, jumlah, ukuran, versi, flag fitur RCS). Setiap sidik jari per-identitas yang kebetulan muncul di dalam sebuah nama diringkas hingga hilang.

Laporan itu milik Anda. Aplikasi menulisnya di tempat yang Anda pilih, WebUI menulisnya ke folder Unduhan Anda, ia hanya dibagikan jika Anda membagikannya, dan tidak memuat apa pun yang mengidentifikasi Anda.

## Tindakan bersifat eksplisit dan dicatat

VD Google dapat menghapus hasil atestasi Google Wallet / Google Pay yang tersimpan di cache sehingga pemeriksaan ulang di masa depan dimulai dari awal, yang memulai ulang layanan Google Play sebentar. Setiap tindakan yang mengubah status:

1. meminta Anda mengonfirmasi terlebih dahulu, dan
2. ditulis ke log JSON lokal di perangkat.

Tidak ada tindakan seperti itu yang pernah mencapai jaringan, dan tidak ada yang dilakukannya meninggalkan ponsel Anda.

## Verifikasi sendiri

Anda tidak harus mempercayai semua ini begitu saja:

- Sumbernya publik: <https://github.com/VD171/VD-Google>.
- Manifes ada di dalam sumber, pastikan ia tidak mendeklarasikan izin apa pun.
- Content-Security-Policy WebUI ada di dalam sumber, pastikan ia hanya mengizinkan origin umpan pembaruan dan memblokir semua yang lain.
- Biner yang disertakan didokumentasikan dengan checksum di [Biner yang disertakan](BINARIES.md).

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
