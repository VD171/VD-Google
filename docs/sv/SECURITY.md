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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · Svenska · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# Säkerhetspolicy

VD Google är ett integritetsverktyg. Det körs som root och läser känsligt tillstånd, så
säkerhetsrapporter tas på allvar.

## Rapportera en sårbarhet

Rapportera säkerhetsproblem **privat**, inte i ett offentligt issue:

- E-posta **vd.priv8@pm.me**.
- Beskriv problemet, den berörda versionen och hur man reproducerar det.
- Om det gäller dataexponering, beskriv problemklassen, du behöver inte bifoga en
  fungerande exploit.

Du får ett svar så snart som möjligt. Ge ett rimligt tidsfönster för att åtgärda problemet
innan något offentliggörande.

## Vad som räknas som ett säkerhetsproblem

På grund av vad VD Google lovar är dessa särskilt viktiga:

- Allt som skulle få appen att nå nätverket, eller skicka någon data från enheten.
- Allt som skulle läcka personuppgifter in i en **export** (ett telefonnummer, en
  autentiseringsuppgift, meddelandeinnehåll, ett kontaktnamn eller ett
  per-identitet-fingeravtryck).
- Allt som låter den enda sanerande åtgärden ändra tillstånd utan bekräftelse eller utan
  att loggas.

## Vad som inte är ett säkerhetsproblem

- En avläsning som ser "fel" ut men är den ärliga sanningen (till exempel att RCS-rader på
  operatörssidan läser Nej medan RCS körs på Googles backend). Se
  [användarguiden](USER-GUIDE.md).
- Avsaknaden av ett Play Integrity-utlåtande. Det utlåtandet finns inte på enheten och VD
  Google kommer inte att hitta på det.

## Versioner som stöds

Endast den senast släppta versionen stöds. Reproducera på den senaste builden innan du
rapporterar.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
