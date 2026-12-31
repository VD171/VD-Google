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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · Türkçe · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Paket içindeki ikililer: kaynak ve denetim

VD Google, içinde opak hiçbir şeyin gelmediğini vaat eder. Root olarak çalışır ve en özel
durumunuzu okur, bu yüzden tam olarak ne taşıdığını görebilmeniz gerekir. Bu sayfa,
uygulamanın ve modülün paketlediği her yerel aracı, her birinin nereden geldiğini ve nasıl
doğrulanacağını listeler.

## İlke

VD Google iki yerel araç paketler, ikisi de kaynaktan derlenmiştir. Hem uygulama hem de
WebUI modülü bir `sqlite3` komutu taşır, buna ihtiyaç duyulur çünkü Android'in kendi çerçeve
SQLite'ı bazı üretici ROM'larında başka
uygulamaların veritabanlarını açmakta başarısız olur ve bu da VD Google'ın o cihazlarda
hiçbir şey okuyamamasına neden olur (nedeni için [Mimari](ARCHITECTURE.md) belgesine bakın).
WebUI modülü ayrıca `ed25519-mini` taşır, kendi kendini güncelleme alt sisteminin, getirdiği
her güncellemenin uygulanmadan önce proje anahtarıyla imzalandığını denetlemek için
çalıştırdığı küçücük bir imza doğrulayıcı.

- **Kaynaktan derlenir, asla bir cihazdan değil.** Her iki araç da resmi, kamu malı kaynak
  kodundan Android NDK ile derlenir, asla bir telefondan kopyalanmaz ve asla önceden
  derlenmiş bir paket olarak gönderilmez. `sqlite3` yalnızca Android'in kendi C kitaplığına
  bağlanır, bu yüzden kendine ait hiçbir paketli kitaplık taşımaz.
- **Her yerde aynı baytlar.** Aynı `sqlite3`, uygulamada (`assets/bin/` altında) ve WebUI
  modülünde (`bin/` altında) gelir, böylece ikisi de tek bir motor üzerinden okur ve
  uyuşur.
- **Sağlama toplamı kimliktir.** Bir kopya hangi yolda bulunursa bulunsun, yalnızca
  SHA-256'sı kaydedilen değerle eşleşiyorsa gerçek araçtır.
- **Kaydedilmiş bir denetim izi.** Her ABI dizini, kaynağı (sürüm, URL, SHA-256), derleme
  bayraklarını, araç zincirini ve gönderilen ikilinin SHA-256'sını kaydeden bir
  `PROVENANCE.json` taşır. Kontrol edebileceğiniz bir girdi olmadan hiçbir şey paketlenmez.

## Köken

`.github/scripts/build_bin.sh`, `sqlite3`'ü üç adımda derler:

1. `sqlite.org` adresinden resmi **SQLite amalgamation**'ını, yani sabitlenmiş ve kaydedilmiş bir SHA-256'ya karşı doğrulanmış, kamu malı tek bir `sqlite3.c` dosyasını indirir.
2. Onu her ABI için Android NDK (`clang`, API 26) ile `sqlite3` komut satırı kabuğuna derler ve etkileşimli kabuk özelliklerini (`readline`, `ncurses`) dışarıda bırakır, çünkü VD Google onu yalnızca etkileşimsiz olarak çalıştırır.
3. Her ikilinin sembollerini ayıklar (strip) ve `PROVENANCE.json` dosyasını yazar.

Android'in kendi C kitaplığına (`bionic`) karşı ve başka hiçbir şeye karşı derlendiği için
ikili kendi kendine yeterlidir: gönderilecek bir paylaşımlı kitaplık kapanışı ve ayarlanacak
bir `LD_LIBRARY_PATH` yoktur. Derlenen tek özellikler standart sorgu motoru, ayrıca FTS5,
R*Tree, matematik işlevleri ve `dbstat` tablosudur. Harici uzantıların yüklenmesi devre dışıdır.

## Dosyalar

Üst kaynaktaki **SQLite** komut satırı kabuğu, **SQLite amalgamation 3.55.0**'dan
derlenmiştir. ABI başına, paketli kitaplık içermeyen, kendi kendine yeterli bir ikili. Her
ikili, SHA-256'sı ve boyutuyla:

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

Aynı sağlama toplamları, ikilinin yanında gönderilen her `bin/<abi>/PROVENANCE.json`
içinde kaydedilir.

## Güncelleme doğrulayıcısı

WebUI modülü ayrıca `webui/vdlu/verify/<abi>/` altında, ABI başına bir küçük ikili olan
`ed25519-mini` gönderir. Bu, kendi kendini güncelleme alt sisteminin her güncellemedeki
Ed25519 imzasını uygulamadan önce denetlemek için çalıştırdığı doğrulayıcıdır. Proje
anahtarının imzalamadığı hiçbir şey kurulmaz. `sqlite3` gibi, kaynaktan (TweetNaCl
20140427, kamu malı) Android NDK ile derlenir ve her ABI dizini kendi `PROVENANCE.json` dosyasını
(kaynak URL, sürüm, derleme bayrakları, araç zinciri, SHA-256) taşır. Kaynak kodu ve derleme betiği [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) deposundadır.

Gönderilen her doğrulayıcı, SHA-256'sı ve boyutuyla:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Kendiniz doğrulayın

Kaynağın bir kopyasından (checkout), gönderilen her dosyayı doğrulayın:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Her sağlama (hash), yukarıdaki listeyle eşleşmeli ve uygulama ile WebUI'nin `sqlite3`
kopyaları birbiriyle eşleşmelidir. Bir aracı baştan sona denetlemek için, `PROVENANCE.json`
dosyasında listelenen sabitlenmiş kaynağı yeniden alın, SHA-256'sını doğrulayın, kaydedilen
bayraklar ve araç zinciriyle yeniden derleyin ve sonucu gönderilen ikiliyle karşılaştırın. `sqlite3` derlemesi yeniden üretilebilir: aynı kaynak kod, bayraklar ve NDK revizyonu, hangi dizinde derlenirse derlensin aynı baytları verir.

## Flaşlama anında bütünlük

WebUI modülü kurulurken kendini denetler. Paketlenen her dosya, yanında bir `.sha256`
eşlikçisiyle gelir ve `customize.sh` sisteme dokunmadan önce her birini doğrular. Bir dosya
bozulduysa ya da `.zip` aktarım sırasında kesildiyse, hasarlı bir yük kurmak yerine flaşlama
açık bir mesajla iptal edilir. Cihazın `sha256sum` aracı `-c` seçeneğini anlamıyorsa bu denetim
bir bildirimle atlanır, paketlenen `sqlite3` ise yine de kayıtlı SHA-256 değeriyle karşılaştırılır.

## Ne için kullanılır

`sqlite3`, kenara alınmış bir veritabanı kopyasına karşı, yalnızca **okumak** için root
olarak çalıştırılır. Google'ın hiçbir veritabanına yazmak için asla kullanılmaz. Tek işi,
VD Google'ın her cihazda aynı değerleri okumasını sağlamaktır. Paketlenen tek diğer ikili,
yukarıda açıklanan `ed25519-mini` doğrulayıcısıdır. WebUI modülü ayrıca, sürüm derlenirken bu depodaki `VDGoogle/dex/` dizininden derlenen ve yalnızca Tasdikler listesinde uygulama adlarını ve simgelerini göstermek için kullanılan küçük bir yardımcı olan `etc/vdgoogle_helper.dex` dosyasını taşır. Uygulama ayrıca APK derlenirken eklenen iki küçük kitaplık taşır: bu depodaki `ksusu.c` dosyasından derlenen `libksusu.so` ve Google'ın AndroidX'inin parçası olan `libandroidx.graphics.path.so`.

`curl` bulunmayan bir cihazda WebUI modülü, güncellemeleri ilk kez denetlediğinde aynı güncelleme kaynağından bir tane indirir. İmzalı manifesti ve SHA-256 değeri kullanılmadan önce doğrulanır ve `/data/adb/vdgoogle/vdlu/tools/` içinde tutulur.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
