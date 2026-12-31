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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · Polski · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Przewodnik użytkownika VD Google

Przyjazny, kompletny przewodnik po VD Google: co pokazuje, co oznacza każda linia i jak
czytać swoje urządzenie uczciwie. VD Google czyta stan RCS, Google Wallet / Google Pay oraz atestacji
Play Integrity, o które proszą aplikacje, i wyjaśnia każdy element prostymi słowami. Czyta tylko na twoim urządzeniu i nigdy niczego nie zmienia, chyba że o to poprosisz.

## Spis treści

- [1. Czym jest VD Google](#1-czym-jest-vd-google)
- [2. Czym nie jest](#2-czym-nie-jest)
- [3. Wymagania](#3-wymagania)
- [4. Aplikacja czy WebUI](#4-aplikacja-czy-webui)
- [5. Instalacja i pierwsze uruchomienie](#5-instalacja-i-pierwsze-uruchomienie)
- [6. Karty](#6-karty)
  - [6.1 O aplikacji](#61-o-aplikacji)
  - [6.2 RCS](#62-rcs)
  - [6.3 Portfel](#63-portfel)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Atestacje](#65-atestacje)
  - [6.6 Aktualizacje](#66-aktualizacje)
- [7. Wyeksportuj swój raport](#7-wyeksportuj-swój-raport)
- [8. Działania, które zmieniają stan](#8-działania-które-zmieniają-stan)
- [9. Język i motyw](#9-język-i-motyw)
- [10. Najczęściej zadawane pytania](#10-najczęściej-zadawane-pytania)

## 1. Czym jest VD Google

VD Google to czytnik. Patrzy na to, co własne aplikacje Google przechowują już na twoim
urządzeniu w trzech sprawach, i wyjaśnia każdą z nich, abyś naprawdę ją zrozumiał:

- **RCS**: czy nowoczesny czat naprawdę działa na twojej linii, z kim możesz czatować i
  czy Gemini w Google Messages jest gotowy.
- **Google Wallet / Google Pay**: którą aplikację płatniczą masz i czy twoje urządzenie jest
  skonfigurowane, poświadczone i dopuszczone do płatności zbliżeniowych.
- **Atestacje Play Integrity**: które aplikacje poprosiły Androida o udowodnienie, że
  twoje urządzenie jest oryginalne, i czy Google obecnie je certyfikuje.

Wszystko jest czytane lokalnie, przez roota, i pokazywane z wyjaśnieniem. Żadna wartość
nie jest wymyślana: gdy urządzenie nie ma odpowiedzi, VD Google mówi "Nieznane", zamiast
zgadywać.

## 2. Czym nie jest

**VD Google nie jest narzędziem do sprawdzania integralności.** Nie uruchamia ani nie
raportuje żadnego werdyktu basic / device / strong. Ten wynik żyje wyłącznie wewnątrz
zaszyfrowanego tokena, który aplikacja wysyła na swój własny serwer, i nigdy nie jest
przechowywany na urządzeniu, więc żaden uczciwy czytnik nie może go pokazać. Narzędzia,
które twierdzą, że wyświetlają twój "werdykt Play Integrity" lokalnie, pokazują ci
zbuforowane zgadywanie lub żądanie, które same wykonały, a nie prawdziwą odpowiedź.

VD Google również niczego nie podszywa, nie ukrywa ani nie fałszuje. Czyta prawdę. Jeśli
jakaś wartość wygląda dla ciebie na błędną, celem tego przewodnika jest wyjaśnienie,
dlaczego prawda tak wygląda.

## 3. Wymagania

- **Android 8.0 (API 26) lub nowszy.**
- **Root.** Dane, które czyta VD Google, żyją w chronionych, wyłącznie systemowych
  obszarach Androida, osiągalnych tylko z rootem. Działa każde nowoczesne rozwiązanie
  roota: KernelSU, KernelSU Next, APatch lub Magisk.
- **Zero telemetrii.** Aplikacja nie deklaruje żadnych uprawnień. WebUI łączy się z siecią tylko po to, by pobrać własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania, nigdy po to, by wysłać twoje dane.

## 4. Aplikacja czy WebUI

VD Google jest dostarczany na dwa sposoby i pokazują one dokładnie te same informacje:

- **Aplikacja (APK).** Zwykła aplikacja Androida, którą instalujesz i otwierasz. Prosi o
  roota za pierwszym razem, jak każda aplikacja rootowa.
- **Moduł WebUI (ZIP).** Zainstaluj go w swoim menedżerze roota (KernelSU, APatch lub
  Magisk) i otwórz go stamtąd. Nic nie jest instalowane jako aplikacja, działa wewnątrz
  WebUI twojego menedżera roota.

Wybierz to, co wolisz. Ekrany, sformułowania i eksportowany raport są identyczne między
tymi dwoma. Moduł WebUI dodaje jeden ekran, którego aplikacja nie potrzebuje: kartę
**Aktualizacje**, która utrzymuje sam moduł w aktualności (aplikacja aktualizuje się jak
każda zainstalowana aplikacja). Zobacz [6.6 Aktualizacje](#66-aktualizacje).

## 5. Instalacja i pierwsze uruchomienie

**Aplikacja:** zainstaluj APK i otwórz ją. Za pierwszym razem przyznaj roota, gdy
poprosi twój menedżer roota. Jeśli odmówisz lub odrzucisz roota, VD Google pokazuje ekran
wyjaśniający, dlaczego root jest wymagany, i oferuje ponowną próbę.

**WebUI:** zainstaluj ZIP jako moduł w swoim menedżerze roota, a następnie otwórz WebUI
modułu z menedżera. Każda karta odczytuje swoje dane, gdy ją otworzysz.

W aplikacji możesz wybrać swój język przy pierwszym otwarciu i zmienić go później z ikony koła zębatego u góry. WebUI używa języka systemu, a zmienić go możesz na karcie O aplikacji.

## 6. Karty

Jest pięć kart do odczytu, na dole w aplikacji i u góry w WebUI: O aplikacji, DroidGuard, RCS, Portfel i Atestacje.
Jako pierwsza otwiera się karta O aplikacji. Moduł WebUI dodaje szóstą kartę, Aktualizacje, do
własnej samoaktualizacji.

### 6.1 O aplikacji

Czym jest aplikacja, obietnica prywatności, wersja i linki. Przeczytaj raz sekcję
prywatności: to cały sens aplikacji.

### 6.2 RCS

To najbogatsza karta. Znaczniki czasu są zawsze pokazywane w strefie czasowej twojego
urządzenia, z oznaczoną strefą.

- **Połączenie**: jedna linia, która mówi prawdę. Jest wyliczana z rzeczywistej
  konfiguracji czatu i silnika provisioningu, więc mówi Połączono, gdy RCS rzeczywiście
  działa na twojej linii, nawet na nowszym Androidzie, gdzie starsze flagi kłamią. **W
  razie wątpliwości ufaj tej linii.**
- **Operator**: operator komórkowy twojej linii (nazwa i MCC/MNC), pobrany z twojej
  karty SIM z danymi w telefonach dual-SIM.
- **Flaga dostępności (w pamięci podręcznej)**: zbuforowana flaga, którą aplikacja do wiadomości
  utrzymuje dla twojego własnego numeru. Może pozostać nieaktualna po tym, jak RCS już
  działa, więc "Nie" tutaj nie oznacza, że RCS jest wyłączony. Ufaj linii Połączenie
  powyżej.
- **Twój numer RCS**: numer zarejestrowany dla RCS, domyślnie zamaskowany. Dotknij oka
  (**Pokaż** w WebUI), aby go zobaczyć.
- **Stan provisioningu (w pamięci podręcznej)** i **Wersja konfiguracji**: wartości wewnętrzne,
  które utrzymuje aplikacja do wiadomości. Mogą pokazywać 0, nawet gdy RCS działa.
  Zobacz uwagę o operatorze a zapleczu Google poniżej.
- **Kontakty obsługujące RCS**: ilu z twoich kontaktów jest obecnie znanych jako
  obsługujący czat RCS.
- **Flaga funkcji (w pamięci podręcznej)**: czy aplikacja do wiadomości ma włączoną funkcję RCS.
  Flaga jest zbuforowana, więc może być opóźniona.
- **Uprawnienie operatora**, **Obecność (UCE)**, **Usługa IMS obecna**: opisują one
  ścieżkę RCS *operatora* (sieć IMS operatora). "Nie" tutaj jest normalne, gdy
  twój RCS działa przez własne zaplecze Google zamiast przez operatora. Zobacz poniżej.
- **Gemini**: czy Gemini w Google Messages jest gotowy: **Magic Compose** (pomoc w
  pisaniu od Gemini), **AICore** (silnik na urządzeniu uruchamiający Gemini Nano) oraz
  **Czat Gemini**, który jest dostarczany przez RCS, a więc wymaga połączonego RCS.
- **Znaczniki czasu**: provisioning, synchronizacja, ostatnia wiadomość, wygaśnięcie
  tokena i więcej.

**RCS operatora a zaplecze Google.** Są dwa sposoby, w jakie RCS dociera do twojego
telefonu. Jeden to RCS *twojego operatora* przez jego sieć IMS, drugi to *własne zaplecze
Google* (Jibe), które działa niezależnie od operatora. Jeśli twój RCS działa przez
zaplecze Google, jak u większości ludzi, to linie po stronie operatora (uprawnienie
operatora, obecność/UCE, usługa IMS, wersja konfiguracji) są naprawdę "Nie" lub "0" i to
jest poprawne, a nie nieaktualna pamięć podręczna. Twój RCS mógł działać tak od lat. Linia
Połączenie jest tym, co mówi ci, że działa.

### 6.3 Portfel

- **Urządzenie poświadczone**: czy Google uznał to urządzenie za wystarczająco
  oryginalne i bezpieczne, by przechowywać karty płatnicze. To ostatni wynik, który Google
  zapisał na tym urządzeniu, więc może być opóźniony wobec aplikacji Wallet, dopóki Google
  nie sprawdzi ponownie. Jeśli zapisanego wyniku brakuje, VD Google pokazuje **Nieznane**,
  a nie mylące "Nie".
- **Ostatnio sprawdzone**: kiedy ta kontrola bezpieczeństwa ostatnio się zakończyła.
- **Portfel Google zainstalowany**, **Google Pay zainstalowane**: którą aplikację płatniczą
  masz. Google dzieli płatności między Google Wallet i Google Pay w zależności od kraju, więc
  możesz mieć jedną, drugą albo obie.
- **Blokada Google Pay**: powód zapisany przez Google Pay podczas blokowania tego
  urządzenia. `ROOTED_DEVICE` oznacza, że aplikacja uważa urządzenie za zrootowane. "-"
  oznacza, że nie zapisano żadnej blokady, a nie że urządzenie zostało zatwierdzone.
- **Data blokady Google Pay**: Kiedy Google Pay zapisał blokadę. Aplikacja może od razu wrócić do ekranu blokady bez ponownego sprawdzania, więc późniejsza poprawka może nie być widoczna. Wyczyszczenie danych Google Pay powoduje ponowne sprawdzenie, ale wylogowuje z aplikacji. To sprawdzenie jest niezależne od sprawdzenia Portfela: urządzenie może mieć pozytywny wynik atestacji i nadal być zablokowane.
- **Portfel szybkiego dostępu**: czy obecny jest własny skrót portfela Androida, ten na ekranie blokady i w menu zasilania. Jest odrębny od dwóch powyższych aplikacji.
- **Dozwolone do płatności**: czy Google obecnie zezwala temu urządzeniu na dodawanie lub
  używanie kart płatniczych, wraz z liczbą aplikacji, które o to poprosiły i uzyskały zgodę.
  Jest to wyprowadzane z zapisanych w pamięci podręcznej werdyktów płatności dla
  poszczególnych aplikacji na tym urządzeniu, więc pozostaje **Nieznane**, dopóki jakaś
  aplikacja nie poprosi.
- **Sprzęt NFC**, **Usługa Portfela**, **Płatności zbliżeniowe**, **Blokada ekranu
  zaakceptowana**, **Kiedykolwiek dodano kartę**: elementy, które umożliwiają płatność
  zbliżeniową.

### 6.4 DroidGuard

- **Certyfikowane przez Play Protect**: czy Google Play rozpoznaje twoje urządzenie jako
  certyfikowane (certyfikacja pokazywana w Sklepie Play).
- **Pamięć podręczna atestacji**: atestacje Play Integrity i DroidGuard, które twoje
  urządzenie zbuforowało, każda z informacją, kiedy wygasa.

### 6.5 Atestacje

Historia tego, które aplikacje żądały Play Integrity na twoim urządzeniu: ikona, nazwa,
kiedy ostatnio pytały i ile żądań wysłały w bieżącym oknie. Pozwala to stwierdzić, czy dana aplikacja sprawdza
integralność, czy nie. Użyj pola wyszukiwania, aby filtrować po nazwie aplikacji lub
pakiecie.

### 6.6 Aktualizacje

*Tylko moduł WebUI.* VD Google utrzymuje moduł w aktualności z karty Aktualizacje. Sprawdza,
czy jest nowa podpisana wersja, i stosuje ją w miejscu, przyrostowo, pobierając tylko te
pliki, które się zmieniły, i pokazując postęp, który możesz anulować. Automatyczne aktualizacje są domyślnie włączone: moduł szuka ich przy uruchamianiu urządzenia i przy otwieraniu WebUI, a znalezione stosuje. Jedno i drugie możesz wyłączyć w tej karcie. To jedyna część VD Google, która korzysta z sieci, i
odbiera ona wyłącznie własne podpisane aktualizacje (a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania), nigdy nie wysyła niczego o tobie.
Aplikacja (APK) nie ma takiej karty, więc aktualizujesz ją jak każdą zainstalowaną aplikację.

## 7. Wyeksportuj swój raport

Eksport zapisuje raport **JSON** ze stanem twojego urządzenia, RCS i Wallet,
w tym z wynikiem atestacji Wallet. Nie obejmuje on aplikacji z karty Atestacje ani certyfikacji Play Protect. W aplikacji ikona zapisu zapisuje go do wybranego przez ciebie pliku, a ikona udostępniania wysyła go do innej aplikacji. W WebUI ikona eksportu zapisuje go w `Download/VDGoogle/`. Raport nie zawiera **żadnego numeru
telefonu, żadnych danych uwierzytelniających ani żadnych treści osobistych**: jest
oczyszczany przed zapisaniem. Zawiera też sekcję **diagnostyczną** (nazwy
schematów, liczby, wersje i flagi funkcji RCS, nigdy twoje dane), która pomaga rozwiązywać problemy specyficzne
dla urządzenia. Aplikacja i WebUI zapisują ten sam raport.

## 8. Działania, które zmieniają stan

VD Google jest w większości tylko do odczytu, ale może wykonać jedno **działanie
sanityzujące**: wyczyszczenie zbuforowanego wyniku atestacji Google Wallet / Google Pay, co pozwala
przyszłej ponownej kontroli zacząć od nowa. W trakcie tego działania Usługi Google Play na chwilę się restartują. Każde działanie, które zmienia stan, prosi cię
najpierw o potwierdzenie i jest zapisywane w lokalnym logu JSON na urządzeniu. Nic nie
opuszcza twojego telefonu.

## 9. Język i motyw

VD Google mówi w 22 językach. W aplikacji wybierz swój przy pierwszym uruchomieniu lub zmień go w
dowolnej chwili z ikony koła zębatego (dostępnej również na ekranie odmowy roota). W WebUI zmień go na karcie O aplikacji, która ma też suwak skali interfejsu. Ikona
jasności przełącza między trybem jasnym a ciemnym, a w WebUI może też dostosowywać się do systemu.

## 10. Najczęściej zadawane pytania

**RCS mówi Połączono, ale kilka linii mówi Nie lub 0. Dlaczego?** Ponieważ twój RCS
działa przez własne zaplecze Google, a nie przez operatora. Linie po stronie operatora są
poprawnie negatywne. Zobacz [6.2 RCS](#62-rcs).

**Urządzenie poświadczone mówi Nieznane.** Zbuforowanego wyniku Wallet brakuje na twoim
urządzeniu. To uczciwe: VD Google nie pokaże "Nie", którego nie może poprzeć.

**Gdzie jest mój werdykt Play Integrity?** Nie ma go na twoim urządzeniu. Zobacz
[2. Czym nie jest](#2-czym-nie-jest).

**Czy działa bez roota?** Nie. Dane żyją w obszarach wyłącznie systemowych.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
