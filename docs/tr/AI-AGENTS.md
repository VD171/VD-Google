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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · Türkçe · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Yapay zekâ ajanları

VD Google, Google'ın cihazdaki kendi kayıtlarını bir **yapay zekâ ajanının tek adımda okuyabileceği** bir şeye dönüştürür. Birkaç Google uygulamasını ve veritabanını açıp anlamlarını tahmin etmek yerine, bir ajan tek bir yapılandırılmış **dışa aktarımı** okur ve cihazın RCS ve Google Wallet / Google Pay hakkında tam olarak ne bildirdiğini bilir.

Bu sayfa README'de tanıtılan fikri genişletir.

## Dışa aktarım

Hem uygulama hem de WebUI aynı JSON dışa aktarımını üretir:

- **Uygulama**: **Dışa aktar** eylemi raporu paylaşır veya kaydeder.
- **WebUI**: **Dışa aktar** eylemi onu `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json` konumuna yazar.

İkisi de aynı şemaya sahiptir, çünkü uygulama ve WebUI özdeş tutulur. Hiçbir yere hiçbir şey gönderilmez: dışa aktarım cihaza yazılır ve orada kalır.

## İçinde ne var

Dışa aktarım, şu üst düzey anahtarlara sahip tek bir JSON nesnesidir:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: raporu neyin ürettiği, hangi yüzeyden (uygulama veya WebUI), şema sürümü ve ne zaman, cihazın etiketli saat diliminde.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: ana kararları düz bir true veya false olarak, ya da cihaz yanıt vermediğinde null olarak verir, böylece bir ajan yanıtı aşağıdaki ayrıntılardan türetmeden okur.
- `device`: üretici, model, Android sürümü ve SDK düzeyi.
- `rcs`: kullanılabilirlik, durum, yapılandırma sürümü, uyumlu kişiler, operatör yetkilendirmesi, varlık (UCE) ve ilgili zaman damgaları.
- `wallet`: hangi ödeme uygulamasının yüklü olduğu (Google Wallet ve Google Pay), ödeme tasdiki, ödeme izin listesi özeti (bu cihazda Google'dan ödeme kararı isteyen uygulamalardan kaçına izin verildiği), NFC donanımı, temassız ödeme durumu, ekran kilidinin kabulü ve hiç kart eklenip eklenmediği. Google Pay cihazı engellediyse kaydettiği neden de gösterilir.
- `diagnostics`: hata raporları için hazırlanmış bir öz denetim bölümü.

Dışa aktarım **hiçbir kişisel veri** taşımaz: telefon numarası yok, kimlik bilgisi yok, mesaj içeriği yok, kişi adı yok. Her değer dürüst okumadır: gerçek bir olumsuz `false` olarak kalır, eksik bir değer `null` olur. `available`, `state` ve `featureEnabled`, Google'ın önbelleğe aldığı bayraklardır ve geride kalabilir, bu yüzden `rcsConnected` değerine güvenin.

## Yalnızca okuma ve kayıtlı tek bir eylem

VD Google okur. Tek istisna bir temizleme eylemidir (yeniden denetimi zorlamak için Google Wallet / Google Pay'in önbelleğe alınmış tasdik sonucunu silmek). Durumu değiştiren her eylem cihazda bir onay ister ve yerel bir JSON eylem günlüğüne yazılır. WebUI'yi yöneten bir ajan aynı onayı ve aynı günlüğü görür, gizli veya kaydı tutulmayan hiçbir yol yoktur.

## Dosya, ağ hizmeti değil

VD Google verileriniz için hiçbir ağ API'si ve soket sunmaz: uygulama hiçbir izin beyan etmez ve WebUI ağa yalnızca kendi imzalı güncellemeleri ve `curl` bulunmayan bir cihazda bu aracın imzalı bir kopyası için erişir. Bir ajan **dışa aktarım dosyasını** kullanır, bir hizmeti çağırmaz. Bu, otomasyonda bile korunan gizlilik güvencesidir.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
