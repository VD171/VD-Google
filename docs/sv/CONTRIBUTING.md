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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · Svenska · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Bidra

Tack för ditt intresse för VD Google. Bidrag är välkomna: översättningar, buggrapporter,
dokumentation och kod.

## Grundregler

- **VD Google läser sanningen och förfalskar aldrig något.** Bidrag måste bevara det. Ett
  verkligt negativt resultat förblir negativt, en inaktuell cache märks som cachad, ett
  saknat värde är Okänt. Mjuka inte upp en avläsning för att få den att se snyggare ut.
- **Integritet är absolut.** Appen deklarerar inga behörigheter och läser enbart på enheten.
  WebUI når nätverket för en enda sak, att hämta sina egna signerade uppdateringar och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget. Håll det så: lägg aldrig till en behörighet till appen, lägg
  aldrig till telemetri och skicka aldrig något om användaren bort från enheten.
- **Appen och WebUI är identiska.** Varje ändring av vad som visas, eller av den
  exporterade rapporten, måste landa i båda, med samma formuleringar. De får aldrig glida
  isär.
- **Etiketterna finns i båda, på 22 språk.** Varje sträng som användaren ser definieras för
  appen (`res/values*/strings.xml`) och WebUI (`webroot/lang/`). Om du lägger till eller
  ändrar en etikett, uppdatera alla språk.

## Översättningar

Översättningar är det enklaste och mest värdefulla bidraget. Readme-filen översätts per
språk (`README.<lang>.md`), app- och WebUI-strängarna per språk, och denna dokumentation
under `docs/<lang>/`. Håll terminologin konsekvent inom ett språk, matcha den befintliga
tonen och maskinöversätt aldrig en teknisk term du är osäker på.

## Rapportera en bugg

Öppna ett issue med din enhetsmodell, Android-version och, om det gäller en avläsning, en
**export** (den innehåller inga personuppgifter). Exportens diagnostikavsnitt är byggt för
just detta.

## Kod

- Bygg release, aldrig debug. Testa på en verklig, rootad enhet.
- Håll kommentarer borta från koden, namnen förklarar avsikten. Den enda rubriken är
  licensbannern överst i varje källfil.
- Matcha den befintliga stilen och håll ändringarna fokuserade.

## Licens

Genom att bidra godkänner du att ditt bidrag licensieras under projektets
**GNU AGPL-3.0-or-later**.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
