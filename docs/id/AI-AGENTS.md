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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · Bahasa Indonesia · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agen AI

VD Google mengubah catatan milik Google di perangkat menjadi sesuatu yang **dapat dibaca agen AI dalam satu langkah**. Alih-alih membuka beberapa aplikasi dan basis data Google lalu menebak maknanya, agen membaca satu **ekspor** terstruktur dan tahu persis apa yang dilaporkan perangkat tentang RCS dan Google Wallet / Google Pay.

Halaman ini memperluas gagasan yang diperkenalkan di README.

## Ekspor

Baik aplikasi maupun WebUI menghasilkan ekspor JSON yang sama:

- **Aplikasi**: tindakan **Ekspor** membagikan atau menyimpan laporan.
- **WebUI**: tindakan **Ekspor** menuliskannya ke `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Keduanya memiliki skema yang sama, karena aplikasi dan WebUI dijaga tetap identik. Tidak ada yang dikirim ke mana pun: ekspor ditulis di perangkat dan tetap di sana.

## Apa isinya

Ekspor adalah satu objek JSON dengan kunci tingkat atas berikut:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: apa yang menghasilkan laporan, dari antarmuka mana (aplikasi atau WebUI), versi skema, dan kapan, dalam zona waktu berlabel perangkat.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: putusan utama sebagai true atau false biasa, atau null ketika perangkat tidak memberikan jawaban, sehingga agen membaca jawabannya tanpa menurunkannya dari detail di bawah.
- `device`: produsen, model, versi Android, dan level SDK.
- `rcs`: ketersediaan, status, versi konfigurasi, kontak yang kompatibel, otorisasi operator, kehadiran (UCE), dan stempel waktu terkait.
- `wallet`: aplikasi pembayaran mana yang terpasang (Google Wallet dan Google Pay), atestasi pembayaran, ringkasan daftar izin pembayaran (berapa banyak aplikasi yang meminta putusan pembayaran dari Google di perangkat ini yang diizinkan), perangkat keras NFC, status tap-to-pay, penerimaan kunci layar, dan apakah kartu pernah ditambahkan. Alasan yang disimpan Google Pay jika memblokir perangkat juga ditampilkan.
- `diagnostics`: bagian pemeriksaan mandiri, dibuat untuk laporan bug.

Ekspor tidak membawa **data pribadi apa pun**: tidak ada nomor telepon, tidak ada kredensial, tidak ada isi pesan, tidak ada nama kontak. Setiap nilai adalah pembacaan yang jujur: negatif yang nyata tetap `false` dan nilai yang hilang adalah `null`. `available`, `state`, dan `featureEnabled` adalah flag yang di-cache Google dan bisa tertinggal, jadi percayai `rcsConnected`.

## Hanya-baca, dengan satu tindakan tercatat

VD Google membaca. Satu-satunya pengecualian adalah tindakan sanitasi (menghapus hasil atestasi Google Wallet / Google Pay yang tersimpan di cache untuk memaksa pemeriksaan ulang). Setiap tindakan yang mengubah status meminta konfirmasi di perangkat dan ditulis ke log tindakan lokal dalam JSON. Agen yang mengendalikan WebUI melihat konfirmasi yang sama dan log yang sama, tidak ada jalur tersembunyi atau tak tercatat.

## Berkas, bukan layanan jaringan

VD Google tidak mengekspos API jaringan maupun soket untuk data Anda: aplikasi tidak mendeklarasikan izin apa pun, dan WebUI mengakses jaringan hanya untuk pembaruan bertanda tangannya sendiri dan, pada perangkat tanpa `curl`, salinan bertanda tangan dari alat itu. Agen mengonsumsi **berkas ekspor**, bukan memanggil layanan. Itulah jaminan privasi, yang dipertahankan bahkan untuk otomatisasi.

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
