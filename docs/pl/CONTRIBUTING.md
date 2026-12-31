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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · Polski · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Współtworzenie

Dziękujemy za zainteresowanie VD Google. Wkład jest mile widziany: tłumaczenia, zgłoszenia
błędów, dokumentacja i kod.

## Zasady podstawowe

- **VD Google czyta prawdę i nigdy niczego nie fałszuje.** Wkład musi to zachować.
  Prawdziwy wynik negatywny pozostaje negatywny, nieaktualna pamięć podręczna jest
  oznaczana jako zbuforowana, brakująca wartość to Nieznane. Nie łagodź odczytu, by
  wyglądał ładniej.
- **Prywatność jest absolutna.** Aplikacja nie deklaruje żadnych uprawnień i czyta wyłącznie
  na urządzeniu. WebUI sięga do sieci tylko po jedno, aby pobrać własne podpisane
  aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania. Niech tak zostanie: nigdy nie dodawaj
  uprawnienia do aplikacji, nigdy nie dodawaj telemetrii i nigdy nie wysyłaj niczego o
  użytkowniku poza urządzenie.
- **Aplikacja i WebUI są identyczne.** Każda zmiana tego, co jest pokazywane, lub
  eksportowanego raportu musi trafić do obu, z tym samym sformułowaniem. Nigdy nie mogą
  się rozjechać.
- **Etykiety żyją w obu miejscach, w 22 językach.** Każdy tekst widoczny dla użytkownika jest
  zdefiniowany dla aplikacji (`res/values*/strings.xml`) i dla WebUI (`webroot/lang/`).
  Jeśli dodajesz lub zmieniasz etykietę, zaktualizuj wszystkie języki.

## Tłumaczenia

Tłumaczenia to najłatwiejszy i najcenniejszy wkład. Readme jest tłumaczone na język
(`README.<lang>.md`), teksty aplikacji i WebUI na język, a ta dokumentacja pod
`docs/<lang>/`. Zachowuj spójność terminologii w obrębie języka, dopasuj się do
istniejącego tonu i nigdy nie tłumacz maszynowo terminu technicznego, którego nie jesteś
pewien.

## Zgłaszanie błędu

Otwórz zgłoszenie z modelem swojego urządzenia, wersją Androida oraz (jeśli dotyczy
odczytu) **eksportem** (nie zawiera żadnych danych osobowych). Sekcja diagnostyczna
eksportu jest stworzona dokładnie do tego.

## Kod

- Buduj release, nigdy debug. Testuj na prawdziwym, zrootowanym urządzeniu.
- Nie umieszczaj komentarzy w kodzie, nazwy wyjaśniają intencję. Jedynym nagłówkiem jest
  baner licencyjny na górze każdego pliku źródłowego.
- Dopasuj się do istniejącego stylu i utrzymuj zmiany w jednym temacie.

## Licencja

Współtworząc, zgadzasz się, że twój wkład jest licencjonowany na warunkach projektowej
**GNU AGPL-3.0-or-later**.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
