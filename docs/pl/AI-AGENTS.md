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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · Polski · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agenci AI

VD Google zamienia własne zapisy Google na urządzeniu w coś, co **agent AI może odczytać w jednym kroku**. Zamiast otwierać kilka aplikacji i baz danych Google i zgadywać ich znaczenie, agent czyta jeden ustrukturyzowany **eksport** i wie dokładnie, co urządzenie zgłasza na temat RCS i Google Wallet / Google Pay.

Ta strona rozwija pomysł przedstawiony w README.

## Eksport

Zarówno aplikacja, jak i WebUI tworzą ten sam eksport JSON:

- **Aplikacja**: akcja **Eksportuj** udostępnia lub zapisuje raport.
- **WebUI**: akcja **Eksportuj** zapisuje go w `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Oba mają ten sam schemat, ponieważ aplikacja i WebUI są utrzymywane jako identyczne. Nic nie jest nigdzie wysyłane: eksport jest zapisywany na urządzeniu i tam pozostaje.

## Co się w nim znajduje

Eksport to jeden obiekt JSON z następującymi kluczami najwyższego poziomu:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: co utworzyło raport, z jakiego interfejsu (aplikacja lub WebUI), wersję schematu i kiedy, w oznaczonej strefie czasowej urządzenia.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: główne werdykty jako zwykłe true lub false albo null, gdy urządzenie nie udziela odpowiedzi, dzięki czemu agent odczytuje odpowiedź bez wyprowadzania jej ze szczegółów poniżej.
- `device`: producent, model, wersja Androida i poziom SDK.
- `rcs`: dostępność, stan, wersja konfiguracji, zgodne kontakty, autoryzacja operatora, obecność (UCE) i powiązane znaczniki czasu.
- `wallet`: która aplikacja płatnicza jest zainstalowana (Google Wallet i Google Pay), atestacja płatności, podsumowanie listy dozwolonych płatności (ile aplikacji, które poprosiły Google o werdykt płatności na tym urządzeniu, zostało dopuszczonych), sprzęt NFC, stan płatności zbliżeniowych, akceptacja blokady ekranu oraz czy kiedykolwiek dodano kartę. Pokazuje też powód zapisany przez Google Pay, jeśli zablokowało urządzenie.
- `diagnostics`: sekcja autodiagnostyki, stworzona do zgłoszeń błędów.

Eksport nie zawiera **żadnych danych osobowych**: żadnego numeru telefonu, żadnych poświadczeń, żadnej treści wiadomości, żadnej nazwy kontaktu. Każda wartość to uczciwy odczyt: prawdziwy wynik negatywny pozostaje `false`, a brakująca wartość to `null`. `available`, `state` i `featureEnabled` to flagi, które Google przechowuje w pamięci podręcznej i które mogą być opóźnione, więc ufaj `rcsConnected`.

## Tylko do odczytu, z jedną rejestrowaną akcją

VD Google czyta. Jedynym wyjątkiem jest akcja sanityzacji (wyczyszczenie zapisanego w pamięci podręcznej wyniku atestacji Google Wallet / Google Pay, aby wymusić ponowne sprawdzenie). Każda akcja zmieniająca stan prosi o potwierdzenie na urządzeniu i jest zapisywana w lokalnym dzienniku akcji w formacie JSON. Agent sterujący WebUI widzi to samo potwierdzenie i ten sam dziennik, nie ma ukrytej, nierejestrowanej ścieżki.

## Plik, a nie usługa sieciowa

VD Google nie udostępnia żadnego API sieciowego ani gniazda dla twoich danych: aplikacja nie deklaruje żadnych uprawnień, a WebUI łączy się z siecią tylko po to, by pobrać własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania. Agent korzysta z **pliku eksportu**, nie wywołuje usługi. To jest gwarancja prywatności, zachowana nawet przy automatyzacji.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
