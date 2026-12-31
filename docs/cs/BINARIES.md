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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · Čeština · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Přibalené binárky: původ a auditovatelnost

VD Google slibuje, že uvnitř se nedodává nic neprůhledného. Běží jako root a čte váš
nejsoukromější stav, takže musíte vidět přesně to, co s sebou nese. Tato stránka uvádí
každý nativní nástroj, který aplikace a modul přibalují, odkud který pochází a jak jej
ověřit.

## Princip

VD Google přibaluje dva nativní nástroje, oba sestavené ze zdrojového kódu. Aplikace i modul
WebUI nesou příkaz `sqlite3`, což je nutné, protože frameworkové SQLite v Androidu na
některých výrobcovských ROM selhává při otevírání databází jiných aplikací, což by na
těchto zařízeních způsobilo, že by VD Google nepřečetl nic (proč, viz
[Architektura](ARCHITECTURE.md)). Modul WebUI navíc nese `ed25519-mini`, drobný ověřovač
podpisů, který subsystém samoaktualizace spouští, aby u každé aktualizace, kterou stáhne,
ověřil, že je podepsána klíčem projektu, než se použije.

- **Sestaven ze zdrojového kódu, nikdy ze zařízení.** Oba nástroje se sestavují ze svého
  oficiálního zdrojového kódu ve volném díle pomocí Android NDK, nikdy se nekopírují z
  telefonu a nikdy se nedodávají jako předpřipravený balíček. `sqlite3` je linkován pouze
  proti vlastní knihovně C Androidu, takže s sebou nenese žádné vlastní knihovny.
- **Všude stejné byty.** Identický `sqlite3` se dodává v aplikaci (pod `assets/bin/`) i v
  modulu WebUI (pod `bin/`), takže obě čtou jedním enginem a shodují se.
- **Kontrolní součet je identita.** Ať kopie leží na jakékoli cestě, je to pravý nástroj
  jen tehdy, pokud se její SHA-256 shoduje se zaznamenanou hodnotou.
- **Zaznamenaná auditní stopa.** Každý adresář ABI nese soubor `PROVENANCE.json`, který
  zaznamenává zdroj (verzi, URL, SHA-256), kompilační flagy, toolchain a SHA-256 dodané
  binárky. Nic se nepřibaluje bez záznamu, který si můžete ověřit.

## Původ

`.github/scripts/build_bin.sh` sestavuje `sqlite3` ve třech krocích:

1. Stáhne oficiální **amalgamaci SQLite** z `sqlite.org`, jediný `sqlite3.c` ve volném
   díle, připnutý a ověřený proti zaznamenanému SHA-256.
2. Zkompiluje ji pro každé ABI pomocí Android NDK (`clang`, API 26) do shellu příkazové řádky `sqlite3`,
   přičemž vynechá funkce interaktivního shellu (`readline`, `ncurses`), protože jej VD Google
   spouští jen neinteraktivně.
3. Odstraní symboly (strip) z každé binárky a zapíše její `PROVENANCE.json`.

Protože se sestavuje proti vlastní knihovně C Androidu (`bionic`) a ničemu dalšímu, je
binárka soběstačná: není co dodávat jako uzávěr sdílených knihoven ani co nastavovat přes
`LD_LIBRARY_PATH`. Jediné zkompilované funkce jsou standardní dotazovací engine plus FTS5,
R*Tree, matematické funkce a tabulka `dbstat`. Načítání externích rozšíření je zakázáno.

## Soubory

Shell příkazové řádky upstreamového **SQLite**, sestavený z **amalgamace SQLite 3.55.0**.
Jedna soběstačná binárka na každou ABI, bez přibalených knihoven. Každá binárka, s jejím
SHA-256 a velikostí:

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

Tytéž kontrolní součty jsou zaznamenány v každém `bin/<abi>/PROVENANCE.json`, který se
dodává vedle binárky.

## Ověřovač aktualizací

Modul WebUI také dodává `ed25519-mini`, jednu malou binárku na každou ABI, pod
`webui/vdlu/verify/<abi>/`. Je to ověřovač, který subsystém samoaktualizace spouští, aby u
každé aktualizace před jejím použitím zkontroloval podpis Ed25519. Nic, co klíč projektu
nepodepsal, se nenainstaluje. Stejně jako `sqlite3` je sestaven ze zdrojového kódu
(TweetNaCl 20140427, volné dílo) pomocí Android NDK, a každý
adresář ABI nese vlastní `PROVENANCE.json` (URL zdroje, verze, build flagy, toolchain,
SHA-256). Jeho zdrojový kód a sestavovací skript jsou v repozitáři [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Každý dodaný ověřovač, s jeho SHA-256 a velikostí:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Ověřte si to sami

Z checkoutu zdrojového kódu ověřte každý dodaný soubor:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Každý hash se musí shodovat s výpisem výše a kopie `sqlite3` v aplikaci a ve WebUI se musí
shodovat mezi sebou. Pro audit nástroje od začátku do konce znovu stáhněte připnutý zdroj
uvedený v jeho `PROVENANCE.json`, ověřte jeho SHA-256, znovu jej zkompilujte se
zaznamenanými flagy a toolchainem a porovnejte výsledek s dodávanou binárkou. Sestavení `sqlite3` je reprodukovatelné: stejný zdrojový kód, příznaky a revize NDK dají stejné bajty bez ohledu na adresář, ve kterém se sestavuje.

## Integrita při flashování

Modul WebUI se během instalace kontroluje sám. Každý přibalený soubor se dodává vedle
doprovodného souboru `.sha256` a `customize.sh` ověří každý z nich, než se dotkne systému. Pokud byl soubor poškozen nebo se `.zip` cestou ořízl, je flashování přerušeno s jasnou
zprávou, místo aby se nainstaloval poškozený payload. Pokud `sha256sum` v zařízení
nerozumí `-c`, tato kontrola se přeskočí s upozorněním a přibalený `sqlite3` se i tak ověří
proti svému zaznamenanému SHA-256.

## K čemu slouží

`sqlite3` se spouští jako root proti kopii databáze vzaté stranou, čistě pro **čtení**.
Nikdy se nepoužívá k zápisu do žádné z databází Google. Jeho jediným úkolem je nechat VD
Google číst stejné hodnoty na každém zařízení. Jedinou další přibalenou binárkou je
ověřovač `ed25519-mini` popsaný výše. Modul WebUI nese také `etc/vdgoogle_helper.dex`, malého pomocníka zkompilovaného z `VDGoogle/dex/` v tomto repozitáři při sestavení vydání, který slouží jen k zobrazení názvů a ikon aplikací v seznamu Atestace. Aplikace navíc nese dvě malé knihovny přibalené při sestavení APK: `libksusu.so`, zkompilovanou z `ksusu.c` v tomto repozitáři, a `libandroidx.graphics.path.so`, součást AndroidX od Googlu.

Na zařízení bez `curl` si jej modul WebUI stáhne ze stejného zdroje aktualizací, když poprvé hledá aktualizace. Jeho podepsaný manifest a jeho SHA-256 se před použitím ověří a uloží se do `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
