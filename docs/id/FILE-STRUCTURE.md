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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · Bahasa Indonesia · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktur berkas

Bagaimana repositori VD Google ditata, agar Anda bisa menemukan jalan di dalam sumber.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, dalam 22 bahasa
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # catatan rilis untuk pengguna
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # tata kelola (bahasa Inggris kanonis)
├── images/                           # logo dan gambar promosi
├── docs/                             # dokumentasi ini (sumber wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # tangkapan layar aplikasi, per bahasa
│   └── <lang>/                       # dokumen yang sama dalam setiap bahasa
├── tools/                            # gen-update-json.sh, yang menulis update.json
├── .github/                          # alur kerja CI, rilis, dan wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, pemeriksaan asal-usul
└── VDGoogle/                         # proyek Gradle
    ├── app/                          # aplikasi Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # pembaca dan model datanya
    │       │   ├── ui/               # layar Compose dan view model
    │       │   ├── root/             # jembatan libsu RootService
    │       │   └── util/             # ekspor, pemformatan, log tindakan
    │       ├── cpp/                  # ksusu.c, pembantu root-exec (dibangun menjadi .so)
    │       ├── aidl/                 # antarmuka IPC RootService
    │       ├── res/                  # ikon, tema, dan string 22 bahasa
    │       └── assets/bin/           # sqlite3 bawaan (lihat BINARIES.md)
    ├── dex/                          # sumber dex pembantu WebUI
    └── webui/                        # modul WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # sqlite3 bawaan, per ABI
        ├── etc/                      # vdgoogle_helper.dex, pembantu di perangkat (dibangun dari dex/)
        ├── vdlu/                     # subsistem pembaruan mandiri bertanda tangan
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # kunci publik proyek
        │   └── verify/<abi>/         # verifikator ed25519-mini (lihat BINARIES.md)
        └── webroot/                  # WebUI HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # string 22 bahasa untuk WebUI
```

## Di mana segala sesuatu berada

- **Para pembaca (readers)**: apa yang dibaca VD Google dan bagaimana ia membacanya, hanya berada di `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (aplikasi) dan `VDGoogle/webui/webroot/scripts.js` (WebUI). Keduanya saling mencerminkan dengan persis.
- **String** memuat setiap label dalam 22 bahasa, dalam dua set yang saling mencerminkan: aplikasi di bawah `res/values*/strings.xml`, WebUI di bawah `webroot/lang/`. Label yang diubah di satu set diubah juga di set lainnya.
- **Dokumentasi** berada di `docs/`. Ia adalah sumber kebenaran untuk wiki proyek, wiki dihasilkan darinya (lihat `.github/scripts/gen_wiki.sh`).
- **Alat yang disertakan** (`sqlite3`) berada di `assets/bin/` untuk aplikasi dan `bin/` untuk modul, dan didokumentasikan di [Biner yang disertakan](BINARIES.md).

## Keluaran build

Build release menghasilkan APK dan ZIP WebUI. Artefak build tidak di-commit. Lihat readme untuk cara membangun.

## Status runtime

Di perangkat, modul WebUI menyimpan statusnya di bawah `/data/adb/vdgoogle/`:

- `.job-*`: ruang kerja sementara dari satu pembacaan di latar belakang: keluarannya dan salinan basis data yang disisihkan agar sebuah kueri tidak pernah menyentuh berkas yang sedang dipakai. Setiap pembacaan menghapus miliknya sendiri, dan sisa apa pun dari proses yang terhenti akan dibersihkan oleh pembacaan berikutnya. Tidak ada yang disimpan di sini.
- `actions.jsonl`: log lokal tindakan (penghapusan cache Google Wallet / Google Pay dan setiap ekspor), masing-masing satu baris JSON, dibatasi hingga 200 entri terakhir. Ia tidak pernah meninggalkan perangkat.
- `vdlu/`: pengaturan dan status pembaruan-mandiri, ditambah alat pengunduh jika perlu diambil. Semuanya berada di luar modul, sehingga memasang ulang modul tidak menyetel ulang semuanya.

Sebagai gantinya, aplikasi menyimpan salinan scratch berumur-pendek yang sama di cache privatnya sendiri, dan menulis log tindakannya di dalam direktori berkas privatnya sendiri.

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
