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
  <b>Google hizmetleriniz, cihazınızda okunur. Gördüğünüz hiçbir şey ondan asla çıkmaz.</b><br>
  VD Google, Google'ın RCS, Wallet ve Play Integrity hakkında telefonunuza kaydettiklerini size gösterir ve her bir öğenin ne anlama geldiğini açıklar, hiçbir yere hiçbir şey göndermeden.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-USER-GUIDE">Kullanıcı kılavuzu</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-ARCHITECTURE">Mimari</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-PRIVACY">Gizlilik</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-BINARIES">Paketlenmiş ikili dosyalar</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/tr-FILE-STRUCTURE">Dosya yapısı</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · Türkçe · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/tr/about.png" height="420"/>
  <img src="docs/screenshots/tr/droidguard.png" height="420"/>
  <img src="docs/screenshots/tr/rcs.png" height="420"/>
  <img src="docs/screenshots/tr/wallet.png" height="420"/>
  <img src="docs/screenshots/tr/attestations.png" height="420"/>
</p>

---

## Uygulama veya WebUI

Her sürüm iki biçimde gelir ve ikisi de aynı bilgileri cihazınızda okur:

- **Uygulama**: `.apk` dosyası, normal bir Android uygulaması.
- **WebUI**: `.zip` dosyası, root yöneticinize (KernelSU, APatch veya Magisk) kurup oradan açtığınız bir modül.

Her iki durumda da root gereklidir.

## Neleri gösterir

### RCS
Hattınız için RCS'nin kullanılabilir olup olmadığı, RCS numaranız, RCS durumu, yapılandırma sürümü, kişilerinizden kaçının RCS desteklediği, operatör yetkisi, mevcudiyet (UCE) ve ilgili zaman damgaları (sağlama, eşitleme, son mesaj, jeton sona ermesi ve daha fazlası). Ayrıca Google Messages'taki Gemini'nin hazır olup olmadığını da gösterir: Magic Compose (Gemini'nin yazma yardımı), cihazdaki yapay zekâ motoru (Gemini Nano'yu çalıştıran AICore) ve RCS üzerinden sunulan Gemini sohbeti.

### Google Wallet ve Google Pay
Hangi ödeme uygulamasının yüklü olduğu, Google Wallet mı yoksa Google Pay mi (Google, ödemeleri ülkeye göre ikisi arasında paylaştırır), cihazınızın ödemeler için tasdikli ve izin listesinde olup olmadığı, NFC donanımı olup olmadığı, ödeme hizmeti ve dokunarak ödeme durumu, ekran kilidinizin kabul edilip edilmediği ve hiç kart eklenip eklenmediği. Google Pay cihazı engellediyse kaydettiği neden de gösterilir.

### DroidGuard
Google Play'in bu cihazı sertifikalı olarak tanıyıp tanımadığı. Play Store'da gösterilen Play Protect sertifikasıdır. Bu cihazın Play Integrity ve DroidGuard için önbelleğe aldığı tasdikler. Gösterilen saat, her birinin sona erdiği zamandır.

### Tasdikler (Play Integrity)
Yakın zamanda Google Play Integrity'den cihazınıza kefil olmasını isteyen uygulamalar, her biri simgesi, adı, son isteğinin tam zamanı ve geçerli penceredeki istek sayısıyla.

Her öğe, gerçekte ne anlama geldiğini sade bir dille anlatan kısa bir açıklama içerir.

## Gizlilik: telemetri yok

VD Google uygulaması **hiçbir izin** tanımlamaz, internet erişimi bile, okuduğu hiçbir şey cihazınızdan asla çıkmaz: telemetri yok, analitik yok. Bunu manifestte ve kaynak kodunda doğrulayabilirsiniz. WebUI modülü ağ üzerinden kendi imzalı güncellemelerini ve `curl` bulunmayan bir cihazda bu indirme aracının imzalı bir kopyasını indirebilir. Gönderdiği tek şey bu dosyalar için yapılan isteklerdir.

## Gereksinimler

- Android 8.0 (API 26) veya daha yenisi.
- arm, arm64, x86 ve x86_64 cihazlarında çalışır: telefonlar, tabletler, emülatörler ve ChromeOS.
- **Root gereklidir.** Yukarıdaki bilgiler Android'in yalnızca sisteme açık korumalı alanlarında bulunur. VD Google bunları süper kullanıcı erişimiyle okur ve başka hiçbir şey yapmaz. Root olmadan uygulama yalnızca root'un neden gerektiğini açıklayan bir ekran gösterir.

## Zaman damgaları

Tüm saatler cihazınızın geçerli saat diliminde gösterilir ve saat dilimi her zaman belirtilir.

## Yapay zekâ ajanları

VD Google tek bir JSON **dışa aktarım** yazar: Google'ın cihazınızda RCS ve Google Wallet / Google Pay hakkında tuttuğu kayıtların, içinde hiçbir kişisel veri olmayan, yapılandırılmış ve makinece okunabilir bir anlık görüntüsü. Bir cihazı denetleyen bir ajan, birkaç Google uygulamasını ve veritabanını elle taramak yerine o tek dosyayı okur. Uygulama ve WebUI tamamen aynı şemayı üretir ve dışa aktarımı oluşturmak ağa asla dokunmaz. Bkz. [docs/tr/AI-AGENTS.md](docs/tr/AI-AGENTS.md).

## Derleme

Her zaman release, asla debug. Android uygulaması `VDGoogle/` dizininden `./gradlew assembleRelease` ile derlenir, WebUI modülü `webui/package.sh` ile paketlenir. Yerel ikili dosya `sqlite3`, kamu malı SQLite amalgamation'ından Android NDK ile derlenir ve SHA-256'sı ile kaydedilir. Bkz. [Katkıda bulunma](docs/tr/CONTRIBUTING.md), [Birlikte gelen ikili dosyalar](https://github.com/VD171/VD-Google/wiki/tr-BINARIES) ve [wiki](https://github.com/VD171/VD-Google/wiki/tr-Home).

## Artımlı güncellemeler (VDLU)

VD Google, **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** motorunu içerir (`webui/vdlu/` içine gömülü): WebUI modülü tüm `.zip` dosyasını yeniden indirmek yerine yalnızca değişen dosyaları çekerek kendini günceller (içerik adresli bloblar ve imzalı bir `manifest.json`). **hardened** profili ed25519 imzasını zorunlu kılar ve sürüm düşürmeyi engeller, tam `.zip` ise yedek olarak geçerli kalır. `.apk` uygulaması bundan etkilenmez ve cihaz üzerindeki okumalarını hiçbir izin olmadan sürdürür.

- **Canlı, yeniden flaşlama yok**: bir güncelleme, WebUI'yi açtığınızda veya Güncellemeler sekmesinden yerinde uygulanır, `service.sh` de açılışta arka planda denetler. Erişilebilir bir feed yoksa hiçbir şey yapmaz.
- **Durum** modülün dışında `/data/adb/vdgoogle/vdlu/` içinde yaşar, böylece yeniden flaşlamadan sağ çıkar.
- **WebUI**: ilerleme bildirimi ve iptali olan bir **Güncellemeler** sekmesi, otomatik güncelleme varsayılan olarak açıktır ve oradan kapatılabilir.

## Belgeler

- **[Wiki](https://github.com/VD171/VD-Google/wiki/tr-Home)**: tüm belgeler, çevrimiçi olarak göz atılabilir.
- **[Kullanıcı kılavuzu](https://github.com/VD171/VD-Google/wiki/tr-USER-GUIDE)**: her ekranın ne okuduğu ve her sonucun ne anlama geldiği.
- **[Mimari](https://github.com/VD171/VD-Google/wiki/tr-ARCHITECTURE)** ve **[Dosya yapısı](https://github.com/VD171/VD-Google/wiki/tr-FILE-STRUCTURE)**: nasıl çalıştığı ve her şeyin nerede olduğu.
- **[Gizlilik](https://github.com/VD171/VD-Google/wiki/tr-PRIVACY)**: her okuma root üzerinden geçer, telemetri yok, gördüğünüz hiçbir şey cihazdan asla çıkmaz.
- **[Paketlenmiş ikili dosyalar](https://github.com/VD171/VD-Google/wiki/tr-BINARIES)**: her paketlenmiş ikili dosyanın kaynağı ve SHA-256'sı, tam denetim için.
- **[Katkıda bulunma](https://github.com/VD171/VD-Google/wiki/tr-CONTRIBUTING)** ve **[Güvenlik](https://github.com/VD171/VD-Google/wiki/tr-SECURITY)**.
- **[Değişiklik günlüğü](CHANGELOG.md)** ve **[Davranış kuralları](https://github.com/VD171/VD-Google/wiki/tr-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Ayrıca bakınız

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: tüm cihaz çapında, uygulama başına kapsam ve WebUI ile genel cihaz parmak izi sahteleme.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: root ile tam uygulama ve veri yedekleme ve geri yükleme, tamamen bir WebUI üzerinden yönetilir.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: bağımsız, root ile çalışan bir SSH arka plan hizmeti (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: tekli, toplu ve bölünmüş APK'lar için sorunsuz bir root yandan yükleme kurucusu, Play Protect doğrulayıcı anahtarı ve yükleme kaynağı sahteleme ile.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: her öğeyi onu okuyabilen her yöntemle okuyup yan yana karşılaştıran bir cihaz yöntemi hata ayıklayıcısı.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: KernelSU, APatch ve Magisk modüllerine gömülü, flash'sız, artımlı bir kendi kendini güncelleme motoru.
- **[VDModules](https://github.com/VD171/VD-Modules)**: VD171'in Android ekosisteminin evi ve kataloğu.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: Pixel `build.prop` parmak izlerinden oluşan bir veri kümesi ([@T3SL4](https://github.com/0x11DFE) fork'u).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: Telegram'ı küçük bir Go CLI üzerinden nesne deposu olarak kullanın.

## İletişim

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

## Lisans

**GNU AGPL-3.0-or-later**: bkz. [LICENSE](LICENSE). Ağ maddesi dahil copyleft: değiştirilmiş bir sürümü (hizmet olarak bile) çalıştıran herkes kaynak kodunu sunmalıdır. Fork'ları açık tutmak için bilinçli olarak seçildi.

## Ticari markalar

VD Google bağımsız, resmi olmayan bir projedir. Google LLC ile bağlantılı değildir, onun tarafından onaylanmamış veya desteklenmemiştir. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" ve ilgili adlar ve logolar Google LLC'nin ticari markalarıdır. VD Google yalnızca cihazınızda zaten bulunanı okur ve hiçbir yere hiçbir şey göndermez.

## Etiketler

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Güncellemeler için kanala katılın:** @Priv8_VD https://t.me/Priv8_VD
