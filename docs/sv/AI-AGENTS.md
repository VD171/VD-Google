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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · Svenska · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# AI-agenter

VD Google gör Googles egna registreringar på enheten till något som en **AI-agent kan läsa i ett enda steg**. I stället för att öppna flera Google-appar och databaser och gissa deras betydelse läser en agent en enda strukturerad **export** och vet exakt vad enheten rapporterar om RCS och Google Wallet / Google Pay.

Den här sidan utvecklar idén som presenteras i README.

## Exporten

Både appen och WebUI skapar samma JSON-export:

- **App**: åtgärden **Exportera** delar eller sparar rapporten.
- **WebUI**: åtgärden **Exportera** skriver den till `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Båda har samma schema, eftersom appen och WebUI hålls identiska. Inget skickas någonstans: exporten skrivs på enheten och stannar där.

## Vad den innehåller

Exporten är ett enda JSON-objekt med dessa nycklar på översta nivån:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: vad som skapade rapporten, från vilken yta (app eller WebUI), schemaversionen och när, i enhetens märkta tidszon.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: de huvudsakliga utslagen som ett enkelt true eller false, eller null när enheten inte ger något svar, så att en agent läser svaret utan att härleda det från detaljerna nedan.
- `device`: tillverkare, modell, Android-version och SDK-nivå.
- `rcs`: tillgänglighet, tillstånd, konfigurationsversion, kompatibla kontakter, operatörsbehörighet, närvaro (UCE) och de relaterade tidsstämplarna.
- `wallet`: vilken betalapp som är installerad (Google Wallet och Google Pay), betalningsattestering, sammanfattningen av betalningstillåtelselistan (hur många appar som bad Google om ett betalningsutslag på den här enheten som tilläts), NFC-hårdvara, tap-to-pay-tillståndet, godkännande av skärmlås och om ett kort någonsin har lagts till. Orsaken som Google Pay sparade om appen blockerade enheten visas också.
- `diagnostics`: en självtestsektion, byggd för felrapporter.

Exporten innehåller **inga personuppgifter**: inget telefonnummer, inga autentiseringsuppgifter, inget meddelandeinnehåll, inget kontaktnamn. Varje värde är den ärliga avläsningen: ett verkligt nej förblir `false` och ett saknat värde är `null`. `available`, `state` och `featureEnabled` är flaggor som Google cachar och som kan släpa efter, så lita på `rcsConnected`.

## Endast läsning, med en loggad åtgärd

VD Google läser. Det enda undantaget är en saneringsåtgärd (att rensa Google Wallet / Google Pays cachade attesteringsresultat för att tvinga fram en ny kontroll). Varje åtgärd som ändrar tillstånd ber om en bekräftelse på enheten och skrivs till en lokal JSON-åtgärdslogg. En agent som styr WebUI ser samma bekräftelse och samma logg, det finns ingen dold, ologgad väg.

## En fil, inte en nätverkstjänst

VD Google exponerar inget nätverks-API och ingen socket för dina data: appen deklarerar inga behörigheter alls, och WebUI når nätverket bara för sina egna signerade uppdateringar och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget. En agent använder **exportfilen**, den anropar ingen tjänst. Det är integritetsgarantin, bevarad även vid automatisering.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
