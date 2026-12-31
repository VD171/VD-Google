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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · Bahasa Indonesia · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Arsitektur

Bagaimana VD Google dibangun dan mengapa. Halaman ini menjelaskan desain dan prinsipnya. Halaman ini tidak mencantumkan berkas, tabel, atau kueri persis yang digunakan setiap pembaca: itu hanya tersimpan di dalam sumber, memang disengaja, agar aplikasi dan dokumentasi tidak pernah melenceng menjadi panduan praktis bagi seseorang yang ingin memalsukan nilai-nilai yang sama.

## Tujuan desain

1. **Baca kebenaran.** Tampilkan apa yang sudah direkam oleh aplikasi Google sendiri, jelaskan, dan jangan pernah mengarang suatu nilai. Ketika perangkat tidak menyimpan jawaban, katakan Tidak diketahui.
2. **Nol telemetri.** Aplikasi tidak mendeklarasikan izin apa pun, dan tidak ada yang Anda baca yang pernah dikirim ke mana pun. Modul WebUI mengakses jaringan hanya untuk mengambil pembaruan bertanda tangannya sendiri dan, pada perangkat tanpa `curl`, salinan bertanda tangan dari alat itu. Content-Security-Policy-nya hanya mengizinkan origin itu dan memblokir semua yang lain.
3. **Satu perilaku, dua wajah.** Aplikasi dan modul WebUI dijaga tetap selaras: sinyal yang sama, kata-kata yang sama, laporan ekspor yang sama.
4. **Jujur di atas menyenangkan.** Nilai negatif yang nyata ditampilkan sebagai negatif, cache usang diberi label sebagai tersimpan, nilai yang hilang adalah Tidak diketahui. Deteksi tidak pernah diperhalus agar terlihat lebih baik.

## Dua wajah

- **Aplikasi** ditulis dengan Kotlin dan Jetpack Compose (Material 3). Ia memperoleh root melalui libsu `RootService`, yang dijalankan oleh sebuah helper native kecil yang meminta langsung ke KernelSU dan, jika tidak bisa, memakai `su` milik pengelola root Anda, dan ia membaca di dalam layanan berprivilese tersebut.
- **Modul WebUI** adalah root web HTML/JS kecil yang disajikan oleh pengelola root Anda (KernelSU, APatch, atau Magisk). Ia melakukan pembacaan yang sama melalui jembatan root pengelola. Content-Security-Policy yang ketat hanya mengizinkan origin umpan pembaruan dan memblokir semua yang lain, sehingga halaman tidak bisa mengirim data Anda ke luar.

Keduanya memuat string yang sama dalam 22 bahasa, dicerminkan antara aplikasi dan WebUI, sehingga sebuah label terbaca sama di kedua wajah.

## Membaca basis data: sqlite3 yang disertakan

Sebagian status yang dibaca VD Google tersimpan dalam basis data SQLite milik aplikasi Google. Android menyertakan SQLite-nya sendiri, tetapi SQLite kerangka kerja tidak andal untuk membuka salinan basis data aplikasi lain yang disalin ke samping: pada sejumlah ROM pabrikan ia gagal untuk *setiap* basis data, dan tidak mengembalikan apa pun. Agar membaca dengan cara yang sama di setiap perangkat, VD Google menyertakan biner `sqlite3`-nya sendiri (arm64, arm32, x86_64 dan x86) dan menjalankan kueri melaluinya sebagai root. Aplikasi dan WebUI menggunakan biner yang identik, sehingga keduanya selalu membaca mesin yang sama dan hasil yang sama. Asal-usul dan checksum biner itu didokumentasikan di [Biner yang disertakan](BINARIES.md).

Pembacaan menyalin basis data ke samping sebelum membukanya, tidak pernah menyentuh berkas langsung, dan tidak pernah menyalin indeks memori-bersama, yang bisa dilaporkan rusak oleh basis data yang sedang berjalan.

## Sinyal RCS

Bagian tersulit dalam membaca RCS secara jujur adalah bahwa flag yang tampak jelas justru berbohong. Flag "available" sederhana, flag fitur, dan status provisioning semuanya bisa terbaca negatif pada sebuah jalur tempat RCS bekerja dengan sempurna, karena itu adalah cache atau karena jalur tersebut berjalan di backend Google sendiri (Jibe) alih-alih di jaringan IMS operator. VD Google menghitung satu putusan **Koneksi** dari konfigurasi obrolan yang sebenarnya dan mesin provisioning, yang tetap benar lintas versi Android dan Google Messages, serta menampilkan flag-flag yang berbohong itu dengan label jelas sebagai tersimpan agar memberi informasi tanpa menyesatkan. Lihat [panduan pengguna](USER-GUIDE.md) untuk arti setiap baris.

## Ekspor

Ekspor adalah snapshot JSON yang telah dibersihkan. Sebuah penyanitasi berjalan sebelum apa pun ditulis: ia membuang kunci dan nilai yang tampak seperti kredensial, menyamarkan rangkaian digit panjang, dan tidak pernah memancarkan nomor telepon Anda, isi pesan, nama kontak, atau blob kapabilitas mentah. Bagian diagnostik hanya memuat nama skema, jumlah, ukuran, versi, dan flag fitur RCS, dan bahkan di situ, setiap sidik jari per-identitas yang tertanam dalam sebuah nama diringkas hingga hilang. Aplikasi dan WebUI menghasilkan skema yang sama.

## Apa yang tidak pernah dilakukan VD Google

- Aplikasi tidak pernah mendeklarasikan izin jaringan. WebUI mengakses jaringan hanya untuk mengambil pembaruan bertanda tangannya sendiri dan, pada perangkat tanpa `curl`, salinan bertanda tangan dari alat itu, tidak pernah untuk mengirim data Anda.
- Ia tidak pernah mengarang, memalsukan, atau menyembunyikan suatu nilai.
- Ia tidak pernah melaporkan putusan Play Integrity, karena putusan itu tidak ada di perangkat.
- Ia mengubah status hanya melalui tindakan yang eksplisit, dikonfirmasi, dan dicatat secara lokal.

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
