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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · Čeština · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Přispívání

Děkujeme za váš zájem o VD Google. Příspěvky jsou vítány: překlady, hlášení chyb,
dokumentace a kód.

## Základní pravidla

- **VD Google čte pravdu a nikdy nic nefalšuje.** Příspěvky to tak musí zachovat.
  Skutečné záporné zjištění zůstává záporné, zastaralá mezipaměť je označena jako uložená
  v mezipaměti, chybějící hodnota je Neznámé. Nezměkčujte čtení, aby vypadalo hezčeji.
- **Soukromí je absolutní.** Aplikace nedeklaruje žádná oprávnění a čte jen na zařízení.
  WebUI sahá na síť kvůli jediné věci, aby stáhlo vlastní podepsané aktualizace
  a na zařízení bez `curl` také podepsanou kopii tohoto nástroje. Ať to tak zůstane: nikdy nepřidávejte oprávnění do aplikace,
  nikdy nepřidávejte telemetrii a nikdy neodesílejte nic o uživateli mimo zařízení.
- **Aplikace a WebUI jsou identické.** Jakákoli změna toho, co se zobrazuje, nebo
  exportovaného reportu musí dopadnout do obou, se stejným zněním. Nesmějí se nikdy
  rozejít.
- **Popisky žijí na obou místech, ve 22 jazycích.** Každý řetězec viditelný uživateli je
  definován pro aplikaci (`res/values*/strings.xml`) a pro WebUI (`webroot/lang/`). Pokud
  přidáte nebo změníte popisek, aktualizujte všechny jazyky.

## Překlady

Překlady jsou nejsnazší a nejcennější příspěvek. Readme se překládá podle jazyka
(`README.<lang>.md`), řetězce aplikace a WebUI podle jazyka a tato dokumentace pod
`docs/<lang>/`. Udržujte terminologii v rámci jazyka konzistentní, držte se stávajícího
tónu a nikdy strojově nepřekládejte technický termín, kterým si nejste jisti.

## Hlášení chyby

Založte issue s modelem svého zařízení, verzí Androidu a (pokud jde o čtení) s
**exportem** (neobsahuje žádná osobní data). Diagnostická sekce exportu je stavěná přesně
k tomuto.

## Kód

- Sestavujte release, nikdy debug. Testujte na skutečném rootnutém zařízení.
- Komentáře v kódu nenechávejte, záměr vysvětlují názvy. Jediným hlavičkovým textem je
  banner licence na začátku každého zdrojového souboru.
- Držte se stávajícího stylu a udržujte změny soustředěné.

## Licence

Přispěním souhlasíte s tím, že váš příspěvek je licencován pod projektovou
**GNU AGPL-3.0-or-later**.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
