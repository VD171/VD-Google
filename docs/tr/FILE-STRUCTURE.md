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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · Türkçe · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Dosya yapısı

VD Google deposunun (repository) nasıl düzenlendiği, böylece kaynak içinde yolunuzu
bulabilirsiniz.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, 22 dilde
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # kullanıcıya yönelik sürüm notları
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # yönetişim (İngilizce kanonik)
├── images/                           # logo ve tanıtım görselleri
├── docs/                             # bu belgeler (wiki'nin kaynağı)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # uygulama ekran görüntüleri, dile göre
│   └── <lang>/                       # her dilde aynı belgeler
├── tools/                            # gen-update-json.sh, update.json dosyasını yazar
├── .github/                          # CI, sürüm ve wiki-sync iş akışları
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, köken denetimleri
└── VDGoogle/                         # Gradle projesi
    ├── app/                          # Android uygulaması
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # okuyucular ve veri modelleri
    │       │   ├── ui/               # Compose ekranları ve view model
    │       │   ├── root/             # libsu RootService köprüsü
    │       │   └── util/             # dışa aktarma, biçimlendirme, işlem günlüğü
    │       ├── cpp/                  # ksusu.c, root-exec yardımcısı (bir .so olarak derlenir)
    │       ├── aidl/                 # RootService IPC arayüzü
    │       ├── res/                  # simgeler, temalar ve 22 dillik dizeler
    │       └── assets/bin/           # paketlenmiş sqlite3 (bkz. BINARIES.md)
    ├── dex/                          # WebUI yardımcı dex dosyasının kaynağı
    └── webui/                        # WebUI modülü
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # paketlenmiş sqlite3, ABI başına
        ├── etc/                      # vdgoogle_helper.dex, cihaz üzerindeki yardımcı (dex/ dizininden derlenir)
        ├── vdlu/                     # imzalı öz güncelleme alt sistemi
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # proje açık anahtarı
        │   └── verify/<abi>/         # ed25519-mini doğrulayıcı (bkz. BINARIES.md)
        └── webroot/                  # HTML/JS/CSS WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # WebUI için 22 dillik dizeler
```

## Her şeyin yeri

- **Okuyucular (readers)**: VD Google'ın ne okuduğu ve nasıl okuduğu, yalnızca
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (uygulama) ve
  `VDGoogle/webui/webroot/scripts.js` (WebUI) içinde yaşar. İkisi birbirini tam olarak
  yansıtır.
- **Dizeler**, her etiketi 22 dilde, birbirini yansıtan iki küme halinde tutar: uygulama `res/values*/strings.xml` altında, WebUI `webroot/lang/` altında. Birinde değiştirilen bir etiket diğerinde de değiştirilir.
- **Belgeler**, `docs/` içinde yaşar. Proje wiki'sinin doğruluk kaynağıdır, wiki ondan
  üretilir (bkz. `.github/scripts/gen_wiki.sh`).
- **Paket içindeki araç** (`sqlite3`), uygulama için `assets/bin/` ve modül için `bin/`
  içinde yaşar ve [Paket içindeki ikililer](BINARIES.md) belgesinde belgelenmiştir.

## Derleme çıktısı

Release derlemeleri, APK'yi ve WebUI ZIP'ini üretir. Derleme yapıtları işlenmez (commit
edilmez). Nasıl derleneceği için benioku dosyasına bakın.

## Çalışma zamanı durumu

Cihazda, WebUI modülü durumunu `/data/adb/vdgoogle/` altında tutar:

- `.job-*`: tek bir arka plan okumasının kısa ömürlü geçici çalışma alanı: çıktısı ve bir sorgunun canlı dosyaya asla dokunmaması için kenara alınan veritabanı kopyaları. Her okuma kendininkini siler ve kesintiye uğramış bir çalıştırmadan kalan her şey sonraki bir okumada temizlenir. Burada hiçbir şey saklanmaz.
- `actions.jsonl`: eylemlerin (Google Wallet / Google Pay önbellek temizleme ve her dışa aktarma) yerel günlüğü, her biri bir JSON satırı, son 200 girdiyle sınırlı. Cihazdan asla çıkmaz.
- `vdlu/`: kendi kendini güncelleme ayarları ve durumu, ayrıca indirilmesi gerektiyse indirme aracı. Modülün dışında dururlar, bu yüzden modülü yeniden kurmak onları sıfırlamaz.

Uygulama ise aynı kısa ömürlü scratch kopyalarını kendi özel önbelleğinde tutar ve eylem
günlüğünü kendi özel dosyalar dizininin içine yazar.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
