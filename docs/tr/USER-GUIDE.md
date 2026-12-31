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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · Türkçe · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# VD Google kullanıcı kılavuzu

VD Google'ın dostça ve eksiksiz bir tanıtımı: neyi gösterdiği, her satırın ne anlama
geldiği ve cihazınızı dürüstçe nasıl okuyacağınız. VD Google, RCS, Google Wallet / Google Pay ve
uygulamaların istediği Play Integrity tasdiklerinin durumunu okur ve her maddeyi
sade sözcüklerle açıklar. Yalnızca cihazınızda okur ve siz istemedikçe hiçbir şeyi asla değiştirmez.

## İçindekiler

- [1. VD Google nedir](#1-vd-google-nedir)
- [2. Ne değildir](#2-ne-değildir)
- [3. Gereksinimler](#3-gereksinimler)
- [4. Uygulama veya WebUI](#4-uygulama-veya-webui)
- [5. Kurulum ve ilk çalıştırma](#5-kurulum-ve-ilk-çalıştırma)
- [6. Sekmeler](#6-sekmeler)
  - [6.1 Hakkında](#61-hakkında)
  - [6.2 RCS](#62-rcs)
  - [6.3 Cüzdan](#63-cüzdan)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Tasdikler](#65-tasdikler)
  - [6.6 Güncellemeler](#66-güncellemeler)
- [7. Raporunuzu dışa aktarın](#7-raporunuzu-dışa-aktarın)
- [8. Durumu değiştiren eylemler](#8-durumu-değiştiren-eylemler)
- [9. Dil ve tema](#9-dil-ve-tema)
- [10. Sık sorulan sorular](#10-sık-sorulan-sorular)

## 1. VD Google nedir

VD Google bir okuyucudur. Google'ın kendi uygulamalarının cihazınızda üç şey hakkında
zaten sakladığı bilgilere bakar ve gerçekten anlamanız için her birini açıklar:

- **RCS**: modern sohbetin hattınızda gerçekten çalışıp çalışmadığı, kimlerle sohbet
  edebileceğiniz ve Google Messages'taki Gemini'nin hazır olup olmadığı.
- **Google Wallet / Google Pay**: hangi ödeme uygulamasına sahip olduğunuz ve cihazınızın
  temassız ödemeler için kurulup kurulmadığı, tasdik edilip edilmediği ve izin listesinde olup olmadığı.
- **Play Integrity tasdikleri**: hangi uygulamaların Android'den cihazınızın gerçek
  olduğunu kanıtlamasını istediği ve Google'ın şu anda onu belgeleyip belgelemediği.

Her şey yerel olarak, root aracılığıyla okunur ve bir açıklamayla gösterilir. Hiçbir
değer uydurulmaz: cihaz bir yanıt tutmadığında, VD Google tahmin etmek yerine "Bilinmiyor"
der.

## 2. Ne değildir

**VD Google bir bütünlük denetleyicisi (integrity checker) değildir.** Herhangi bir basic
/ device / strong kararı çalıştırmaz veya bildirmez. O sonuç yalnızca bir uygulamanın
kendi sunucusuna gönderdiği şifreli jetonun içinde yaşar ve cihazda asla saklanmaz, bu
yüzden hiçbir dürüst okuyucu onu gösteremez. "Play Integrity kararınızı" yerel olarak
gösterdiğini iddia eden araçlar, size gerçek yanıtı değil, önbelleklenmiş bir tahmini ya
da kendi yaptıkları bir isteği gösteriyordur.

VD Google ayrıca hiçbir şeyi taklit etmez, gizlemez veya sahtelemez. Gerçeği okur. Bir
değer size yanlış görünüyorsa, bu kılavuzun amacı gerçeğin neden öyle göründüğünü
açıklamaktır.

## 3. Gereksinimler

- **Android 8.0 (API 26) veya daha yenisi.**
- **Root.** VD Google'ın okuduğu veriler, Android'in yalnızca root ile erişilebilen,
  korumalı, yalnızca sisteme özel alanlarında yaşar. Herhangi bir modern root çözümü
  çalışır: KernelSU, KernelSU Next, APatch veya Magisk.
- **Sıfır telemetri.** Uygulama hiçbir izin beyan etmez. WebUI ağa yalnızca kendi imzalı güncellemelerini ve `curl` bulunmayan bir cihazda bu aracın imzalı bir kopyasını indirmek için erişir, asla verilerinizi göndermek için değil.

## 4. Uygulama veya WebUI

VD Google iki şekilde gelir ve ikisi de tam olarak aynı bilgileri gösterir:

- **Uygulama (APK).** Kurduğunuz ve açtığınız normal bir Android uygulaması. Herhangi bir
  root uygulaması gibi, ilk seferde root ister.
- **WebUI modülü (ZIP).** Root yöneticinizde (KernelSU, APatch veya Magisk) flaşlayın ve
  oradan açın. Hiçbir şey uygulama olarak kurulmaz, root yöneticinizin WebUI'si içinde
  çalışır.

Hangisini tercih ederseniz onu seçin. Ekranlar, ifadeler ve dışa aktarılan rapor ikisi
arasında aynıdır. WebUI modülü, uygulamanın ihtiyaç duymadığı bir ekran ekler: modülün
kendisini güncel tutan bir **Güncellemeler** sekmesi (uygulama, kurulu herhangi bir
uygulama gibi güncellenir). Bkz. [6.6 Güncellemeler](#66-güncellemeler).

## 5. Kurulum ve ilk çalıştırma

**Uygulama:** APK'yi kurun ve açın. İlk seferde, root yöneticiniz sorduğunda root'u
verin. Root'u reddeder veya kapatırsanız, VD Google root'un neden gerekli olduğunu
açıklayan bir ekran gösterir ve tekrar denemeyi önerir.

**WebUI:** ZIP'i root yöneticinizde bir modül olarak flaşlayın, ardından modülün WebUI'sini
yöneticiden açın. Her sekme, siz onu açtığınızda verilerini okur.

Uygulamada, ilk açılışta dilinizi seçebilir ve daha sonra üstteki dişli simgesinden değiştirebilirsiniz. WebUI sistem dilinize uyar, dili de Hakkında sekmesinden değiştirebilirsiniz.

## 6. Sekmeler

Beş okuma sekmesi vardır, uygulamada alt kısımda, WebUI'de ise üst kısımda yer alırlar: Hakkında, DroidGuard, RCS, Cüzdan ve Tasdikler.
İlk olarak Hakkında açılır. WebUI modülü, kendi kendini güncellemesi için altıncı bir
sekme, Güncellemeler, ekler.

### 6.1 Hakkında

Uygulamanın ne olduğu, gizlilik sözü, sürüm ve bağlantılar. Gizlilik bölümünü bir kez
okuyun: uygulamanın tüm amacı budur.

### 6.2 RCS

Bu en zengin sekmedir. Zaman damgaları, bölge etiketiyle birlikte her zaman cihazınızın
saat diliminde gösterilir.

- **Bağlantı**: gerçeği söyleyen tek satır. Gerçek sohbet yapılandırmasından ve
  sağlama motorundan hesaplanır, bu yüzden eski bayrakların yalan söylediği yeni
  Android'de bile, RCS hattınızda gerçekten çalışırken Bağlı der. **Şüphe
  duyduğunuzda bu satıra güvenin.**
- **Operatör**: hattınız için mobil operatör (ad ve MCC/MNC), çift SIM'li telefonlarda
  veri SIM'inizden alınır.
- **Uygunluk bayrağı (önbellekte)**: mesajlaşma uygulamasının kendi numaranız için tuttuğu
  önbelleklenmiş bir bayrak. RCS zaten çalışmaya başladıktan sonra güncelliğini
  yitirebilir, bu yüzden buradaki bir "Hayır", RCS'nin kapalı olduğu anlamına gelmez.
  Yukarıdaki Bağlantı satırına güvenin.
- **RCS numaranız**: RCS için kayıtlı numara, varsayılan olarak maskelenir. Görmek
  için göz simgesine (WebUI'de **Göster**) dokunun.
- **Sağlama durumu (önbellekte)** ve **Yapılandırma sürümü**: mesajlaşma uygulamasının
  tuttuğu dahili değerler. RCS çalışırken bile 0 gösterebilirler. Aşağıdaki operatör ve
  Google'ın arka ucu notuna bakın.
- **RCS destekleyen kişiler**: kişilerinizden kaçının şu anda RCS sohbetini desteklediğinin
  bilindiği.
- **Özellik bayrağı (önbellekte)**: mesajlaşma uygulamasının RCS özelliğinin açık olup
  olmadığı, önbelleklenmiş olduğundan geride kalabilir.
- **Operatör yetkisi**, **Mevcudiyet (UCE)**, **IMS hizmeti mevcut**: bunlar
  *operatörün* RCS yolunu (operatörün IMS ağı) tanımlar. RCS'niz operatörünüz yerine
  Google'ın kendi arka ucu üzerinden çalıştığında, buradaki bir "Hayır" normaldir.
  Aşağıya bakın.
- **Gemini**: Google Messages'taki Gemini'nin hazır olup olmadığı: **Magic Compose**
  (Gemini'nin yazma yardımı), **AICore** (Gemini Nano'yu çalıştıran cihaz üzerindeki
  motor) ve RCS üzerinden sunulan ve bu yüzden bağlı bir RCS gerektiren **Gemini sohbeti**.
- **Zaman damgaları**: sağlama, eşitleme, son mesaj, jeton süresi ve dahası.

**Operatör RCS'si ve Google'ın arka ucu.** RCS'nin telefonunuza ulaşmasının iki yolu
vardır. Biri *operatörünüzün* IMS ağı üzerinden RCS'si, diğeri operatörden bağımsız
olarak, üstten çalışan *Google'ın kendi arka ucudur* (Jibe). RCS'niz Google'ın arka ucu
üzerinden çalışıyorsa (çoğu insanda olduğu gibi) o zaman operatör tarafı satırlar
(operatör yetkisi, mevcudiyet/UCE, IMS hizmeti, yapılandırma sürümü) gerçekten "Hayır"
ya da "0" olur ve bu doğrudur, eski bir önbellek değildir. RCS'niz bu şekilde yıllardır
çalışıyor olabilir. Çalıştığını size söyleyen şey Bağlantı satırıdır.

### 6.3 Cüzdan

- **Cihaz tasdikli**: Google'ın bu cihazı ödeme kartlarını tutacak kadar gerçek ve
  güvenli bulup bulmadığı. Bu, Google'ın bu cihazda sakladığı son sonuçtur, bu yüzden
  Google yeniden denetleyene kadar Wallet uygulamasının gerisinde kalabilir. Kaydedilen
  sonuç eksikse, VD Google yanıltıcı bir "Hayır" yerine **Bilinmiyor** gösterir.
- **Son kontrol**: o güvenlik denetiminin en son ne zaman tamamlandığı.
- **Google Cüzdan yüklü**, **Google Pay yüklü**: hangi ödeme uygulamasına sahip
  olduğunuz. Google, ödemeleri ülkeye göre Google Wallet ve Google Pay arasında paylaştırır,
  dolayısıyla birine, diğerine veya her ikisine sahip olabilirsiniz.
- **Google Pay engellendi**: Google Pay'in bu cihazı engellerken kaydettiği neden.
  `ROOTED_DEVICE`, cihazı root'lu saydığı anlamına gelir. "-" kayıtlı bir engel olmadığı
  anlamına gelir, cihazın onaylandığı anlamına gelmez.
- **Google Pay engellenme tarihi**: Google Pay'in engeli kaydettiği zaman. Yeniden denetlemeden doğrudan engel ekranına dönebilir, bu yüzden sonradan yapılan bir düzeltme görünmeyebilir. Google Pay verilerini temizlemek yeniden denetlemesini sağlar, ancak uygulamadaki oturumunuzu kapatır. Bu denetim Cüzdan denetiminden ayrıdır: cihaz onaylanmış olsa bile engellenmiş olabilir.
- **Hızlı Erişim Cüzdanı**: Android'in kendi cüzdan kısayolunun, yani kilit ekranındaki ve güç menüsündeki kısayolun mevcut olup olmadığı. Yukarıdaki iki uygulamadan ayrıdır.
- **Ödemeler için izin listesinde**: Google'ın şu anda bu cihazın ödeme kartı eklemesine veya
  kullanmasına izin verip vermediği ve isteyen uygulamalardan kaçına izin verildiğinin
  sayısı. Google'ın bu cihazda önbelleğe aldığı uygulama bazlı ödeme kararlarından
  türetilir, bu yüzden bir uygulama isteyene kadar **Bilinmiyor** olur.
- **NFC donanımı**, **Cüzdan hizmeti**, **Dokunarak öde**, **Ekran kilidi kabul edildi**,
  **Hiç kart eklendi mi**: temassız ödemeyi mümkün kılan parçalar.

### 6.4 DroidGuard

- **Play Protect sertifikalı**: Google Play'in cihazınızı belgelenmiş olarak tanıyıp
  tanımadığı (Play Store'da gösterilen belgelendirme).
- **Tasdik önbelleği**: cihazınızın önbelleğe aldığı Play Integrity ve DroidGuard
  tasdikleri, her biri ne zaman süresinin dolacağıyla birlikte.

### 6.5 Tasdikler

Cihazınızda hangi uygulamaların Play Integrity istediğinin geçmişi: simge, ad, en son ne
zaman istedikleri ve geçerli pencerede kaç istek yaptıkları. Bu, belirli bir uygulamanın bütünlüğü kontrol edip
etmediğini anlamanızı sağlar. Uygulama adına veya pakete göre filtrelemek için arama
kutusunu kullanın.

### 6.6 Güncellemeler

*Yalnızca WebUI modülü.* VD Google, modülü Güncellemeler sekmesinden güncel tutar. Yeni,
imzalı bir sürüm olup olmadığını denetler ve onu yerinde, artımlı olarak uygular, yalnızca
değişen dosyaları indirir ve iptal edebileceğiniz bir ilerleme gösterir. Otomatik güncellemeler varsayılan olarak açıktır: modül, cihaz başlatıldığında ve WebUI'yi açtığınızda güncellemeleri denetler ve bulduğunu uygular. İkisini de bu sekmeden kapatabilirsiniz. Bu, VD Google'ın ağı kullanan tek parçasıdır ve
yalnızca kendi imzalı güncellemelerini (ve `curl` bulunmayan bir cihazda bu indirme aracının imzalı bir kopyasını) alır, sizinle ilgili asla hiçbir şey göndermez.
Uygulamada (APK) böyle bir sekme yoktur, bu yüzden onu kurulu herhangi bir uygulama gibi
güncellersiniz.

## 7. Raporunuzu dışa aktarın

Dışa aktarma, Wallet tasdik sonucu dahil cihaz, RCS ve Wallet durumunuzu içeren bir **JSON** raporu yazar. Tasdikler sekmesindeki uygulamalar ve Play Protect sertifikası raporda yer almaz. Uygulamada kaydetme simgesi onu seçtiğiniz bir dosyaya yazar, paylaşma simgesi ise başka bir uygulamaya gönderir. WebUI'de dışa aktarma simgesi onu `Download/VDGoogle/` içine kaydeder. Rapor **hiçbir telefon
numarası, hiçbir kimlik bilgisi ve hiçbir kişisel içerik** içermez: yazılmadan önce
temizlenir. Ayrıca, cihaza özgü sorunları gidermeye yardımcı olan bir
**tanılama** bölümü de içerir (şema adları, sayılar, sürümler ve RCS özellik bayrakları, asla verileriniz değil).
Uygulama ve WebUI aynı raporu yazar.

## 8. Durumu değiştiren eylemler

VD Google çoğunlukla yalnızca okuma yapar, ancak bir **temizleme eylemi** gerçekleştirebilir:
Google Wallet / Google Pay'in önbelleklenmiş tasdik sonucunu temizlemek, bu da gelecekteki bir
yeniden denetimin sıfırdan başlamasını sağlar. Eylem çalışırken Google Play hizmetleri kısa süreliğine yeniden başlar. Durumu değiştiren her eylem önce
onaylamanızı ister ve cihazdaki yerel bir JSON günlüğüne yazılır. Hiçbir şey telefonunuzdan
çıkmaz.

## 9. Dil ve tema

VD Google 22 dil konuşur. Uygulamada, ilk çalıştırmada dilinizi seçin veya dişli simgesinden (root reddedildi ekranında da mevcuttur) istediğiniz zaman değiştirin. WebUI'de dili, arayüz ölçeği kaydırıcısının da bulunduğu Hakkında sekmesinden değiştirin. Parlaklık simgesi açık ve koyu arasında geçiş yapar, WebUI'de sistem temasına da uyabilir.

## 10. Sık sorulan sorular

**RCS Bağlı diyor ama birkaç satır Hayır veya 0 diyor. Neden?** Çünkü RCS'niz
operatörünüz üzerinden değil, Google'ın kendi arka ucu üzerinden çalışıyor. Operatör
tarafı satırlar doğru biçimde olumsuzdur. [6.2 RCS](#62-rcs) bölümüne bakın.

**Cihaz tasdikli, Bilinmiyor diyor.** Önbelleklenmiş Wallet sonucu cihazınızda eksik. Bu
dürüstçedir: VD Google destekleyemeyeceği bir "Hayır" göstermez.

**Play Integrity kararım nerede?** Cihazınızda değil.
[2. Ne değildir](#2-ne-değildir) bölümüne bakın.

**Root olmadan çalışır mı?** Hayır. Veriler yalnızca sisteme özel alanlarda yaşar.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
