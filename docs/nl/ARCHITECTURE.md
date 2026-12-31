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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · Nederlands · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Architectuur

Hoe VD Google is gebouwd en waarom. Deze pagina legt het ontwerp en de principes uit. Ze
somt niet de exacte bestanden, tabellen of query's op die elke lezer gebruikt. Dat leeft
alleen in de broncode, met opzet, zodat de app en de documentatie nooit kunnen afglijden
naar een handleiding voor iemand die dezelfde waarden wil vervalsen.

## Ontwerpdoelen

1. **Lees de waarheid.** Toon wat Googles eigen apps al hebben vastgelegd, leg het uit, en
   verzin nooit een waarde. Als het toestel geen antwoord heeft, zeg Onbekend.
2. **Geen telemetrie.** De app declareert helemaal geen permissies, en niets van wat je leest wordt ooit ergens naartoe gestuurd. De WebUI-module benadert het netwerk alleen om zijn eigen ondertekende updates en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma op te halen. Zijn Content-Security-Policy staat alleen die oorsprong toe en blokkeert alle andere.
3. **Eén gedrag, twee gezichten.** De app en de WebUI-module worden gelijk
   gehouden: dezelfde signalen, dezelfde bewoordingen, hetzelfde geëxporteerde rapport.
4. **Eerlijk boven vleiend.** Een echte negatief wordt als negatief getoond, een verouderde
   cache wordt als gecachet gelabeld, een ontbrekende waarde is Onbekend. Detectie wordt
   nooit afgezwakt om er mooier uit te zien.

## De twee gezichten

- **De app** is Kotlin met Jetpack Compose (Material 3). Ze krijgt root via de libsu
  `RootService`, gestart door een kleine native helper die het rechtstreeks aan KernelSU vraagt en anders de `su` van je root-manager gebruikt, en ze leest binnen die
  bevoorrechte service.
- **De WebUI-module** is een kleine HTML/JS-webroot die door je root-manager (KernelSU,
  APatch of Magisk) wordt geserveerd. Ze voert dezelfde leesbewerkingen uit via de
  root-brug van de manager. Een strikt Content-Security-Policy staat alleen de oorsprong van de update-feed toe en blokkeert alle andere, zodat de pagina je gegevens niet naar buiten kan sturen.

Beide bevatten dezelfde strings in 22 talen, gespiegeld tussen de app en de WebUI, zodat een label op beide gezichten hetzelfde luidt.

## Databases lezen: de meegeleverde sqlite3

Een deel van de status die VD Google leest, leeft in SQLite-databases die aan Googles apps
toebehoren. Android levert zijn eigen SQLite, maar de framework-SQLite is onbetrouwbaar
voor het openen van de opzij gekopieerde database van een andere app: op sommige
fabrikant-ROM's faalt ze voor *elke* database en geeft niets terug. Om op elk toestel op
dezelfde manier te lezen, levert VD Google zijn eigen `sqlite3`-binary mee (arm64, arm32, x86_64 en
x86) en voert de query's er als root doorheen uit. De app en de WebUI gebruiken de
identieke binary, zodat ze altijd dezelfde engine en hetzelfde resultaat lezen. De
herkomst en checksums van die binary zijn gedocumenteerd in
[Meegeleverde binaries](BINARIES.md).

Leesbewerkingen kopiëren de database eerst opzij voordat ze hem openen, raken nooit het
live bestand aan, en kopiëren nooit de gedeelde-geheugenindex, die een draaiende database
als beschadigd kan rapporteren.

## Het RCS-signaal

Het moeilijkste aan het eerlijk lezen van RCS is dat de voor de hand liggende vlaggen
liegen. De eenvoudige "available"-vlag, de feature-vlaggen en de provisioning-status kunnen
allemaal negatief lezen op een lijn waar RCS perfect werkt, omdat het caches zijn of omdat
de lijn op Googles eigen backend (Jibe) draait in plaats van op het IMS-netwerk van de
provider. VD Google berekent één **Verbinding**-oordeel uit de echte chatconfiguratie en de
provisioning-engine, dat correct blijft over Android- en Google Messages-versies heen, en
presenteert de liegende vlaggen duidelijk gelabeld als gecachet, zodat ze informeren zonder
te misleiden. Zie de [gebruikershandleiding](USER-GUIDE.md) voor wat elke regel betekent.

## De export

De export is een opgeschoonde JSON-momentopname. Een opschoner draait voordat er iets wordt
weggeschreven: hij verwijdert sleutels en waarden die op inloggegevens lijken, maskeert lange cijferreeksen, en zendt nooit je telefoonnummer, berichtinhoud, contactnamen of ruwe
capability-blobs uit. De diagnostiek-sectie bevat alleen schemanamen, aantallen,
groottes, versies en RCS-featureflags, en zelfs daar wordt elke per-identiteit-vingerafdruk die in een naam
is ingebed, weggevouwen. De app en de WebUI produceren hetzelfde schema.

## Wat VD Google nooit doet

- De app declareert nooit een netwerkpermissie. De WebUI benadert het netwerk alleen om zijn eigen ondertekende updates en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma op te halen, nooit om je gegevens te versturen.
- Ze verzint, spooft of verbergt nooit een waarde.
- Ze rapporteert nooit een Play Integrity-oordeel, omdat dat oordeel niet op het toestel
  staat.
- Ze wijzigt de status alleen via een expliciete, bevestigde, lokaal gelogde actie.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
