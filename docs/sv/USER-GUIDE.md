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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · Svenska · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# VD Google användarguide

En vänlig, komplett genomgång av VD Google: vad det visar, vad varje rad betyder och hur
du läser din enhet ärligt. VD Google läser tillståndet för RCS, Google Wallet / Google Pay och de Play
Integrity-attesteringar som appar begär, och förklarar varje post i klartext. Det läser bara på din enhet, och det ändrar aldrig något om du inte ber om det.

## Innehållsförteckning

- [1. Vad VD Google är](#1-vad-vd-google-är)
- [2. Vad det inte är](#2-vad-det-inte-är)
- [3. Krav](#3-krav)
- [4. App eller WebUI](#4-app-eller-webui)
- [5. Installation och första start](#5-installation-och-första-start)
- [6. Flikarna](#6-flikarna)
  - [6.1 Om](#61-om)
  - [6.2 RCS](#62-rcs)
  - [6.3 Wallet](#63-wallet)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Attesteringar](#65-attesteringar)
  - [6.6 Uppdateringar](#66-uppdateringar)
- [7. Exportera din rapport](#7-exportera-din-rapport)
- [8. Åtgärder som ändrar tillstånd](#8-åtgärder-som-ändrar-tillstånd)
- [9. Språk och tema](#9-språk-och-tema)
- [10. Vanliga frågor](#10-vanliga-frågor)

## 1. Vad VD Google är

VD Google är en läsare. Den tittar på vad Googles egna appar redan lagrar på din enhet om
tre saker, och förklarar var och en så att du faktiskt förstår den:

- **RCS**: om modern chatt verkligen fungerar på din linje, vem du kan chatta med och om
  Gemini i Google Messages är redo.
- **Google Wallet / Google Pay**: vilken betalapp du har och om din enhet är
  konfigurerad, attesterad och tillåten för kontaktlösa betalningar.
- **Play Integrity-attesteringar**: vilka appar som har bett Android att bevisa att din
  enhet är äkta, och om Google för närvarande certifierar den.

Allt läses lokalt, via root, och visas med en förklaring. Inget värde hittas på: när
enheten inte har ett svar säger VD Google "Okänt" i stället för att gissa.

## 2. Vad det inte är

**VD Google är inte en integritetskontroll.** Det kör eller rapporterar inte något basic /
device / strong-utlåtande. Det resultatet lever endast inuti den krypterade token som en
app skickar till sin egen server, och lagras aldrig på enheten, så ingen ärlig läsare kan
visa det. Verktyg som påstår sig visa ditt "Play Integrity-utlåtande" lokalt visar dig en
cachad gissning eller en begäran de själva gjorde, inte det verkliga svaret.

VD Google förfalskar, döljer eller fejkar inte heller något. Det läser sanningen. Om ett
värde ser fel ut för dig är målet med den här guiden att förklara varför sanningen ser ut
så.

## 3. Krav

- **Android 8.0 (API 26) eller nyare.**
- **Root.** Datan som VD Google läser lever i skyddade, endast system-åtkomliga områden av
  Android, nåbara endast med root. Vilken modern root-lösning som helst fungerar: KernelSU,
  KernelSU Next, APatch eller Magisk.
- **Noll telemetri.** Appen deklarerar inga behörigheter alls. WebUI når nätverket bara för att hämta sina egna signerade uppdateringar och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget, aldrig för att skicka dina data.

## 4. App eller WebUI

VD Google levereras på två sätt, och de visar exakt samma information:

- **Appen (APK).** En vanlig Android-app som du installerar och öppnar. Ber om root första
  gången, som vilken root-app som helst.
- **WebUI-modulen (ZIP).** Flasha den i din root-hanterare (KernelSU, APatch eller Magisk)
  och öppna den därifrån. Ingenting installeras som en app, den körs inuti din
  root-hanterares WebUI.

Välj det du föredrar. Skärmarna, formuleringarna och den exporterade rapporten är
identiska mellan de två. WebUI-modulen lägger till en skärm som appen inte behöver: en
**Uppdateringar**-flik som håller själva modulen aktuell (appen uppdateras som vilken
installerad app som helst). Se [6.6 Uppdateringar](#66-uppdateringar).

## 5. Installation och första start

**App:** installera APK:n och öppna den. Första gången, bevilja root när din root-hanterare
frågar. Om du nekar eller avvisar root visar VD Google en skärm som förklarar varför root
krävs och erbjuder att försöka igen.

**WebUI:** flasha ZIP:en som en modul i din root-hanterare, öppna sedan modulens WebUI från
hanteraren. Varje flik läser sina data när du öppnar den.

I appen kan du välja ditt språk första gången du öppnar den och ändra det senare från kugghjulsikonen högst upp. WebUI följer ditt systemspråk, och du kan ändra det i dess flik Om.

## 6. Flikarna

Det finns fem läsflikar, längs botten i appen och längs toppen i WebUI: Om, DroidGuard, RCS, Wallet och Attesteringar. Om öppnas
först. WebUI-modulen lägger till en sjätte flik, Uppdateringar, för sin egen
självuppdatering.

### 6.1 Om

Vad appen är, integritetslöftet, versionen och länkar. Läs integritetsavsnittet en gång:
det är hela poängen med appen.

### 6.2 RCS

Detta är den mest innehållsrika fliken. Tidsstämplar visas alltid i din enhets tidszon,
med zonen märkt.

- **Anslutning**: den enda rad som säger sanningen. Den beräknas utifrån den verkliga
  chattkonfigurationen och provisioneringsmotorn, så den säger Ansluten när RCS faktiskt
  fungerar på din linje, även på nyare Android där de äldre flaggorna ljuger. **Vid
  tvekan, lita på den här raden.**
- **Operatör**: mobiloperatören för din linje (namn och MCC/MNC), hämtad från ditt
  data-SIM på telefoner med dubbla SIM.
- **Tillgänglighetsflagga (cachad)**: en cachad flagga som meddelandeappen håller för ditt
  eget nummer. Den kan förbli inaktuell efter att RCS redan fungerar, så ett "Nej" här
  betyder inte att RCS är av. Lita på raden Anslutning ovan.
- **Ditt RCS-nummer**: numret som registrerats för RCS, maskerat som standard. Tryck på ögat (**Visa** i WebUI) för att se det.
- **Provisioneringstillstånd (cachat)** och **Konfigurationsversion**: interna värden som
  meddelandeappen håller. De kan visa 0 även medan RCS fungerar. Se noten om operatör kontra
  Googles backend nedan.
- **RCS-kapabla kontakter**: hur många av dina kontakter som för närvarande är kända för
  att stödja RCS-chatt.
- **Funktionsflagga (cachad)**: om meddelandeappen har RCS-funktionen påslagen. Flaggan är cachad, så den kan släpa efter.
- **Operatörsbehörighet**, **Närvaro (UCE)**, **IMS-tjänst finns**:
  dessa beskriver *operatörens* RCS-väg (operatörens IMS-nätverk). Ett "Nej" här
  är normalt när din RCS körs genom Googles egen backend i stället för din operatör. Se
  nedan.
- **Gemini**: om Gemini i Google Messages är redo: **Magic Compose** (Geminis
  skrivhjälp), **AICore** (motorn på enheten som kör Gemini Nano) och **Gemini-chatt**, som
  levereras över RCS och därför behöver RCS anslutet.
- **Tidsstämplar**: provisionering, synkronisering, senaste meddelande, tokenförfall med
  mera.

**Operatörs-RCS kontra Googles backend.** Det finns två sätt som RCS når din telefon. Det
ena är din *operatörs* RCS över deras IMS-nätverk, det andra är *Googles egen backend*
(Jibe), som fungerar ovanpå, oberoende av operatören. Om din RCS körs genom Googles backend,
som den gör för de flesta, då är raderna på operatörssidan (operatörsbehörighet,
närvaro/UCE, IMS-tjänst, konfigurationsversion) genuint "Nej" eller "0", och det är
korrekt, inte en inaktuell cache. Din RCS kan ha fungerat i åratal på det här sättet.
Raden Anslutning är det som talar om för dig att den fungerar.

### 6.3 Wallet

- **Enhet attesterad**: om Google bedömde den här enheten som äkta och säker nog att hålla
  betalkort. Det är det senaste resultatet som Google sparade på den här enheten, så det
  kan släpa efter Wallet-appen tills Google kontrollerar på nytt. Om det sparade resultatet
  saknas visar VD Google **Okänt** i stället för ett vilseledande "Nej".
- **Senast kontrollerad**: när den säkerhetskontrollen senast slutfördes.
- **Google Wallet installerat**, **Google Pay installerat**: vilken betalapp du har. Google
  fördelar betalningar mellan Google Wallet och Google Pay beroende på land, så du kan ha
  den ena, den andra eller båda.
- **Google Pay blockerat**: orsaken som Google Pay sparade när appen blockerade den här
  enheten. `ROOTED_DEVICE` betyder att den anser att enheten är rotad. Ett "-" betyder att
  ingen blockering är sparad, inte att enheten har godkänts.
- **Google Pay blockerat den**: När Google Pay sparade blockeringen. Appen kan gå direkt tillbaka till blockeringsskärmen utan att kontrollera igen, så en senare åtgärd kanske inte märks. Om du rensar data för Google Pay kontrollerar appen igen, men du loggas ut från den. Den här kontrollen är skild från Wallets: enheten kan vara attesterad och ändå blockerad.
- **Plånbok för snabbåtkomst**: om Androids egen plånboksgenväg, den på låsskärmen och i strömmenyn, finns. Den är skild från de två apparna ovan.
- **Tillåten för betalningar**: om Google för närvarande tillåter den här enheten att lägga
  till eller använda betalkort, med en räkning av hur många appar som frågade som tilläts.
  Det härleds från de per-app-betalningsutlåtanden som Google cachat på den här enheten, så
  det är **Okänt** tills en app frågar.
- **NFC-hårdvara**, **Wallet-tjänst**, **Betala genom att hålla mot**, **Skärmlås accepterat**,
  **Kort någonsin tillagt**: delarna som gör kontaktlös betalning möjlig.

### 6.4 DroidGuard

- **Play Protect-certifierad**: om Google Play erkänner din enhet som certifierad
  (certifieringen som visas i Play Store).
- **Attesteringscache**: de Play Integrity- och DroidGuard-attesteringar som din enhet har
  cachat, var och en med när den förfaller.

### 6.5 Attesteringar

Historiken över vilka appar som begärde Play Integrity på din enhet: ikon, namn, när de
senast frågade och hur många begäranden de har gjort i det aktuella fönstret. Detta låter dig avgöra om en given app kontrollerar
integritet eller inte. Använd sökrutan för att filtrera på appnamn eller paket.

### 6.6 Uppdateringar

*Endast WebUI-modulen.* VD Google håller modulen aktuell från dess Uppdateringar-flik. Den
söker efter en ny signerad version och tillämpar den på plats, inkrementellt, och hämtar
bara de filer som har ändrats och visar förlopp som du kan avbryta. Automatiska uppdateringar är på som standard: modulen söker efter dem när enheten startar och när du öppnar WebUI, och tillämpar det den hittar. Du kan stänga av båda på den här fliken. Detta är den enda delen av VD Google som använder nätverket, och den tar bara
emot sina egna signerade uppdateringar (och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget), den skickar aldrig något om dig. Appen (APK) har
ingen sådan flik, så du uppdaterar den som vilken installerad app som helst.

## 7. Exportera din rapport

Exporten skriver en **JSON**-rapport med tillståndet för din enhet, RCS och Wallet, inklusive attesteringsresultatet för Wallet. Apparna på fliken Attesteringar och Play Protect-certifieringen ingår inte. I appen skriver sparikonen den till en fil du väljer och delningsikonen skickar den till en annan app. I WebUI sparar exportikonen den i `Download/VDGoogle/`. Rapporten innehåller
**inget telefonnummer, inga autentiseringsuppgifter och inget personligt innehåll**: den
saneras innan den skrivs. Den innehåller också ett **diagnostik**-avsnitt
(schemanamn, antal, versioner och RCS-funktionsflaggor, aldrig dina data) som hjälper till att felsöka
enhetsspecifika problem. Appen och WebUI skriver samma rapport.

## 8. Åtgärder som ändrar tillstånd

VD Google läser för det mesta bara, men det kan utföra en **sanerande åtgärd**: att rensa
Google Wallet / Google Pays cachade attesteringsresultat, vilket låter en framtida omkontroll starta på
nytt. Google Play-tjänster startas om en kort stund medan den körs. Varje åtgärd som ändrar tillstånd ber dig bekräfta först och skrivs till en lokal
JSON-logg på enheten. Ingenting lämnar din telefon.

## 9. Språk och tema

VD Google talar 22 språk. I appen väljer du ditt vid första start, eller ändrar det när som helst från
kugghjulsikonen (även tillgänglig på skärmen för nekad root). I WebUI ändrar du det i fliken Om, som också har ett reglage för gränssnittsskala. Ljusstyrkeikonen växlar
mellan ljust och mörkt, och i WebUI kan den också följa systemet.

## 10. Vanliga frågor

**RCS säger Ansluten men flera rader säger Nej eller 0. Varför?** Eftersom din RCS körs
genom Googles egen backend, inte din operatör. Raderna på operatörssidan är korrekt
negativa. Se [6.2 RCS](#62-rcs).

**Enhet attesterad säger Okänt.** Det cachade Wallet-resultatet saknas på din enhet. Det är
ärligt: VD Google kommer inte att visa ett "Nej" som det inte kan styrka.

**Var är mitt Play Integrity-utlåtande?** Det finns inte på din enhet. Se
[2. Vad det inte är](#2-vad-det-inte-är).

**Fungerar det utan root?** Nej. Datan lever i endast system-åtkomliga områden.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
