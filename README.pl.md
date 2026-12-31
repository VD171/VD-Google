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

# VD Google

<p align="center">
  <img src="images/logo-wordmark.png" alt="VD Google" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/VD-Google?label=release&color=0969da" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/VD-Google/releases"><img src="https://img.shields.io/github/downloads/VD171/VD-Google/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/VD-Google/stargazers"><img src="https://img.shields.io/github/stars/VD171/VD-Google?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>Twoje usługi Google, odczytane na urządzeniu. Nic z tego, co widzisz, nigdy go nie opuszcza.</b><br>
  VD Google pokazuje, co sam Google zapisuje w telefonie na temat RCS, Wallet i Play Integrity, i wyjaśnia każdą pozycję, bez wysyłania czegokolwiek gdziekolwiek.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-USER-GUIDE">Przewodnik użytkownika</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-ARCHITECTURE">Architektura</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-PRIVACY">Prywatność</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-BINARIES">Wbudowane pliki binarne</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pl-FILE-STRUCTURE">Struktura plików</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · Polski · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/pl/about.png" height="420"/>
  <img src="docs/screenshots/pl/droidguard.png" height="420"/>
  <img src="docs/screenshots/pl/rcs.png" height="420"/>
  <img src="docs/screenshots/pl/wallet.png" height="420"/>
  <img src="docs/screenshots/pl/attestations.png" height="420"/>
</p>

---

## Aplikacja lub WebUI

Każde wydanie jest dostępne w dwóch postaciach, a obie odczytują te same informacje na Twoim urządzeniu:

- **App**: plik `.apk`, zwykła aplikacja na Androida.
- **WebUI**: plik `.zip`, moduł, który instalujesz w menedżerze roota (KernelSU, APatch lub Magisk) i stamtąd otwierasz.

W obu przypadkach wymagany jest root.

## Co pokazuje

### RCS
Czy RCS jest dostępny dla Twojej linii, Twój numer RCS, stan RCS, wersja konfiguracji, ilu Twoich kontaktów obsługuje RCS, uprawnienie operatora, obecność (UCE) oraz powiązane znaczniki czasu (provisioning, synchronizacja, ostatnia wiadomość, wygaśnięcie tokena i więcej). Pokazuje też, czy Gemini w Google Messages jest gotowy: Magic Compose (pomoc Gemini w pisaniu), silnik SI na urządzeniu (AICore, na którym działa Gemini Nano) oraz czat Gemini, dostarczany przez RCS.

### Google Wallet i Google Pay
Która aplikacja płatnicza jest zainstalowana, Google Wallet czy Google Pay (Google dzieli płatności między te dwie w zależności od kraju), czy Twoje urządzenie jest poświadczone i dopuszczone do płatności, czy ma sprzęt NFC, stan usługi płatności i płatności zbliżeniowych, czy Twoja blokada ekranu jest akceptowana oraz czy kiedykolwiek dodano kartę. Pokazuje też powód zapisany przez Google Pay, jeśli zablokowało urządzenie.

### DroidGuard
Czy Google Play rozpoznaje to urządzenie jako certyfikowane. To certyfikat Play Protect widoczny w Sklepie Play. Atestacje, które to urządzenie przechowuje w pamięci podręcznej dla Play Integrity i DroidGuard. Pokazany czas to moment wygaśnięcia każdej z nich.

### Atestacje (Play Integrity)
Aplikacje, które niedawno poprosiły Google Play Integrity o poręczenie za Twoje urządzenie, każda ze swoją ikoną, nazwą, pełnym czasem ostatniego żądania oraz liczbą żądań w bieżącym oknie.

Każda pozycja zawiera krótkie wyjaśnienie prostym językiem, co naprawdę oznacza.

## Prywatność: brak telemetrii

Aplikacja VD Google nie deklaruje **żadnych uprawnień**, nawet dostępu do internetu, a nic z tego, co odczytuje, nigdy nie opuszcza Twojego urządzenia: żadnej telemetrii, żadnej analityki. Możesz to sprawdzić w manifeście i w kodzie źródłowym. Moduł WebUI może pobrać przez sieć własne podpisane aktualizacje, a na urządzeniu bez `curl` także podpisaną kopię tego narzędzia do pobierania. Jedyne, co kiedykolwiek wysyła, to żądania tych plików.

## Wymagania

- Android 8.0 (API 26) lub nowszy.
- Działa na urządzeniach arm, arm64, x86 i x86_64: telefonach, tabletach, emulatorach i ChromeOS.
- **Wymagany jest root.** Powyższe informacje znajdują się w chronionych, dostępnych tylko dla systemu obszarach Androida. VD Google odczytuje je z dostępem superużytkownika i nie robi z nimi nic więcej. Bez roota aplikacja pokazuje tylko ekran wyjaśniający, dlaczego root jest potrzebny.

## Znaczniki czasu

Wszystkie godziny są wyświetlane w bieżącej strefie czasowej urządzenia, a strefa jest zawsze podana.

## Agenci AI

VD Google zapisuje pojedynczy **eksport** JSON: ustrukturyzowaną, czytelną maszynowo migawkę tego, co Google zapisuje na Twoim urządzeniu o RCS i Google Wallet / Google Pay, bez żadnych danych osobowych. Agent audytujący urządzenie czyta ten jeden plik zamiast ręcznie przeszukiwać kilka aplikacji i baz danych Google. Aplikacja i WebUI tworzą dokładnie ten sam schemat, a tworzenie eksportu nigdy nie korzysta z sieci. Zobacz [docs/pl/AI-AGENTS.md](docs/pl/AI-AGENTS.md).

## Budowanie

Zawsze release, nigdy debug. Aplikacja na Androida buduje się z `VDGoogle/` poleceniem `./gradlew assembleRelease`, moduł WebUI pakuje się za pomocą `webui/package.sh`. Natywny plik binarny `sqlite3` jest kompilowany z amalgamacji SQLite w domenie publicznej za pomocą Android NDK i odnotowany z jego SHA-256. Zobacz [Współtworzenie](docs/pl/CONTRIBUTING.md), [Wbudowane pliki binarne](https://github.com/VD171/VD-Google/wiki/pl-BINARIES) oraz [wiki](https://github.com/VD171/VD-Google/wiki/pl-Home).

## Aktualizacje przyrostowe (VDLU)

VD Google zawiera silnik **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (wbudowany w `webui/vdlu/`): moduł WebUI aktualizuje się, pobierając tylko zmienione pliki (bloby adresowane treścią oraz podpisany `manifest.json`), zamiast pobierać cały `.zip` od nowa. Profil **hardened** czyni podpis ed25519 obowiązkowym i blokuje downgrade, a pełny `.zip` pozostaje ważny jako zapas. Aplikacja `.apk` nie jest tym dotknięta i zachowuje odczyty na urządzeniu bez żadnych uprawnień.

- **Na żywo, bez ponownego flashowania**: aktualizacja jest stosowana w miejscu, gdy otwierasz WebUI, albo z karty Aktualizacje, a `service.sh` sprawdza też aktualizacje w tle przy rozruchu. Gdy żaden feed nie jest osiągalny, nic nie robi.
- **Stan** mieszka w `/data/adb/vdgoogle/vdlu/`, poza modułem, więc przetrwa ponowne flashowanie.
- **WebUI**: karta **Aktualizacje** z powiadomieniem postępu i anulowaniem, automatyczna aktualizacja jest domyślnie włączona i można ją tam wyłączyć.

## Dokumentacja

- **[Wiki](https://github.com/VD171/VD-Google/wiki/pl-Home)**: cała dokumentacja do przeglądania online.
- **[Przewodnik użytkownika](https://github.com/VD171/VD-Google/wiki/pl-USER-GUIDE)**: co odczytuje każdy ekran i co oznacza każdy wynik.
- **[Architektura](https://github.com/VD171/VD-Google/wiki/pl-ARCHITECTURE)** oraz **[Struktura plików](https://github.com/VD171/VD-Google/wiki/pl-FILE-STRUCTURE)**: jak to działa i gdzie wszystko się znajduje.
- **[Prywatność](https://github.com/VD171/VD-Google/wiki/pl-PRIVACY)**: każdy odczyt przechodzi przez root, żadnej telemetrii, nic z tego, co widzisz, nigdy nie opuszcza urządzenia.
- **[Wbudowane pliki binarne](https://github.com/VD171/VD-Google/wiki/pl-BINARIES)**: pochodzenie i SHA-256 każdego wbudowanego pliku binarnego, do pełnego audytu.
- **[Współtworzenie](https://github.com/VD171/VD-Google/wiki/pl-CONTRIBUTING)** oraz **[Bezpieczeństwo](https://github.com/VD171/VD-Google/wiki/pl-SECURITY)**.
- **[Changelog](CHANGELOG.md)** oraz **[Kodeks postępowania](https://github.com/VD171/VD-Google/wiki/pl-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Zobacz także

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: globalne fałszowanie odcisku urządzenia, dla całego urządzenia z zakresem dla poszczególnych aplikacji i z WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: pełna kopia zapasowa i przywracanie aplikacji oraz danych z uprawnieniami root, obsługiwane w całości z poziomu WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: samodzielny demon SSH z uprawnieniami root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: bezproblemowy instalator sideload z uprawnieniami root dla pojedynczych, wsadowych i dzielonych APK, z przełącznikiem weryfikatora Play Protect i fałszowaniem źródła instalacji.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: debuger metod urządzenia, który odczytuje każdą pozycję wszystkimi metodami zdolnymi ją odczytać i porównuje je obok siebie.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: przyrostowy silnik samoaktualizacji bez flashowania, wbudowany w moduły KernelSU, APatch i Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: dom i katalog ekosystemu Androida VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: zbiór danych odcisków `build.prop` urządzeń Pixel (fork od [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: używaj Telegrama jako magazynu obiektów z małego Go CLI.

## Kontakty

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/VD-Google.4803837/
- **GitHub:** @VD171 https://github.com/VD171

## Licencja

**GNU AGPL-3.0-or-later**: zobacz [LICENSE](LICENSE). Copyleft, w tym klauzula sieciowa: kto uruchamia zmodyfikowaną wersję (nawet jako usługę), musi udostępnić jej kod źródłowy. Wybrana celowo, aby forki pozostały otwarte.

## Znaki towarowe

VD Google to niezależny, nieoficjalny projekt. Nie jest powiązany z Google LLC ani przez nie wspierany czy sponsorowany. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" oraz powiązane nazwy i logo są znakami towarowymi Google LLC. VD Google odczytuje tylko to, co już jest na Twoim urządzeniu, i niczego nigdzie nie wysyła.

## Etykiety

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Dołącz do kanału po aktualizacje:** @Priv8_VD https://t.me/Priv8_VD
