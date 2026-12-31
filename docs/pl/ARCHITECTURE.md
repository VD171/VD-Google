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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · Polski · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Architektura

Jak zbudowano VD Google i dlaczego. Ta strona wyjaśnia projekt i jego zasady. Nie
wymienia dokładnych plików, tabel ani zapytań używanych przez poszczególne elementy:
to żyje wyłącznie w kodzie źródłowym, celowo, tak aby aplikacja i dokumentacja nigdy nie
zamieniły się w poradnik dla kogoś, kto chciałby sfałszować te same wartości.

## Cele projektu

1. **Czytaj prawdę.** Pokazuj to, co zapisały już własne aplikacje Google, wyjaśniaj to i
   nigdy nie wymyślaj wartości. Gdy urządzenie nie ma odpowiedzi, napisz Nieznane.
2. **Zero telemetrii.** Aplikacja nie deklaruje żadnych uprawnień, a nic z tego, co czytasz, nigdy nie jest nigdzie wysyłane. Moduł WebUI łączy się z siecią tylko po to, by pobrać własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania. Jego Content-Security-Policy zezwala tylko na to źródło i blokuje wszystkie inne.
3. **Jedno zachowanie, dwie twarze.** Aplikacja i moduł WebUI są utrzymywane w zgodzie
   ze sobą: te same sygnały, te same sformułowania, ten sam eksportowany
   raport.
4. **Uczciwie, nie pochlebnie.** Prawdziwy wynik negatywny jest pokazywany jako
   negatywny, nieaktualna pamięć podręczna jest oznaczana jako zbuforowana, brakująca
   wartość to Nieznane. Wykrywanie nigdy nie jest łagodzone, by wyglądać ładniej.

## Dwie twarze

- **Aplikacja** jest napisana w Kotlinie z Jetpack Compose (Material 3). Uzyskuje roota
  przez `RootService` z biblioteki libsu, uruchamiany przez mały natywny program pomocniczy, który pyta bezpośrednio KernelSU, a w przeciwnym razie używa `su` twojego menedżera roota, i
  czyta wewnątrz tej uprzywilejowanej usługi.
- **Moduł WebUI** to niewielki web root w HTML/JS udostępniany przez twojego menedżera
  roota (KernelSU, APatch lub Magisk). Wykonuje te same odczyty przez mostek roota
  menedżera. Ścisła Content-Security-Policy zezwala tylko na źródło kanału aktualizacji i blokuje wszystkie inne, więc strona nie może wysłać twoich danych na zewnątrz.

Obie twarze zawierają te same teksty w 22 językach, odwzorowane między aplikacją a WebUI, więc etykieta brzmi tak samo w każdej z nich.

## Czytanie baz danych: wbudowany sqlite3

Część stanu, który czyta VD Google, znajduje się w bazach danych SQLite należących do
aplikacji Google. Android dostarcza własny SQLite, ale frameworkowy SQLite jest zawodny
przy otwieraniu skopiowanej na bok bazy innej aplikacji: na niektórych ROM-ach
producentów zawodzi dla *każdej* bazy danych, nie zwracając nic. Aby czytać w ten sam
sposób na każdym urządzeniu, VD Google dołącza własny plik wykonywalny `sqlite3` (arm64, arm32, x86_64 i
x86) i uruchamia zapytania przez niego jako root. Aplikacja i WebUI używają identycznego
pliku binarnego, więc zawsze czytają tym samym silnikiem i otrzymują ten sam wynik.
Pochodzenie i sumy kontrolne tego pliku są udokumentowane w
[Wbudowane pliki binarne](BINARIES.md).

Odczyty kopiują bazę danych na bok przed otwarciem, nigdy nie dotykając żywego pliku, i
nigdy nie kopiują indeksu pamięci współdzielonej, który działająca baza danych może
zgłosić jako uszkodzony.

## Sygnał RCS

Najtrudniejszą częścią uczciwego czytania RCS jest to, że oczywiste flagi kłamią. Prosta
flaga "dostępne", flagi funkcji i stan provisioningu mogą wszystkie czytać się negatywnie
na linii, na której RCS działa idealnie, ponieważ są to pamięci podręczne albo dlatego,
że linia działa na własnym zapleczu Google (Jibe), a nie w sieci IMS operatora. VD Google
wylicza jeden werdykt **Połączenie** z rzeczywistej konfiguracji czatu i silnika
provisioningu, który pozostaje poprawny w różnych wersjach Androida i Google Messages, a
kłamliwe flagi prezentuje wyraźnie oznaczone jako zbuforowane, aby informowały, nie
wprowadzając w błąd. Zobacz [przewodnik użytkownika](USER-GUIDE.md), aby dowiedzieć się,
co oznacza każda linia.

## Eksport

Eksport to oczyszczony zrzut JSON. Przed zapisaniem czegokolwiek uruchamia się sanityzer:
usuwa klucze i wartości, które wyglądają jak dane uwierzytelniające, maskuje długie ciągi
cyfr i nigdy nie emituje twojego numeru telefonu, treści wiadomości, nazw kontaktów ani
surowych blobów możliwości. Sekcja diagnostyczna niesie tylko nazwy schematów,
liczby, rozmiary, wersje i flagi funkcji RCS, a nawet tam każdy odcisk powiązany z tożsamością osadzony w
nazwie jest usuwany. Aplikacja i WebUI produkują ten sam schemat.

## Czego VD Google nigdy nie robi

- Aplikacja nigdy nie deklaruje uprawnienia sieciowego. WebUI łączy się z siecią tylko po to, by pobrać własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania, nigdy po to, by wysłać twoje dane.
- Nigdy nie fabrykuje, nie podszywa się pod ani nie ukrywa żadnej wartości.
- Nigdy nie raportuje werdyktu Play Integrity, ponieważ tego werdyktu nie ma na
  urządzeniu.
- Zmienia stan wyłącznie przez wyraźne, potwierdzone, lokalnie zalogowane działanie.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
