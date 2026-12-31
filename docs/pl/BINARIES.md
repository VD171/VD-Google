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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · Polski · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Wbudowane pliki binarne: pochodzenie i audyt

VD Google obiecuje, że nie zawiera w sobie niczego nieprzejrzystego. Działa jako root i
czyta twój najbardziej prywatny stan, więc musisz móc dokładnie zobaczyć, co ze sobą
niesie. Ta strona wymienia każde natywne narzędzie dołączane przez aplikację i moduł,
skąd każde pochodzi i jak je zweryfikować.

## Zasada

VD Google dołącza dwa natywne narzędzia, oba skompilowane ze źródeł. Aplikacja i moduł
WebUI oba niosą polecenie `sqlite3`, wymagane, ponieważ własny frameworkowy SQLite Androida
zawodzi przy otwieraniu baz danych innych aplikacji na niektórych ROM-ach producentów, co
sprawiłoby, że VD Google nie czytałby niczego na tych urządzeniach (zobacz
[Architektura](ARCHITECTURE.md), aby poznać powód). Moduł WebUI dodatkowo niesie
`ed25519-mini`, maleńki weryfikator podpisu, który podsystem samoaktualizacji uruchamia, aby
sprawdzić, że każda aktualizacja, którą pobiera, jest podpisana kluczem projektu, zanim
zostanie zastosowana.

- **Kompilowane ze źródeł, nigdy z urządzenia.** Oba narzędzia są budowane z ich oficjalnych
  źródeł w domenie publicznej za pomocą Android NDK, nigdy nie są kopiowane z telefonu ani
  dostarczane jako gotowy pakiet. `sqlite3` jest linkowany wyłącznie z własną biblioteką C
  Androida, więc nie niesie żadnych własnych dołączonych bibliotek.
- **Te same bajty wszędzie.** Identyczny `sqlite3` jest dostarczany w aplikacji (pod
  `assets/bin/`) i w module WebUI (pod `bin/`), więc oba czytają tym samym silnikiem i są
  zgodne.
- **Suma kontrolna jest tożsamością.** Niezależnie od ścieżki, w której znajduje się
  kopia, jest ona prawdziwym narzędziem tylko wtedy, gdy jej SHA-256 pasuje do zapisanej
  wartości.
- **Zapisany ślad audytu.** Każdy katalog ABI niesie `PROVENANCE.json` zapisujący źródło
  (wersja, URL, SHA-256), flagi kompilacji, łańcuch narzędzi oraz SHA-256 dostarczonego
  pliku binarnego. Nic nie jest dołączane bez wpisu, który możesz sprawdzić.

## Pochodzenie

`.github/scripts/build_bin.sh` buduje `sqlite3` w trzech krokach:

1. Pobiera oficjalną **amalgamację SQLite** z `sqlite.org`, pojedynczy plik `sqlite3.c` w
   domenie publicznej, przypięty i zweryfikowany względem zapisanego SHA-256.
2. Kompiluje ją dla każdego ABI za pomocą Android NDK (`clang`, API 26) do powłoki wiersza poleceń `sqlite3`,
   z pominięciem funkcji powłoki interaktywnej (`readline`, `ncurses`), ponieważ VD Google uruchamia
   ją wyłącznie nieinteraktywnie.
3. Usuwa symbole (strip) z każdego pliku binarnego i zapisuje jego `PROVENANCE.json`.

Ponieważ jest budowany względem własnej biblioteki C Androida (`bionic`) i niczego więcej,
plik binarny jest samodzielny: nie ma domknięcia bibliotek współdzielonych do dostarczenia
ani `LD_LIBRARY_PATH` do ustawienia. Jedyne wkompilowane funkcje to standardowy silnik
zapytań oraz FTS5, R*Tree, funkcje matematyczne i tabela `dbstat`. Ładowanie zewnętrznych rozszerzeń jest
wyłączone.

## Pliki

Oryginalna powłoka wiersza poleceń **SQLite**, zbudowana z **amalgamacji SQLite 3.55.0**.
Jeden samodzielny plik binarny na ABI, bez dołączonych bibliotek. Każdy plik binarny, z jego
SHA-256 i rozmiarem:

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

Te same sumy kontrolne są zapisane w każdym `bin/<abi>/PROVENANCE.json`, który jest
dostarczany obok pliku binarnego.

## Weryfikator aktualizacji

Moduł WebUI dostarcza również `ed25519-mini`, jeden mały plik binarny na ABI, pod
`webui/vdlu/verify/<abi>/`. Jest to weryfikator, który podsystem samoaktualizacji
uruchamia, aby sprawdzić podpis Ed25519 każdej aktualizacji przed jej zastosowaniem. Nie
instaluje się niczego, czego klucz projektu nie podpisał. Podobnie jak `sqlite3` jest on
kompilowany ze źródeł (TweetNaCl 20140427, domena publiczna) za pomocą Android NDK, i każdy
katalog ABI niesie własny `PROVENANCE.json` (URL źródła, wersja, flagi kompilacji, łańcuch
narzędzi, SHA-256). Jego kod źródłowy i skrypt kompilacji znajdują się w repozytorium [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Każdy dostarczony weryfikator, z jego SHA-256 i rozmiarem:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Zweryfikuj to samodzielnie

Z pobranej kopii źródła potwierdź każdy dostarczony plik:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Każdy hash musi być zgodny z powyższym zestawieniem, a kopie `sqlite3` z aplikacji i z
WebUI muszą być zgodne ze sobą nawzajem. Aby zaudytować narzędzie od początku do końca,
pobierz ponownie przypięte źródło wymienione w jego `PROVENANCE.json`, zweryfikuj jego
SHA-256, skompiluj je ponownie z zapisanymi flagami i łańcuchem narzędzi i porównaj wynik
z dostarczanym plikiem binarnym. Kompilacja `sqlite3` jest odtwarzalna: te same źródła, flagi i rewizja NDK dają te same bajty, niezależnie od katalogu, w którym jest budowany.

## Integralność podczas flashowania

Moduł WebUI sprawdza samego siebie w trakcie instalacji. Każdy dołączony plik jest
dostarczany obok towarzysza `.sha256`, a `customize.sh` weryfikuje każdy z nich przed
dotknięciem systemu. Jeśli plik został uszkodzony lub `.zip` został obcięty w trakcie
przesyłania, flashowanie zostaje przerwane z czytelnym komunikatem zamiast zainstalowania
uszkodzonego ładunku. Jeśli `sha256sum` na urządzeniu nie rozumie `-c`, to sprawdzenie jest
pomijane z komunikatem, a dołączony `sqlite3` i tak jest porównywany z zapisanym dla niego SHA-256.

## Do czego służy

`sqlite3` jest uruchamiany jako root, na kopii bazy danych wziętej na bok, wyłącznie po
to, by **czytać**. Nigdy nie jest używany do zapisu w żadnej z baz danych Google. Jego
jedynym zadaniem jest umożliwienie VD Google czytania tych samych wartości na każdym
urządzeniu. Jedynym innym dołączanym plikiem binarnym jest weryfikator `ed25519-mini`
opisany powyżej. Moduł WebUI zawiera też `etc/vdgoogle_helper.dex`, mały program pomocniczy kompilowany z `VDGoogle/dex/` w tym repozytorium podczas budowania wydania, używany wyłącznie do pokazywania nazw i ikon aplikacji na liście Atestacje. Aplikacja zawiera też dwie małe biblioteki dołączane podczas budowania APK: `libksusu.so`, kompilowaną z `ksusu.c` w tym repozytorium, oraz `libandroidx.graphics.path.so`, część AndroidX od Google.

Na urządzeniu bez `curl` moduł WebUI pobiera go z tego samego źródła aktualizacji, gdy po raz pierwszy sprawdza aktualizacje. Jego podpisany manifest i SHA-256 są weryfikowane przed użyciem, a sam plik jest przechowywany w `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
