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
  <b>Layanan Google Anda, dibaca di perangkat. Tidak ada yang Anda lihat yang pernah meninggalkannya.</b><br>
  VD Google menunjukkan apa yang dicatat Google sendiri di ponsel Anda tentang RCS, Wallet, dan Play Integrity, dan menjelaskan arti setiap item, tanpa mengirim apa pun ke mana pun.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-USER-GUIDE">Panduan pengguna</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-ARCHITECTURE">Arsitektur</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-PRIVACY">Privasi</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-BINARIES">Biner yang disertakan</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/id-FILE-STRUCTURE">Struktur berkas</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · Bahasa Indonesia · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/id/about.png" height="420"/>
  <img src="docs/screenshots/id/droidguard.png" height="420"/>
  <img src="docs/screenshots/id/rcs.png" height="420"/>
  <img src="docs/screenshots/id/wallet.png" height="420"/>
  <img src="docs/screenshots/id/attestations.png" height="420"/>
</p>

---

## Aplikasi atau WebUI

Setiap rilis hadir dalam dua bentuk, dan keduanya membaca hal yang sama di perangkat Anda:

- **App**: berkas `.apk`, aplikasi Android biasa.
- **WebUI**: berkas `.zip`, modul yang Anda pasang di pengelola root (KernelSU, APatch, atau Magisk) dan buka dari sana.

Keduanya memerlukan root.

## Apa yang ditampilkan

### RCS
Apakah RCS tersedia untuk nomor Anda, nomor RCS Anda, status RCS, versi konfigurasi, berapa banyak kontak Anda yang mendukung RCS, hak operator, kehadiran (UCE), dan stempel waktu terkait (provisioning, sinkronisasi, pesan terakhir, kedaluwarsa token, dan lainnya). Juga menampilkan apakah Gemini di Google Messages siap: Magic Compose (bantuan menulis dari Gemini), mesin AI di perangkat (AICore, yang menjalankan Gemini Nano), dan chat Gemini, yang dikirim melalui RCS.

### Google Wallet dan Google Pay
Aplikasi pembayaran mana yang terpasang, Google Wallet atau Google Pay (Google membagi pembayaran di antara keduanya menurut negara), apakah perangkat Anda teratestasi dan masuk daftar izin untuk pembayaran, apakah memiliki perangkat keras NFC, status layanan pembayaran dan bayar dengan menempelkan, apakah kunci layar Anda diterima, dan apakah kartu pernah ditambahkan. Alasan yang disimpan Google Pay jika memblokir perangkat juga ditampilkan.

### DroidGuard
Apakah Google Play mengenali perangkat ini sebagai bersertifikat. Ini adalah sertifikasi Play Protect yang ditampilkan di Play Store. Atestasi yang disimpan perangkat ini dalam cache untuk Play Integrity dan DroidGuard. Waktu yang ditampilkan adalah saat masing-masing kedaluwarsa.

### Atestasi (Play Integrity)
Aplikasi yang baru-baru ini meminta Google Play Integrity untuk menjamin perangkat Anda, masing-masing dengan ikon, nama, waktu lengkap permintaan terakhir, dan berapa banyak permintaan yang dibuatnya dalam jendela saat ini.

Setiap item disertai penjelasan singkat dengan bahasa sederhana tentang apa artinya sebenarnya.

## Privasi: tanpa telemetri

Aplikasi VD Google tidak mendeklarasikan **izin apa pun**, bahkan akses internet, dan tidak ada yang dibacanya yang pernah meninggalkan perangkat Anda: tanpa telemetri, tanpa analitik. Anda dapat memastikannya di manifes dan di kode sumber. Modul WebUI dapat mengambil pembaruan bertanda tangannya sendiri melalui jaringan dan, pada perangkat tanpa `curl`, salinan bertanda tangan dari alat pengunduh itu. Permintaan atas berkas-berkas tersebut adalah satu-satunya yang pernah dikirimnya.

## Persyaratan

- Android 8.0 (API 26) atau lebih baru.
- Berjalan pada perangkat arm, arm64, x86, dan x86_64: ponsel, tablet, emulator, dan ChromeOS.
- **Root diperlukan.** Informasi di atas berada di area terlindungi Android yang hanya dapat diakses sistem. VD Google membacanya dengan akses superuser dan tidak melakukan hal lain dengannya. Tanpa root, aplikasi hanya menampilkan layar yang menjelaskan mengapa root diperlukan.

## Stempel waktu

Semua waktu ditampilkan dalam zona waktu perangkat Anda saat ini, dan zona waktu selalu dicantumkan.

## Agen AI

VD Google menulis satu **ekspor** JSON: cuplikan terstruktur dan terbaca mesin tentang apa yang Google catat di perangkat Anda mengenai RCS dan Google Wallet / Google Pay, tanpa data pribadi di dalamnya. Agen yang mengaudit perangkat membaca satu berkas itu alih-alih mengorek beberapa aplikasi dan basis data Google secara manual. Aplikasi dan WebUI menghasilkan skema yang persis sama, dan membuat ekspor tidak pernah menyentuh jaringan. Lihat [docs/id/AI-AGENTS.md](docs/id/AI-AGENTS.md).

## Build

Selalu release, tidak pernah debug. Aplikasi Android dibangun dari `VDGoogle/` dengan `./gradlew assembleRelease`, modul WebUI dikemas dengan `webui/package.sh`. Biner native `sqlite3` dikompilasi dari amalgamation SQLite domain-publik dengan Android NDK dan dicatat dengan SHA-256-nya. Lihat [Berkontribusi](docs/id/CONTRIBUTING.md), [Biner yang disertakan](https://github.com/VD171/VD-Google/wiki/id-BINARIES), dan [wiki](https://github.com/VD171/VD-Google/wiki/id-Home).

## Pembaruan inkremental (VDLU)

VD Google menyertakan mesin **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (di-vendor di `webui/vdlu/`): modul WebUI memperbarui dirinya dengan mengambil hanya berkas yang berubah (blob beralamat-konten plus `manifest.json` bertanda tangan), alih-alih mengunduh ulang seluruh `.zip`. Profil **hardened** mewajibkan tanda tangan ed25519 dan memblokir downgrade, dan `.zip` lengkap tetap sah sebagai cadangan. Aplikasi `.apk` tidak terpengaruh dan tetap membaca di perangkat tanpa memerlukan izin aplikasi apa pun.

- **Langsung, tanpa flash ulang**: pembaruan diterapkan di tempat saat Anda membuka WebUI atau dari tab Pembaruan, dan `service.sh` juga memeriksa di latar belakang saat boot. Bila tidak ada feed yang terjangkau, ia tidak melakukan apa pun.
- **Status** tinggal di `/data/adb/vdgoogle/vdlu/`, di luar modul, sehingga selamat dari reflash.
- **WebUI**: tab **Pembaruan** dengan toast progres dan tombol batal, pembaruan otomatis aktif secara bawaan dan bisa dimatikan di sana.

## Dokumentasi

- **[Wiki](https://github.com/VD171/VD-Google/wiki/id-Home)**: semua dokumentasi, dapat dijelajahi secara online.
- **[Panduan pengguna](https://github.com/VD171/VD-Google/wiki/id-USER-GUIDE)**: apa yang dibaca setiap layar dan apa arti setiap hasilnya.
- **[Arsitektur](https://github.com/VD171/VD-Google/wiki/id-ARCHITECTURE)** dan **[Struktur berkas](https://github.com/VD171/VD-Google/wiki/id-FILE-STRUCTURE)**: cara kerjanya dan di mana semuanya berada.
- **[Privasi](https://github.com/VD171/VD-Google/wiki/id-PRIVACY)**: setiap pembacaan melewati root, tanpa telemetri, tidak ada yang Anda lihat yang pernah keluar dari perangkat.
- **[Biner yang disertakan](https://github.com/VD171/VD-Google/wiki/id-BINARIES)**: asal-usul dan SHA-256 dari setiap biner yang disertakan, untuk audit penuh.
- **[Berkontribusi](https://github.com/VD171/VD-Google/wiki/id-CONTRIBUTING)** dan **[Keamanan](https://github.com/VD171/VD-Google/wiki/id-SECURITY)**.
- **[Changelog](CHANGELOG.md)** dan **[Kode etik](https://github.com/VD171/VD-Google/wiki/id-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Lihat juga

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: pemalsuan sidik jari perangkat global, seluruh perangkat dengan cakupan per-aplikasi dan sebuah WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: pencadangan dan pemulihan penuh aplikasi dan data sebagai root, dikendalikan sepenuhnya dari sebuah WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: sebuah daemon SSH ber-root mandiri (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: penginstal sideload root yang mulus untuk APK tunggal, massal, dan split, dengan sakelar verifier Play Protect dan pemalsuan sumber pemasangan.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: debugger metode perangkat yang membaca setiap item melalui semua metode yang bisa membacanya lalu membandingkannya secara berdampingan.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: mesin pembaruan mandiri inkremental tanpa flash yang disematkan ke dalam modul KernelSU, APatch, dan Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: rumah dan katalog ekosistem Android VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: kumpulan data sidik jari `build.prop` Pixel (fork dari [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: gunakan Telegram sebagai penyimpanan objek dari sebuah Go CLI mungil.

## Kontak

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

## Lisensi

**GNU AGPL-3.0-or-later**: lihat [LICENSE](LICENSE). Copyleft, termasuk klausul jaringan: siapa pun yang menjalankan versi modifikasi (bahkan sebagai layanan) harus menyediakan kode sumbernya. Dipilih dengan sengaja agar fork tetap terbuka.

## Merek dagang

VD Google adalah proyek independen dan tidak resmi. Proyek ini tidak berafiliasi dengan, didukung oleh, atau disponsori oleh Google LLC. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" serta nama dan logo terkait adalah merek dagang dari Google LLC. VD Google hanya membaca apa yang sudah ada di perangkat Anda dan tidak mengirim apa pun ke mana pun.

## Tag

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Gabung ke channel untuk pembaruan:** @Priv8_VD https://t.me/Priv8_VD
