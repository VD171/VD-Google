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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · Türkçe · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Mimari

VD Google'ın nasıl ve neden inşa edildiği. Bu sayfa tasarımı ve ilkeleri açıklar. Her
okuyucunun kullandığı tam dosyaları, tabloları veya sorguları listelemez, bunlar tasarım
gereği yalnızca kaynak kodda bulunur, böylece uygulama ve belgeler asla aynı değerleri
taklit etmek isteyen biri için bir nasıl-yapılır kılavuzuna dönüşemez.

## Tasarım hedefleri

1. **Gerçeği oku.** Google'ın kendi uygulamalarının zaten kaydettiğini göster, açıkla ve
   asla bir değer uydurma. Cihaz bir yanıt tutmadığında Unknown de.
2. **Sıfır telemetri.** Uygulama hiçbir izin beyan etmez ve okuduğunuz hiçbir şey asla hiçbir yere gönderilmez. WebUI modülü ağa yalnızca kendi imzalı güncellemelerini ve `curl` bulunmayan bir cihazda bu aracın imzalı bir kopyasını indirmek için erişir. Content-Security-Policy'si yalnızca o kaynağa izin verir ve diğer tümünü engeller.
3. **Tek davranış, iki yüz.** Uygulama ve WebUI modülü birbiriyle uyum içinde tutulur: aynı
   sinyaller, aynı ifadeler, aynı dışa aktarılan rapor.
4. **Yaltaklanmaktansa dürüst.** Gerçek bir olumsuz, olumsuz olarak gösterilir, eski bir
   önbellek, önbelleklenmiş olarak etiketlenir, eksik bir değer Unknown'dır. Algılama,
   daha hoş görünsün diye asla yumuşatılmaz.

## İki yüz

- **Uygulama**, Jetpack Compose (Material 3) ile Kotlin'dir. Root'u libsu `RootService` aracılığıyla alır, bu servisi doğrudan KernelSU'ya soran ve aksi halde root yöneticinizin `su` komutunu kullanan küçük bir yerel yardımcı başlatır, uygulama da okumayı o ayrıcalıklı servis içinde yapar.
- **WebUI modülü**, root yöneticiniz (KernelSU, APatch veya Magisk) tarafından sunulan
  küçük bir HTML/JS web kökü (web root) olur. Aynı okumaları yöneticinin root köprüsü
  üzerinden gerçekleştirir. Katı bir Content-Security-Policy yalnızca güncelleme akışı kaynağına izin verir ve diğer tümünü engeller, bu yüzden sayfa verilerinizi dışarı gönderemez.

Her ikisi de uygulama ile WebUI arasında yansıtılan aynı dizeleri 22 dilde taşır, böylece bir etiket her iki yüzde de aynı şekilde okunur.

## Veritabanlarını okumak: paket içindeki sqlite3

VD Google'ın okuduğu durumun bir kısmı, Google'ın uygulamalarına ait SQLite
veritabanlarında bulunur. Android kendi SQLite'ını içerir, ancak çerçeve SQLite'ı başka
bir uygulamanın kenara kopyalanmış veritabanını açmakta güvenilir değildir: bazı üretici
ROM'larında *her* veritabanı için başarısız olur ve hiçbir şey döndürmez. Her cihazda
aynı şekilde okumak için VD Google kendi `sqlite3` ikilisini (arm64, arm32, x86_64 ve x86) paketler
ve sorguları root olarak onun aracılığıyla çalıştırır. Uygulama ve WebUI aynı ikiliyi
kullanır, böylece her zaman aynı motoru ve aynı sonucu okurlar. O ikilinin kaynağı ve
sağlama toplamları [Paket içindeki ikililer](BINARIES.md) belgesinde belgelenmiştir.

Okumalar, veritabanını açmadan önce kenara kopyalar, canlı dosyaya asla dokunmaz ve
çalışan bir veritabanının bozuk olarak bildirebileceği paylaşımlı bellek dizinini asla
kopyalamaz.

## RCS sinyali

RCS'yi dürüstçe okumanın en zor yanı, bariz bayrakların yalan söylemesidir. Basit
"available" bayrağı, özellik bayrakları ve sağlama durumunun hepsi, RCS'nin kusursuz
çalıştığı bir hatta olumsuz okunabilir, çünkü bunlar önbelleklerdir ya da hat,
operatörün IMS ağı yerine Google'ın kendi arka ucunda (Jibe) çalışıyordur. VD Google,
gerçek sohbet yapılandırmasından ve sağlama motorundan tek bir **Bağlantı** kararı
hesaplar, bu, Android ve Google Messages sürümleri arasında doğru kalır ve yalan söyleyen
bayrakları, yanıltmadan bilgi vermeleri için önbelleklenmiş olarak açıkça etiketlenmiş
biçimde sunar. Her satırın ne anlama geldiği için [kullanıcı kılavuzuna](USER-GUIDE.md)
bakın.

## Dışa aktarma

Dışa aktarma, temizlenmiş bir JSON anlık görüntüsüdür. Herhangi bir şey yazılmadan önce
bir temizleyici çalışır: kimlik bilgisi gibi görünen anahtarları ve değerleri atar, uzun
rakam dizilerini karartır ve asla telefon numaranızı, mesaj içeriğini, kişi adlarını veya
ham yetenek bloblarını yaymaz. Tanılama bölümü yalnızca şema adlarını,
sayıları, boyutları, sürümleri ve RCS özellik bayraklarını taşır ve orada bile, bir ada gömülü kimlik başına
parmak izi varsa çökertilerek kaldırılır. Uygulama ve WebUI aynı şemayı üretir.

## VD Google'ın asla yapmadıkları

- Uygulama asla bir ağ izni beyan etmez. WebUI ağa yalnızca kendi imzalı güncellemelerini ve `curl` bulunmayan bir cihazda bu aracın imzalı bir kopyasını indirmek için bağlanır, asla verilerinizi göndermek için değil.
- Asla bir değeri uydurmaz, taklit etmez veya gizlemez.
- Asla bir Play Integrity kararı bildirmez, çünkü o karar cihazda değildir.
- Durumu yalnızca açık, onaylanmış ve yerel olarak günlüğe kaydedilmiş bir eylem
  aracılığıyla değiştirir.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
