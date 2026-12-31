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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · Čeština · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Soukromí

Soukromí není funkce VD Google. Je to celý jeho smysl. Tato stránka přesně uvádí, co
aplikace s vašimi daty dělá a co ne, srozumitelně a ověřitelně.

## Slib

- **Nedává se žádné oprávnění k internetu.** Manifest aplikace nedeklaruje vůbec žádná
  oprávnění: ani internet, ani úložiště, ani kontakty, nic. Není co povolovat.
- **Nic z toho, co čtete, se neukládá, neodesílá ani nepřenáší** mimo vaše zařízení. Modul WebUI může stahovat vlastní podepsané aktualizace a na zařízení bez `curl` také podepsanou kopii tohoto nástroje pro stahování, ale neodesílá nic o vás.
- Každé čtení probíhá **lokálně, přes root**, a zůstává na zařízení.

## Proč potřebuje root místo oprávnění

Stav RCS, Wallet a atestací, který VD Google vysvětluje, žije v chráněných, systémových
oblastech Androidu, jež běžné aplikace nevidí. VD Google je čte rootem, místo aby vás
žádal o široká oprávnění. Root je úzká, auditovatelná cesta dovnitř, hromada runtime
oprávnění by byla ta široká, netěsná cesta. Aplikace volí tu úzkou.

## Export je očištěn

Když exportujete report, VD Google jej před zápisem očistí:

- **Nikdy nezahrnuje:** vaše telefonní číslo, žádné přihlašovací údaje, cookie ani token,
  obsah zpráv, jména kontaktů ani surové bloby schopností.
- **Vynechává nebo začerňuje:** klíče a hodnoty, které vypadají jako tajemství, se vynechají a dlouhé posloupnosti číslic se nahradí zástupným symbolem.
- **Diagnostika** nese jen strukturu (názvy schémat, počty, velikosti, verze, příznaky funkcí RCS). Jakýkoli
  otisk vázaný na konkrétní identitu, který se náhodou objeví uvnitř nějakého názvu, se
  sbalí pryč.

Report je váš. Aplikace jej zapisuje tam, kam zvolíte, WebUI jej zapisuje do vaší složky stažených souborů, sdílí se jen tehdy, když jej sdílíte vy, a
neobsahuje nic, co by vás identifikovalo.

## Akce jsou výslovné a logované

VD Google může vymazat uložený výsledek atestace Google Wallet / Google Pay, aby budoucí opakovaná
kontrola začala načisto, což krátce restartuje služby Google Play. Jakákoli akce, která mění stav:

1. vás nejprve požádá o potvrzení a
2. je zapsána do lokálního logu JSON na zařízení.

Žádná taková akce nikdy nedosáhne sítě a nic, co dělá, neopustí váš telefon.

## Ověřte si to sami

Nic z toho nemusíte brát jako samozřejmost:

- Zdrojový kód je veřejný: <https://github.com/VD171/VD-Google>.
- Manifest je ve zdrojovém kódu, ověřte, že nedeklaruje žádná oprávnění.
- Content-Security-Policy WebUI je ve zdrojovém kódu, ověřte, že povoluje jen původ aktualizačního kanálu a blokuje všechny ostatní.
- Přibalené binárky jsou zdokumentovány s kontrolními součty v
  [Přibalené binárky](BINARIES.md).

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
