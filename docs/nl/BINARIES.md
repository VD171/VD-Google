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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · Nederlands · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Meegeleverde binaries: herkomst en controle

VD Google belooft dat er niets ondoorzichtigs in meegaat. Ze draait als root en leest je
meest private status, dus je moet precies kunnen zien wat ze bevat. Deze pagina somt elke
native tool op die de app en de module meeleveren, waar elk vandaan komt, en hoe je ze
verifieert.

## Principe

VD Google levert twee native tools mee, beide gecompileerd vanuit de broncode. De app en de
WebUI-module dragen allebei een `sqlite3`-commando, vereist omdat Androids eigen
framework-SQLite op sommige fabrikant-ROM's faalt om de databases van andere apps te openen,
waardoor VD Google op die toestellen niets zou lezen (zie [Architectuur](ARCHITECTURE.md)
voor het waarom). De WebUI-module draagt daarnaast `ed25519-mini`, een kleine
handtekeningverificateur die het self-update-subsysteem uitvoert om te controleren dat elke
update die het ophaalt door de projectsleutel is ondertekend voordat die wordt toegepast.

- **Gecompileerd vanuit de broncode, nooit van een toestel.** Beide tools worden gebouwd
  vanuit hun officiële broncode in het publiek domein met de Android NDK, nooit gekopieerd
  uit een telefoon en nooit meegeleverd als een vooraf gebouwd pakket. `sqlite3` is alleen
  gelinkt tegen Androids eigen C-bibliotheek, dus draagt het geen eigen meegeleverde
  bibliotheken.
- **Overal dezelfde bytes.** De identieke `sqlite3` wordt meegeleverd in de app (onder
  `assets/bin/`) en in de WebUI-module (onder `bin/`), zodat beide via één engine lezen en
  het eens zijn.
- **De checksum is de identiteit.** Op welk pad een kopie ook staat, het is alleen de echte
  tool als de SHA-256 ervan overeenkomt met de vastgelegde waarde.
- **Een vastgelegd auditspoor.** Elke ABI-map draagt een `PROVENANCE.json` die de bron
  (versie, URL, SHA-256), de compile-flags, de toolchain en de SHA-256 van de meegeleverde
  binary vastlegt. Er wordt niets meegeleverd zonder een vermelding die je kunt controleren.

## Herkomst

`.github/scripts/build_bin.sh` bouwt `sqlite3` in drie stappen:

1. Het downloadt de officiële **SQLite-amalgamation** van `sqlite.org`, één `sqlite3.c` in het
   publiek domein, vastgezet en geverifieerd tegen een vastgelegde SHA-256.
2. Het compileert die voor elke ABI met de Android NDK (`clang`, API 26) tot de `sqlite3`-command-line-shell,
   waarbij de interactieve-shell-functies (`readline`, `ncurses`) worden weggelaten, omdat VD Google
   hem altijd alleen niet-interactief uitvoert.
3. Het stript elke binary en schrijft de bijbehorende `PROVENANCE.json`.

Omdat hij wordt gebouwd tegen Androids eigen C-bibliotheek (`bionic`) en niets anders, is de
binary zelfstandig: er is geen closure van gedeelde bibliotheken om mee te leveren en geen
`LD_LIBRARY_PATH` om in te stellen. De enige functies die worden meegecompileerd zijn de
standaard query-engine, plus FTS5, R*Tree, de wiskundefuncties en de `dbstat`-tabel. Het laden van externe
extensies is uitgeschakeld.

## De bestanden

Upstream **SQLite** command-line shell, gebouwd vanuit de **SQLite-amalgamation 3.55.0**. Eén
zelfstandige binary per ABI, zonder meegeleverde bibliotheken. Elke binary, met zijn SHA-256
en grootte:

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

Dezelfde checksums zijn vastgelegd in elke `bin/<abi>/PROVENANCE.json`, die naast de binary
wordt meegeleverd.

## De updateverificateur

De WebUI-module levert ook `ed25519-mini` mee, één kleine binary per ABI, onder
`webui/vdlu/verify/<abi>/`. Het is de verificateur die het self-update-subsysteem uitvoert om
de Ed25519-handtekening op elke update te controleren voordat die wordt toegepast. Er wordt
niets geïnstalleerd dat de projectsleutel niet heeft ondertekend. Net als `sqlite3` wordt hij
vanuit de broncode gebouwd (TweetNaCl 20140427, publiek domein) met de Android NDK, en elke
ABI-map draagt zijn eigen `PROVENANCE.json` (bron-URL, versie, build-flags, toolchain,
SHA-256). De broncode en het build-script staan in de repository [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Elke meegeleverde verificateur, met zijn SHA-256 en grootte:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifieer het zelf

Bevestig vanuit een checkout van de broncode elk meegeleverd bestand:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Elke hash moet overeenkomen met de lijst hierboven, en de `sqlite3`-kopieën van de app en de
WebUI moeten met elkaar overeenkomen. Om een tool van begin tot eind te auditen, haal je de
vastgezette broncode die in zijn `PROVENANCE.json` staat opnieuw op, verifieer je de SHA-256
ervan, compileer je die opnieuw met de vastgelegde flags en toolchain, en vergelijk je het
resultaat met de binary die wordt meegeleverd. De build van `sqlite3` is reproduceerbaar: dezelfde broncode, vlaggen en NDK-revisie geven dezelfde bytes, in welke map er ook wordt gebouwd.

## Integriteit tijdens het flashen

De WebUI-module controleert zichzelf terwijl ze wordt geïnstalleerd. Elk meegeleverd bestand
wordt geleverd naast een `.sha256`-metgezel, en `customize.sh` verifieert elk daarvan voordat
het systeem wordt aangeraakt. Als een bestand beschadigd was of de `.zip` onderweg werd
afgekapt, wordt het flashen afgebroken met een duidelijke melding in plaats van een
beschadigde payload te installeren. Als de `sha256sum` van het toestel `-c` niet begrijpt, wordt deze controle met een melding overgeslagen, en wordt de meegeleverde `sqlite3` nog steeds gecontroleerd aan de hand van zijn vastgelegde SHA-256.

## Waarvoor het wordt gebruikt

`sqlite3` wordt als root uitgevoerd, tegen een opzij genomen kopie van een database, puur om
te **lezen**. Het wordt nooit gebruikt om naar een van Googles databases te schrijven. De
enige taak ervan is VD Google op elk toestel dezelfde waarden te laten lezen. De enige andere
meegeleverde binary is de hierboven beschreven `ed25519-mini`-verificateur. De WebUI-module bevat ook `etc/vdgoogle_helper.dex`, een kleine helper die bij het bouwen van de release wordt gecompileerd uit `VDGoogle/dex/` in deze repository en alleen wordt gebruikt om app-namen en pictogrammen te tonen in de lijst Attestaties. De app bevat ook twee kleine bibliotheken die bij het bouwen van de APK worden toegevoegd: `libksusu.so`, gecompileerd uit `ksusu.c` in deze repository, en `libandroidx.graphics.path.so`, onderdeel van Googles AndroidX.

Op een toestel zonder `curl` downloadt de WebUI-module er een van dezelfde updatebron wanneer hij voor het eerst naar updates zoekt. Het ondertekende manifest en de SHA-256 ervan worden vóór gebruik geverifieerd, en hij wordt bewaard in `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
