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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · Svenska · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Integritet

Integritet är inte en funktion i VD Google: det är hela poängen. Den här sidan anger exakt
vad appen gör och inte gör med dina data, i klara ordalag som du kan verifiera.

## Löftet

- **Ingen internetbehörighet ges.** Appens manifest deklarerar inga behörigheter alls:
  inte internet, inte lagring, inte kontakter, ingenting. Det finns inget att tillåta.
- **Ingenting du läser lagras, skickas eller överförs** utanför din enhet. WebUI-modulen kan hämta sina egna signerade uppdateringar och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget, men skickar inget om dig.
- Varje läsning sker **lokalt, via root**, och stannar på enheten.

## Varför det behöver root i stället för behörigheter

Tillståndet för RCS, Wallet och attestering som VD Google förklarar lever i skyddade,
endast system-åtkomliga områden av Android som vanliga appar inte kan se. VD Google läser
dem med root i stället för att be dig om breda behörigheter. Root är den smala, granskbara
vägen in, en hög med körtidsbehörigheter skulle vara den breda, läckande vägen. Appen
väljer den smala.

## Exporten saneras

När du exporterar en rapport sanerar VD Google den innan den skrivs:

- **Aldrig inkluderat:** ditt telefonnummer, någon autentiseringsuppgift, cookie eller
  token, meddelandeinnehåll, kontaktnamn eller råa kapacitetsblobbar.
- **Utelämnat eller maskerat:** nycklar och värden som ser ut som hemligheter utelämnas, och långa sifferföljder ersätts med en platshållare.
- **Diagnostik** innehåller endast struktur (schemanamn, antal, storlekar, versioner, RCS-funktionsflaggor). Varje
  per-identitet-fingeravtryck som råkar förekomma inuti ett namn kollapsas bort.

Rapporten är din. Appen skriver den dit du väljer, WebUI skriver den till din mapp Nedladdningar, den delas endast om du delar den, och den innehåller inget som identifierar dig.

## Åtgärder är uttryckliga och loggade

VD Google kan rensa Google Wallet / Google Pays cachade attesteringsresultat så att en framtida
omkontroll startar på nytt, vilket startar om Google Play-tjänster en kort stund. Varje åtgärd som ändrar tillstånd:

1. ber dig bekräfta först, och
2. skrivs till en lokal JSON-logg på enheten.

Ingen sådan åtgärd når någonsin nätverket, och ingenting den gör lämnar din telefon.

## Verifiera själv

Du behöver inte ta något av detta på tro:

- Källkoden är offentlig: <https://github.com/VD171/VD-Google>.
- Manifestet finns i källkoden, bekräfta att det inte deklarerar några behörigheter.
- WebUI:ns Content-Security-Policy finns i källkoden, bekräfta att den bara tillåter uppdateringsflödets källa och blockerar alla andra.
- De medföljande binärerna är dokumenterade med kontrollsummor i
  [Medföljande binärer](BINARIES.md).

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
