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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · Nederlands · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# AI-agents

VD Google maakt van Googles eigen registraties op het apparaat iets dat een **AI-agent in één stap kan lezen**. In plaats van meerdere Google-apps en databases te openen en naar hun betekenis te raden, leest een agent één gestructureerde **export** en weet precies wat het apparaat meldt over RCS en Google Wallet / Google Pay.

Deze pagina werkt het idee uit het README verder uit.

## De export

Zowel de app als de WebUI produceren dezelfde JSON-export:

- **App**: de actie **Exporteren** deelt of bewaart het rapport.
- **WebUI**: de actie **Exporteren** schrijft het naar `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Beide hebben hetzelfde schema, omdat de app en de WebUI identiek worden gehouden. Er wordt niets ergens naartoe gestuurd: de export wordt op het apparaat geschreven en blijft daar.

## Wat erin staat

De export is één JSON-object met deze sleutels op het hoogste niveau:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: wat het rapport heeft gemaakt, vanaf welke interface (app of WebUI), de schemaversie, en wanneer, in de gelabelde tijdzone van het apparaat.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: de belangrijkste oordelen als een simpele true of false, of null wanneer het apparaat geen antwoord geeft, zodat een agent het antwoord leest zonder het uit de details hieronder af te leiden.
- `device`: fabrikant, model, Android-versie en SDK-niveau.
- `rcs`: beschikbaarheid, status, configuratieversie, geschikte contacten, provider-toegang, aanwezigheid (UCE) en de bijbehorende tijdstempels.
- `wallet`: welke betaalapp is geïnstalleerd (Google Wallet en Google Pay), betalingsattestatie, de samenvatting van de betaaltoelatingslijst (hoeveel apps die Google om een betaaloordeel op dit toestel vroegen werden toegestaan), NFC-hardware, de tap-to-pay-status, acceptatie van de schermvergrendeling en of er ooit een kaart is toegevoegd. Ook de reden die Google Pay heeft opgeslagen als het het apparaat heeft geblokkeerd, wordt getoond.
- `diagnostics`: een zelftestsectie, gemaakt voor bugrapporten.

De export bevat **geen persoonsgegevens**: geen telefoonnummer, geen inloggegevens, geen berichtinhoud, geen contactnaam. Elke waarde is de eerlijke meting: een echt nee blijft `false` en een ontbrekende waarde is `null`. `available`, `state` en `featureEnabled` zijn vlaggen die Google cachet en die kunnen achterlopen, dus vertrouw op `rcsConnected`.

## Alleen-lezen, met één gelogde actie

VD Google leest. De enige uitzondering is een opschoonactie (het in de cache opgeslagen attestatieresultaat van Google Wallet / Google Pay wissen om een hercontrole af te dwingen). Elke actie die de staat wijzigt vraagt om een bevestiging op het apparaat en wordt naar een lokaal JSON-actielogboek geschreven. Een agent die de WebUI aanstuurt ziet dezelfde bevestiging en hetzelfde logboek, er is geen verborgen, niet-gelogd pad.

## Een bestand, geen netwerkdienst

VD Google biedt geen netwerk-API en geen socket voor je gegevens: de app declareert helemaal geen permissies, en de WebUI benadert het netwerk alleen voor zijn eigen ondertekende updates en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma. Een agent gebruikt het **exportbestand**, het roept geen service aan. Dat is de privacygarantie, ook bij automatisering behouden.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
