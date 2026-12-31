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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · Türkçe · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Katkıda bulunma

VD Google'a gösterdiğiniz ilgi için teşekkürler. Katkılar memnuniyetle karşılanır:
çeviriler, hata raporları, belgeler ve kod.

## Temel kurallar

- **VD Google gerçeği okur ve asla hiçbir şeyi taklit etmez.** Katkılar bunu böyle
  tutmalıdır. Gerçek bir olumsuz, olumsuz kalır, eski bir önbellek, önbelleklenmiş olarak
  etiketlenir, eksik bir değer Unknown'dır. Bir okumayı daha hoş görünsün diye
  yumuşatmayın.
- **Gizlilik mutlaktır.** Uygulama hiçbir izin beyan etmez ve yalnızca cihaz üzerinde okur.
  WebUI ağa tek bir şey için ulaşır, kendi imzalı güncellemelerini ve
  `curl` bulunmayan bir cihazda bu aracın imzalı bir kopyasını getirmek için. Böyle tutun: uygulamaya asla bir izin eklemeyin, asla telemetri
  eklemeyin ve kullanıcı hakkında hiçbir şeyi asla cihazdan dışarı göndermeyin.
- **Uygulama ve WebUI aynıdır.** Gösterilen şeye ya da dışa aktarılan rapora yapılan
  herhangi bir değişiklik, aynı ifadelerle her ikisinde de yer almalıdır. Asla ayrışmamalıdırlar.
- **Etiketler her ikisinde de, 22 dilde yaşar.** Kullanıcıya görünen her dize, uygulama
  (`res/values*/strings.xml`) ve WebUI (`webroot/lang/`) için tanımlanır. Bir etiket
  ekler veya değiştirirseniz, tüm dilleri güncelleyin.

## Çeviriler

Çeviriler en kolay ve en değerli katkıdır. Benioku dosyası dile göre çevrilir
(`README.<lang>.md`), uygulama ve WebUI dizeleri dile göre çevrilir ve bu belgeler
`docs/<lang>/` altında çevrilir. Bir dil içinde terminolojiyi tutarlı tutun, mevcut tona
uyun ve emin olmadığınız bir teknik terimi asla makineyle çevirmeyin.

## Bir hatayı bildirme

Cihaz modelinizi, Android sürümünüzü ve (eğer bir okumayla ilgiliyse) bir **dışa
aktarma** (export) içeren bir sorun (issue) açın (hiçbir kişisel veri içermez). Dışa
aktarmanın tanılama bölümü tam da bunun için yapılmıştır.

## Kod

- Her zaman release derleyin, asla debug değil. Gerçek, root'lanmış bir cihazda test edin.
- Yorumları koddan uzak tutun, adlar niyeti açıklar. Tek başlık, her kaynak dosyanın
  tepesindeki lisans afişidir.
- Mevcut stile uyun ve değişiklikleri odaklı tutun.

## Lisans

Katkıda bulunarak, katkınızın projenin **GNU AGPL-3.0-or-later** lisansı altında
lisanslandığını kabul etmiş olursunuz.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
