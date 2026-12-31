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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · Polski · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Prywatność

Prywatność nie jest funkcją VD Google. Jest całym jego sensem. Ta strona dokładnie
określa, co aplikacja robi, a czego nie robi z twoimi danymi, w prostych słowach, które
możesz zweryfikować.

## Obietnica

- **Nie jest przyznawane żadne uprawnienie internetowe.** Manifest aplikacji nie deklaruje
  żadnych uprawnień: ani internetu, ani pamięci, ani kontaktów, niczego. Nie ma czego
  zezwalać.
- **Nic z tego, co czytasz, nie jest przechowywane, wysyłane ani przesyłane** poza twoje urządzenie. Moduł WebUI może pobierać własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania, ale nie wysyła nic o tobie.
- Każdy odczyt odbywa się **lokalnie, przez roota**, i pozostaje na urządzeniu.

## Dlaczego potrzebuje roota zamiast uprawnień

Stan RCS, Wallet i atestacji, który wyjaśnia VD Google, znajduje się w chronionych,
wyłącznie systemowych obszarach Androida, niewidocznych dla zwykłych aplikacji. VD Google
czyta je za pomocą roota, a nie prosząc cię o szerokie uprawnienia. Root to wąska,
audytowalna droga wejścia, sterta uprawnień czasu wykonania byłaby drogą szeroką i
nieszczelną. Aplikacja wybiera tę wąską.

## Eksport jest oczyszczany

Gdy eksportujesz raport, VD Google oczyszcza go przed zapisaniem:

- **Nigdy nieuwzględniane:** twój numer telefonu, jakiekolwiek dane uwierzytelniające,
  pliki cookie czy tokeny, treść wiadomości, nazwy kontaktów ani surowe bloby możliwości.
- **Pomijane lub maskowane:** klucze i wartości wyglądające jak sekrety są pomijane, a długie ciągi cyfr są zastępowane symbolem zastępczym.
- **Diagnostyka** niesie tylko strukturę (nazwy schematów, liczby, rozmiary, wersje, flagi funkcji RCS).
  Każdy odcisk powiązany z tożsamością, który przypadkiem pojawi się wewnątrz nazwy, jest
  usuwany.

Raport należy do ciebie. Aplikacja zapisuje go tam, gdzie wybierzesz, WebUI zapisuje go w twoim folderze Pobrane, jest udostępniany tylko
jeśli go udostępnisz, i nie zawiera niczego, co cię identyfikuje.

## Działania są wyraźne i logowane

VD Google może wyczyścić zbuforowany wynik atestacji Google Wallet / Google Pay, aby przyszła ponowna
kontrola zaczęła się od nowa, co na chwilę restartuje Usługi Google Play. Każde działanie, które zmienia stan:

1. prosi cię najpierw o potwierdzenie, oraz
2. jest zapisywane w lokalnym logu JSON na urządzeniu.

Żadne takie działanie nigdy nie dociera do sieci i nic, co robi, nie opuszcza twojego telefonu.

## Zweryfikuj to samodzielnie

Nie musisz brać niczego z tego na wiarę:

- Źródło jest publiczne: <https://github.com/VD171/VD-Google>.
- Manifest jest w źródle, potwierdź, że nie deklaruje żadnych uprawnień.
- Content-Security-Policy WebUI jest w źródle, potwierdź, że zezwala tylko na źródło kanału aktualizacji i blokuje wszystkie inne.
- Wbudowane pliki binarne są udokumentowane z sumami kontrolnymi w
  [Wbudowane pliki binarne](BINARIES.md).

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
