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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · Nederlands · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# VD Google gebruikershandleiding

Een vriendelijke, volledige rondleiding door VD Google: wat het toont, wat elke regel
betekent, en hoe je je toestel eerlijk leest. VD Google leest de status van RCS, Google
Wallet / Google Pay en de Play Integrity-attestaties die apps aanvragen, en legt elk item in gewone
woorden uit. Het leest alleen op je toestel, en het verandert nooit iets tenzij je erom vraagt.

## Inhoudsopgave

- [1. Wat VD Google is](#1-wat-vd-google-is)
- [2. Wat het niet is](#2-wat-het-niet-is)
- [3. Vereisten](#3-vereisten)
- [4. App of WebUI](#4-app-of-webui)
- [5. Installatie en eerste start](#5-installatie-en-eerste-start)
- [6. De tabbladen](#6-de-tabbladen)
  - [6.1 Over](#61-over)
  - [6.2 RCS](#62-rcs)
  - [6.3 Wallet](#63-wallet)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Attestaties](#65-attestaties)
  - [6.6 Updates](#66-updates)
- [7. Je rapport exporteren](#7-je-rapport-exporteren)
- [8. Acties die de status wijzigen](#8-acties-die-de-status-wijzigen)
- [9. Taal en thema](#9-taal-en-thema)
- [10. Veelgestelde vragen](#10-veelgestelde-vragen)

## 1. Wat VD Google is

VD Google is een lezer. Het kijkt naar wat Googles eigen apps al op je toestel opslaan over
drie dingen, en het legt elk ervan uit zodat je het echt begrijpt:

- **RCS**: of moderne chat echt werkt op je lijn, met wie je kunt chatten, en of Gemini in
  Google Messages klaar is.
- **Google Wallet / Google Pay**: welke betaalapp je hebt en of je toestel is ingesteld,
  geattesteerd en op de toelatingslijst staat voor contactloze betalingen.
- **Play Integrity-attestaties**: welke apps Android hebben gevraagd te bewijzen dat je
  toestel echt is, en of Google het momenteel certificeert.

Alles wordt lokaal gelezen, via root, en getoond met een uitleg. Geen enkele waarde wordt
verzonnen: als het toestel geen antwoord heeft, zegt VD Google "Onbekend" in plaats van te
gokken.

## 2. Wat het niet is

**VD Google is geen integriteitscontroleur.** Het voert geen basic / device / strong oordeel
uit of rapporteert het. Dat resultaat leeft alleen binnen het versleutelde token dat een app
naar zijn eigen server stuurt, en wordt nooit op het toestel opgeslagen, dus geen enkele
eerlijke lezer kan het tonen. Tools die beweren je "Play Integrity-oordeel" lokaal te tonen,
laten je een gecachete gok zien of een verzoek dat ze zelf hebben gedaan, niet het echte
antwoord.

VD Google spooft, verbergt of vervalst ook niets. Het leest de waarheid. Als een waarde er
voor jou verkeerd uitziet, is het doel van deze gids uit te leggen waarom de waarheid er zo
uitziet.

## 3. Vereisten

- **Android 8.0 (API 26) of nieuwer.**
- **Root.** De gegevens die VD Google leest, leven in beschermde, systeem-only delen van
  Android, alleen bereikbaar met root. Elke moderne root-oplossing werkt: KernelSU, KernelSU
  Next, APatch of Magisk.
- **Geen telemetrie.** De app declareert helemaal geen permissies. De WebUI benadert het netwerk alleen om zijn eigen ondertekende updates en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma op te halen, nooit om je gegevens te versturen.

## 4. App of WebUI

VD Google wordt op twee manieren geleverd, en ze tonen exact dezelfde informatie:

- **De app (APK).** Een normale Android-app die je installeert en opent. Vraagt de eerste
  keer om root, zoals elke root-app.
- **De WebUI-module (ZIP).** Flash hem in je root-manager (KernelSU, APatch of Magisk) en
  open hem van daaruit. Er wordt niets als app geïnstalleerd, het draait binnen de WebUI van
  je root-manager.

Kies wat je verkiest. De schermen, de bewoordingen en het geëxporteerde rapport zijn tussen
de twee identiek. De WebUI-module voegt één scherm toe dat de app niet nodig heeft: een
**Updates**-tabblad dat de module zelf actueel houdt (de app wordt bijgewerkt zoals elke
geïnstalleerde app). Zie [6.6 Updates](#66-updates).

## 5. Installatie en eerste start

**App:** installeer de APK en open hem. Verleen de eerste keer root wanneer je root-manager
erom vraagt. Als je root weigert of wegklikt, toont VD Google een scherm dat uitlegt waarom
root vereist is en biedt aan het opnieuw te proberen.

**WebUI:** flash de ZIP als een module in je root-manager, en open dan de WebUI van de module
vanuit de manager. Elk tabblad leest zijn gegevens wanneer je het opent.

In de app kun je bij het eerste openen je taal kiezen en die later wijzigen via het tandwielicoon
bovenaan. De WebUI volgt je systeemtaal, en je kunt die wijzigen in het tabblad Over.

## 6. De tabbladen

Er zijn vijf leestabbladen, onderaan in de app en bovenaan in de WebUI: Over, DroidGuard, RCS, Wallet en Attestaties. Over opent als
eerste. De WebUI-module voegt een zesde tabblad toe, Updates, voor zijn eigen zelf-update.

### 6.1 Over

Wat de app is, de privacybelofte, de versie, en links. Lees de privacy-sectie één keer: het
is het hele punt van de app.

### 6.2 RCS

Dit is het rijkste tabblad. Tijdstempels worden altijd getoond in de tijdzone van je
toestel, met de zone gelabeld.

- **Verbinding**: de ene regel die de waarheid vertelt. Ze wordt berekend uit de echte
  chatconfiguratie en de provisioning-engine, dus ze zegt Verbonden wanneer RCS werkelijk
  werkt op je lijn, zelfs op nieuwere Android waar de oudere vlaggen liegen. **Vertrouw bij
  twijfel op deze regel.**
- **Provider**: de mobiele provider voor je lijn (naam en MCC/MNC), genomen van je data-SIM
  op dual-SIM-telefoons.
- **Beschikbaarheidsvlag (in cache)**: een gecachete vlag die de berichten-app bijhoudt voor je
  eigen nummer. Ze kan verouderd blijven nadat RCS al werkt, dus een "Nee" hier betekent niet dat RCS uit staat. Vertrouw op de regel Verbinding hierboven.
- **Je RCS-nummer**: het voor RCS geregistreerde nummer, standaard gemaskeerd. Tik op het oog (**Tonen** in de WebUI) om het te zien.
- **Provisioningstatus (in cache)** en **Configuratieversie**: interne waarden die de
  berichten-app bijhoudt. Ze kunnen 0 aangeven terwijl RCS werkt. Zie de opmerking over
  provider versus Googles backend hieronder.
- **RCS-geschikte contacten**: van hoeveel van je contacten momenteel bekend is dat ze RCS-chat ondersteunen.
- **Functievlag (in cache)**: of de berichten-app de RCS-functie heeft ingeschakeld.
  De vlag is gecachet, dus ze kan achterlopen.
- **Providerrechten**, **Aanwezigheid (UCE)**, **IMS-dienst aanwezig**: deze beschrijven het
  RCS-pad van de *provider* (het IMS-netwerk van de operator). Een "Nee" hier is normaal
  wanneer je RCS via Googles eigen backend loopt in plaats van via je provider. Zie hieronder.
- **Gemini**: of Gemini in Google Messages klaar is: **Magic Compose** (Gemini's schrijfhulp),
  **AICore** (de on-device engine die Gemini Nano draait), en **Gemini-chat**, die over RCS
  wordt geleverd en dus een werkende RCS-verbinding nodig heeft.
- **Tijdstempels**: provisioning, synchronisatie, laatste bericht, tokenvervaldatum en meer.

**Provider-RCS versus Googles backend.** Er zijn twee manieren waarop RCS je telefoon
bereikt. Eén is de RCS van je *provider* over hun IMS-netwerk, de andere is *Googles eigen
backend* (Jibe), die over-the-top werkt, onafhankelijk van de provider. Als je RCS via Googles
backend loopt, zoals bij de meeste mensen, dan zijn de regels aan providerzijde (providerrechten, aanwezigheid/UCE, IMS-dienst, configuratieversie) oprecht "Nee" of "0", en dat is
correct, geen verouderde cache. Je RCS kan op deze manier jarenlang hebben gewerkt. De regel Verbinding is wat je vertelt dat het werkt.

### 6.3 Wallet

- **Toestel geattesteerd**: of Google dit toestel echt en veilig genoeg oordeelde om
  betaalkaarten te bevatten. Het is het laatste resultaat dat Google op dit toestel heeft
  opgeslagen, dus het kan achterlopen op de Wallet-app totdat Google opnieuw controleert. Als
  het opgeslagen resultaat ontbreekt, toont VD Google **Onbekend** in plaats van een misleidend "Nee".
- **Laatst gecontroleerd**: wanneer die beveiligingscontrole als laatste werd voltooid.
- **Google Wallet geïnstalleerd**, **Google Pay geïnstalleerd**: welke betaalapp je hebt. Google
  verdeelt betalingen per land over Google Wallet en Google Pay, dus je kunt de ene, de andere
  of beide hebben.
- **Google Pay geblokkeerd**: de reden die Google Pay heeft opgeslagen toen het dit apparaat
  blokkeerde. `ROOTED_DEVICE` betekent dat het apparaat als geroot wordt beschouwd. Een "-"
  betekent dat er geen blokkering is opgeslagen, niet dat het apparaat is goedgekeurd.
- **Google Pay geblokkeerd op**: Wanneer Google Pay de blokkering heeft opgeslagen. De app kan zonder nieuwe controle direct teruggaan naar het blokkeringsscherm, dus een latere oplossing is mogelijk niet zichtbaar. Als je de gegevens van Google Pay wist, controleert de app opnieuw, maar word je er uitgelogd. Deze controle staat los van die van Wallet: het apparaat kan geattesteerd zijn en toch geblokkeerd.
- **Portemonnee voor snelle toegang**: of Androids eigen portemonnee-snelkoppeling, die op het vergrendelscherm en in het aan/uitmenu, aanwezig is. Die staat los van de twee apps hierboven.
- **Toegelaten voor betalingen**: of Google dit toestel momenteel toestaat betaalkaarten toe te
  voegen of te gebruiken, met een telling van hoeveel apps die het vroegen werden toegestaan.
  Het wordt afgeleid uit de betaaloordelen per app die Google op dit toestel heeft gecachet,
  dus het is **Onbekend** totdat een app erom vraagt.
- **NFC-hardware**, **Wallet-dienst**, **Tikken om te betalen**, **Schermvergrendeling geaccepteerd**,
  **Ooit kaart toegevoegd**: de onderdelen die contactloos betalen mogelijk maken.

### 6.4 DroidGuard

- **Play Protect-gecertificeerd**: of Google Play je toestel als gecertificeerd herkent (de
  certificering die in de Play Store wordt getoond).
- **Attestatiecache**: de Play Integrity- en DroidGuard-attestaties die je toestel heeft
  gecachet, elk met wanneer ze vervallen.

### 6.5 Attestaties

De geschiedenis van welke apps Play Integrity op je toestel hebben aangevraagd: icoon, naam,
wanneer ze het laatst vroegen, en hoeveel verzoeken ze in het huidige venster hebben gedaan. Zo kun je zien of een bepaalde app op integriteit
controleert of niet. Gebruik het zoekvak om te filteren op app-naam of pakket.

### 6.6 Updates

*Alleen WebUI-module.* VD Google houdt de module actueel vanuit zijn Updates-tabblad. Het
controleert op een nieuwe ondertekende versie en past die ter plaatse toe, incrementeel,
waarbij het alleen de gewijzigde bestanden ophaalt en voortgang toont die je kunt annuleren.
Automatische updates staan standaard aan: de module zoekt ernaar wanneer het toestel opstart en wanneer je de WebUI opent, en past toe wat hij vindt. Je kunt beide in dit tabblad uitzetten. Dit is het enige deel van VD Google dat het netwerk gebruikt,
en het ontvangt alleen ooit zijn eigen ondertekende updates (en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma), het verstuurt nooit iets over
jou. De app (APK) heeft zo'n tabblad niet, dus je werkt hem bij zoals elke geïnstalleerde app.

## 7. Je rapport exporteren

De export schrijft een **JSON**-rapport met je toestel-, RCS- en Wallet-status, inclusief het attestatieresultaat van Wallet. De apps in het tabblad Attestaties en de Play Protect-certificering staan er niet in. In de app schrijft het opslaan-icoon het naar een bestand dat je kiest en stuurt het deel-icoon het naar een andere app. In de WebUI slaat het export-icoon het op in `Download/VDGoogle/`. Het rapport bevat **geen
telefoonnummer, geen inloggegevens en geen persoonlijke inhoud**: het wordt opgeschoond
voordat het wordt geschreven. Het bevat ook een **diagnostiek**-sectie (schemanamen,
aantallen, versies en RCS-featureflags, nooit je gegevens) die helpt bij het oplossen van toestelspecifieke
problemen. De app en de WebUI schrijven hetzelfde rapport.

## 8. Acties die de status wijzigen

VD Google is grotendeels alleen-lezen, maar het kan één **opschonende actie** uitvoeren: het
wissen van het gecachete attestatieresultaat van Google Wallet / Google Pay, waardoor een toekomstige
hercontrole opnieuw begint. Google Play-services starten kort opnieuw op terwijl de actie loopt. Elke actie die de status wijzigt, vraagt je eerst om bevestiging,
en wordt naar een lokaal JSON-log op het toestel geschreven. Niets verlaat je telefoon.

## 9. Taal en thema

VD Google spreekt 22 talen. Kies in de app de jouwe bij de eerste start, of wijzig die op elk moment
via het tandwielicoon (ook beschikbaar op het scherm bij geweigerde root). In de WebUI wijzig je die in het tabblad Over, dat ook een schuifregelaar voor de interfaceschaal heeft. Het helderheidsicoon
schakelt tussen licht en donker, en in de WebUI kan het ook het systeem volgen.

## 10. Veelgestelde vragen

**RCS zegt Verbonden maar meerdere regels zeggen Nee of 0. Waarom?** Omdat je RCS via Googles
eigen backend loopt, niet via je provider. De provider-zijde regels zijn correct negatief. Zie
[6.2 RCS](#62-rcs).

**Toestel geattesteerd zegt Onbekend.** Het gecachete Wallet-resultaat ontbreekt op je toestel. Dat
is eerlijk: VD Google toont geen "Nee" die het niet kan staven.

**Waar is mijn Play Integrity-oordeel?** Het staat niet op je toestel. Zie [2. Wat het niet
is](#2-wat-het-niet-is).

**Werkt het zonder root?** Nee. De gegevens leven in systeem-only delen.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
