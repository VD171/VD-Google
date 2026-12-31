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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · Čeština · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# AI agenti

VD Google promění vlastní záznamy Googlu v zařízení v něco, co **agent s AI přečte v jediném kroku**. Místo otevírání několika aplikací a databází Googlu a hádání jejich významu přečte agent jediný strukturovaný **export** a přesně ví, co zařízení hlásí o RCS a Google Wallet / Google Pay.

Tato stránka rozvíjí myšlenku představenou v README.

## Export

Jak aplikace, tak WebUI vytvářejí stejný export JSON:

- **Aplikace**: akce **Exportovat** sdílí nebo uloží report.
- **WebUI**: akce **Exportovat** jej zapíše do `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Oba mají stejné schéma, protože aplikace a WebUI jsou udržovány identické. Nic se nikam neodesílá: export se zapíše do zařízení a zůstane v něm.

## Co obsahuje

Export je jediný objekt JSON s těmito klíči nejvyšší úrovně:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: co report vytvořilo, z jakého rozhraní (aplikace nebo WebUI), verze schématu a kdy, v označeném časovém pásmu zařízení.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: hlavní verdikty jako prosté true nebo false, nebo null, když zařízení nedává odpověď, aby agent přečetl odpověď, aniž by ji odvozoval z detailů níže.
- `device`: výrobce, model, verze Androidu a úroveň SDK.
- `rcs`: dostupnost, stav, verze konfigurace, kompatibilní kontakty, oprávnění operátora, přítomnost (UCE) a související časové značky.
- `wallet`: která platební aplikace je nainstalována (Google Wallet a Google Pay), atestace plateb, souhrn seznamu povolených pro platby (kolik aplikací, které požádaly Google o platební verdikt na tomto zařízení, bylo povoleno), hardware NFC, stav bezkontaktní platby, přijetí zámku obrazovky a zda byla někdy přidána karta. Ukazuje také důvod, který aplikace Google Pay uložila, pokud zařízení zablokovala.
- `diagnostics`: sekce vlastní kontroly, určená pro hlášení chyb.

Export neobsahuje **žádné osobní údaje**: žádné telefonní číslo, žádné přihlašovací údaje, žádný obsah zpráv, žádné jméno kontaktu. Každá hodnota je poctivé čtení: skutečná záporná hodnota zůstává `false` a chybějící hodnota je `null`. `available`, `state` a `featureEnabled` jsou příznaky, které Google ukládá do mezipaměti a které se mohou zpožďovat, proto věřte `rcsConnected`.

## Jen pro čtení, s jednou zaznamenanou akcí

VD Google čte. Jedinou výjimkou je sanitizační akce (vymazání výsledku atestace uloženého v mezipaměti Google Wallet / Google Pay, aby se vynutila nová kontrola). Každá akce měnící stav vyžaduje potvrzení v zařízení a zapisuje se do místního protokolu akcí ve formátu JSON. Agent ovládající WebUI vidí stejné potvrzení a stejný protokol, neexistuje žádná skrytá ani nezaznamenaná cesta.

## Soubor, nikoli síťová služba

VD Google nevystavuje žádné síťové API ani socket pro vaše data: aplikace nedeklaruje vůbec žádná oprávnění a WebUI přistupuje k síti jen pro vlastní podepsané aktualizace a na zařízení bez `curl` také pro podepsanou kopii tohoto nástroje. Agent konzumuje **soubor exportu**, nevolá žádnou službu. To je záruka soukromí, zachovaná i při automatizaci.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
