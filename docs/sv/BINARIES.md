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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · Svenska · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Medföljande binärer: härkomst och granskning

VD Google lovar att inget ogenomskinligt levereras inuti det. Det körs som root och läser
ditt mest privata tillstånd, så du måste kunna se exakt vad det bär med sig. Den här sidan
listar varje inbyggt verktyg som appen och modulen levererar, varifrån vart och ett kommer
och hur man verifierar det.

## Princip

VD Google levererar två inbyggda verktyg, båda kompilerade från källkod. Både appen och
WebUI-modulen bär ett `sqlite3`-kommando, vilket krävs eftersom Androids eget
ramverks-SQLite misslyckas med att öppna andra appars databaser på
vissa tillverkar-ROM:ar, vilket skulle få VD Google att inte läsa något på de enheterna
(se [Arkitektur](ARCHITECTURE.md) för varför). WebUI-modulen bär dessutom `ed25519-mini`,
en liten signaturverifierare som självuppdateringsdelsystemet kör för att kontrollera att
varje uppdatering det hämtar är signerad av projektnyckeln innan den tillämpas.

- **Kompilerat från källkod, aldrig från en enhet.** Båda verktygen byggs från sin
  officiella källkod (allmän egendom) med Android NDK, aldrig kopierade ur en telefon och
  aldrig levererade som ett förbyggt paket. `sqlite3` länkas endast mot Androids eget
  C-bibliotek, så den bär inga egna medföljande bibliotek.
- **Samma byte överallt.** Den identiska `sqlite3` levereras i appen (under `assets/bin/`)
  och i WebUI-modulen (under `bin/`), så båda läser genom en motor och är överens.
- **Kontrollsumman är identiteten.** Oavsett vilken sökväg en kopia ligger på är den det
  verkliga verktyget endast om dess SHA-256 matchar det registrerade värdet.
- **Ett registrerat granskningsspår.** Varje ABI-katalog bär en `PROVENANCE.json` som
  registrerar källan (version, URL, SHA-256), kompileringsflaggorna, verktygskedjan och
  SHA-256 för den levererade binären. Ingenting levereras utan en post du kan kontrollera.

## Ursprung

`.github/scripts/build_bin.sh` bygger `sqlite3` i tre steg:

1. Det laddar ner den officiella **SQLite-amalgamationen** från `sqlite.org`, en enda
   `sqlite3.c` i allmän egendom, fastlåst och verifierad mot en registrerad SHA-256.
2. Det kompilerar den för varje ABI med Android NDK (`clang`, API 26) till `sqlite3`-kommandoradsskalet, med
   de interaktiva skalfunktionerna (`readline`, `ncurses`) utelämnade, eftersom VD Google alltid kör den
   icke-interaktivt.
3. Det strippar varje binär och skriver dess `PROVENANCE.json`.

Eftersom den byggs mot Androids eget C-bibliotek (`bionic`) och inget annat är binären
självständig: det finns inga delade bibliotek att skicka med och ingen
`LD_LIBRARY_PATH` att sätta. De enda funktionerna som kompileras in är den vanliga
frågemotorn, plus FTS5, R*Tree, matematikfunktionerna och tabellen `dbstat`. Inläsning av externa tillägg är
inaktiverad.

## Filerna

Uppströms kommandoradsskal för **SQLite**, byggt från **SQLite-amalgamationen 3.55.0**. En
självständig binär per ABI, utan medföljande bibliotek. Varje binär, med sin SHA-256 och
storlek:

`arm64-v8a`:

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a`:

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86`:

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64`:

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

Samma kontrollsummor är registrerade i varje `bin/<abi>/PROVENANCE.json`, som levereras
bredvid binären.

## Uppdateringsverifieraren

WebUI-modulen levererar också `ed25519-mini`, en liten binär per ABI, under
`webui/vdlu/verify/<abi>/`. Det är verifieraren som självuppdateringsdelsystemet kör för
att kontrollera Ed25519-signaturen på varje uppdatering innan den tillämpas. Ingenting
installeras som projektnyckeln inte har signerat. Precis som `sqlite3` byggs den
från källkod (TweetNaCl 20140427, allmän egendom) med Android NDK, och varje ABI-katalog
bär sin egen `PROVENANCE.json` (käll-URL, version,
byggflaggor, verktygskedja, SHA-256). Källkoden och byggskriptet finns i kodförrådet [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Varje levererad verifierare, med sin SHA-256 och storlek:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifiera själv

Från en utcheckning av källkoden, bekräfta varje levererad fil:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Varje hash måste matcha listan ovan, och app- och WebUI-kopiorna av `sqlite3` måste matcha
varandra. För att granska ett verktyg från början till slut, hämta på nytt den fastlåsta
källan som listas i dess `PROVENANCE.json`, verifiera dess SHA-256, kompilera om den med de
registrerade flaggorna och verktygskedjan och jämför resultatet mot binären som levereras. Bygget av `sqlite3` är reproducerbart: samma källkod, flaggor och NDK-revision ger samma byte, oavsett vilken katalog det byggs i.

## Integritet vid flashning

WebUI-modulen kontrollerar sig själv medan den installeras. Varje levererad fil levereras
bredvid en `.sha256`-kompanjon, och `customize.sh` verifierar var och en innan den rör systemet. Om en fil var skadad eller om `.zip`-filen kapades under överföringen avbryts
flashningen med ett tydligt meddelande i stället för att installera en skadad nyttolast.
Om enhetens `sha256sum` inte förstår `-c` hoppas den här kontrollen över med ett meddelande, och den medföljande `sqlite3` kontrolleras ändå mot sin registrerade SHA-256.

## Vad den används till

`sqlite3` körs som root, mot en kopia av en databas tagen åt sidan, enbart för att **läsa**.
Den används aldrig för att skriva till någon av Googles databaser. Dess enda uppgift är att
låta VD Google läsa samma värden på varje enhet. Den enda andra medföljande binären är
`ed25519-mini`-verifieraren som beskrivs ovan. WebUI-modulen innehåller även `etc/vdgoogle_helper.dex`, en liten hjälpare som kompileras från `VDGoogle/dex/` i detta kodförråd när utgåvan byggs och som bara används för att visa appnamn och ikoner i listan Attesteringar. Appen innehåller även två små bibliotek som läggs till när APK-filen byggs: `libksusu.so`, kompilerat från `ksusu.c` i detta kodförråd, och `libandroidx.graphics.path.so`, en del av Googles AndroidX.

På en enhet utan `curl` laddar WebUI-modulen ned en från samma uppdateringskälla första gången den söker efter uppdateringar. Dess signerade manifest och dess SHA-256 verifieras innan den används, och den sparas i `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
