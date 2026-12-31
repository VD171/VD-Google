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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · Bahasa Indonesia · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Biner yang disertakan: asal-usul dan audit

VD Google berjanji bahwa tidak ada yang buram dikirim di dalamnya. Ia berjalan sebagai root dan membaca status Anda yang paling pribadi, sehingga Anda harus bisa melihat persis apa yang dibawanya. Halaman ini mencantumkan setiap alat native yang disertakan oleh aplikasi dan modul, dari mana masing-masing berasal, dan cara memverifikasinya.

## Prinsip

VD Google menyertakan dua alat native, keduanya dikompilasi dari sumber. Aplikasi dan modul WebUI sama-sama membawa perintah `sqlite3`, diperlukan karena SQLite kerangka kerja Android sendiri gagal membuka basis data aplikasi lain pada sejumlah ROM pabrikan, yang akan membuat VD Google tidak membaca apa pun di perangkat tersebut (lihat [Arsitektur](ARCHITECTURE.md) untuk alasannya). Modul WebUI juga membawa `ed25519-mini`, sebuah pemverifikasi tanda tangan mungil yang dijalankan subsistem self-update untuk memeriksa bahwa setiap pembaruan yang diambilnya ditandatangani oleh kunci proyek sebelum diterapkan.

- **Dikompilasi dari sumber, tidak pernah dari perangkat.** Kedua alat dibangun dari sumber publik-domain resminya dengan Android NDK, tidak pernah disalin dari sebuah ponsel dan tidak pernah dikirim sebagai paket prabangun. `sqlite3` ditautkan hanya terhadap pustaka C milik Android sendiri, sehingga ia tidak membawa pustaka tersertakan miliknya sendiri.
- **Byte yang sama di mana-mana.** `sqlite3` yang identik dikirim dalam aplikasi (di bawah `assets/bin/`) dan dalam modul WebUI (di bawah `bin/`), sehingga keduanya membaca melalui satu mesin dan sepakat.
- **Checksum adalah identitasnya.** Di jalur mana pun sebuah salinan berada, ia adalah alat yang sebenarnya hanya jika SHA-256-nya cocok dengan nilai yang dicatat.
- **Jejak audit yang tercatat.** Setiap direktori ABI membawa sebuah `PROVENANCE.json` yang mencatat sumbernya (versi, URL, SHA-256), flag kompilasi, toolchain, dan SHA-256 biner yang dikirim. Tidak ada yang disertakan tanpa entri yang bisa Anda periksa.

## Asal-usul

`.github/scripts/build_bin.sh` membangun `sqlite3` dalam tiga langkah:

1. Ia mengunduh **amalgamation SQLite** resmi dari `sqlite.org`, satu `sqlite3.c` domain-publik tunggal, dipatok dan diverifikasi terhadap SHA-256 yang dicatat.
2. Ia mengompilasinya untuk setiap ABI dengan Android NDK (`clang`, API 26) menjadi shell baris perintah `sqlite3`, dengan fitur shell-interaktif (`readline`, `ncurses`) ditiadakan, karena VD Google selalu menjalankannya secara non-interaktif.
3. Ia melakukan strip pada setiap biner dan menulis `PROVENANCE.json`-nya.

Karena ia dibangun terhadap pustaka C milik Android sendiri (`bionic`) dan tidak ada yang lain, biner ini mandiri: tidak ada closure pustaka bersama untuk dikirim dan tidak ada `LD_LIBRARY_PATH` untuk disetel. Satu-satunya fitur yang dikompilasi ke dalamnya adalah mesin kueri standar, ditambah FTS5, R*Tree, fungsi matematika, dan tabel `dbstat`. Pemuatan ekstensi eksternal dinonaktifkan.

## Berkas-berkasnya

Shell baris perintah **SQLite** upstream, dibangun dari **amalgamation SQLite 3.55.0**. Satu biner mandiri per ABI, tanpa pustaka tersertakan. Setiap biner, dengan SHA-256 dan ukurannya:

`arm64-v8a`:

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a`:

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86`:

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64`:

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

Checksum yang sama dicatat dalam setiap `bin/<abi>/PROVENANCE.json`, yang dikirim di samping biner.

## Pemverifikasi pembaruan

Modul WebUI juga mengirim `ed25519-mini`, satu biner kecil per ABI, di bawah `webui/vdlu/verify/<abi>/`. Ia adalah pemverifikasi yang dijalankan subsistem self-update untuk memeriksa tanda tangan Ed25519 pada setiap pembaruan sebelum menerapkannya. Tidak ada yang dipasang yang tidak ditandatangani oleh kunci proyek. Seperti `sqlite3`, ia dibangun dari sumber (TweetNaCl 20140427, domain publik) dengan Android NDK, dan setiap direktori ABI membawa `PROVENANCE.json` miliknya sendiri (URL sumber, versi, flag build, toolchain, SHA-256). Kode sumber dan skrip build-nya ada di repositori [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Setiap pemverifikasi yang dikirim, dengan SHA-256 dan ukurannya:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifikasi sendiri

Dari checkout sumber, pastikan setiap berkas yang dikirim:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Setiap hash harus cocok dengan daftar di atas, dan salinan `sqlite3` aplikasi dan WebUI harus cocok satu sama lain. Untuk mengaudit sebuah alat dari ujung ke ujung, ambil ulang sumber yang dipatok yang tercantum di `PROVENANCE.json`-nya, verifikasi SHA-256-nya, kompilasi ulang dengan flag dan toolchain yang dicatat, dan bandingkan hasilnya dengan biner yang dikirim. Build `sqlite3` dapat direproduksi: kode sumber, flag, dan revisi NDK yang sama menghasilkan byte yang sama, di direktori mana pun ia dibangun.

## Integritas saat flash

Modul WebUI memeriksa dirinya sendiri selama pemasangan. Setiap berkas yang disertakan dikirim di samping sebuah pendamping `.sha256`, dan `customize.sh` memverifikasi masing-masing sebelum menyentuh sistem. Jika sebuah berkas rusak atau `.zip`-nya terpotong saat transit, flash dibatalkan dengan pesan yang jelas alih-alih memasang payload yang rusak. Jika `sha256sum` di perangkat tidak memahami `-c`, pemeriksaan ini dilewati dengan pemberitahuan, dan `sqlite3` yang disertakan tetap diperiksa terhadap SHA-256 yang tercatat untuknya.

## Untuk apa ia digunakan

`sqlite3` dijalankan sebagai root, terhadap salinan basis data yang disisihkan, murni untuk **membaca**. Ia tidak pernah digunakan untuk menulis ke basis data Google mana pun. Satu-satunya tugasnya adalah membiarkan VD Google membaca nilai yang sama di setiap perangkat. Satu-satunya biner lain yang disertakan adalah pemverifikasi `ed25519-mini` yang dijelaskan di atas. Modul WebUI juga membawa `etc/vdgoogle_helper.dex`, sebuah helper kecil yang dikompilasi dari `VDGoogle/dex/` di repositori ini saat rilis dibangun, dan hanya dipakai untuk menampilkan nama dan ikon aplikasi di daftar Atestasi. Aplikasi juga membawa dua pustaka kecil yang disertakan saat APK dibangun: `libksusu.so`, dikompilasi dari `ksusu.c` di repositori ini, dan `libandroidx.graphics.path.so`, bagian dari AndroidX milik Google.

Pada perangkat tanpa `curl`, modul WebUI mengunduhnya dari origin pembaruan yang sama saat pertama kali memeriksa pembaruan. Manifes bertanda tangan dan SHA-256-nya diverifikasi sebelum dipakai, dan alat itu disimpan di `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
