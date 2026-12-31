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
  <b>Vaše služby Google, čtené v zařízení. Nic z toho, co vidíte, ho nikdy neopustí.</b><br>
  VD Google vám ukáže, co si sám Google ve vašem telefonu zaznamenává o třech věcech, a vysvětlí, co jednotlivé položky znamenají, aniž by cokoli kamkoli posílal.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-USER-GUIDE">Uživatelská příručka</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-ARCHITECTURE">Architektura</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-PRIVACY">Soukromí</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-BINARIES">Přibalené binární soubory</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/cs-FILE-STRUCTURE">Struktura souborů</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · Čeština · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/cs/about.png" height="420"/>
  <img src="docs/screenshots/cs/droidguard.png" height="420"/>
  <img src="docs/screenshots/cs/rcs.png" height="420"/>
  <img src="docs/screenshots/cs/wallet.png" height="420"/>
  <img src="docs/screenshots/cs/attestations.png" height="420"/>
</p>

---

## Aplikace nebo WebUI

Každé vydání je dostupné ve dvou podobách a obě čtou totéž ve vašem zařízení:

- **App**: soubor `.apk`, běžná aplikace pro Android.
- **WebUI**: soubor `.zip`, modul, který nainstalujete ve svém správci rootu (KernelSU, APatch nebo Magisk) a odtud jej otevřete.

V obou případech je vyžadován root.

## Co zobrazuje

### RCS
Zda je RCS dostupné pro vaši linku, vaše číslo RCS, stav RCS, verze konfigurace, kolik vašich kontaktů podporuje RCS, oprávnění operátora, přítomnost (UCE) a související časové značky (provisioning, synchronizace, poslední zpráva, vypršení tokenu a další). Také ukazuje, zda je Gemini v Google Messages připraven: Magic Compose (pomoc Gemini s psaním), engine umělé inteligence v zařízení (AICore, na kterém běží Gemini Nano) a chat s Gemini, který je doručován přes RCS.

### Google Wallet a Google Pay
Která platební aplikace je nainstalována, Google Wallet nebo Google Pay (Google rozděluje platby mezi obě podle země), zda je vaše zařízení atestováno a zařazeno na seznam povolených pro platby, zda má hardware NFC, stav platební služby a placení přiložením, zda je váš zámek obrazovky přijat a zda byla někdy přidána karta. Ukazuje také důvod, který aplikace Google Pay uložila, pokud zařízení zablokovala.

### DroidGuard
Zda Google Play rozpoznává toto zařízení jako certifikované. Jde o certifikaci Play Protect zobrazenou v Obchodě Play. Atestace, které má toto zařízení uložené v mezipaměti pro Play Integrity a DroidGuard. Zobrazený čas je okamžik vypršení platnosti každé z nich.

### Atestace (Play Integrity)
Aplikace, které nedávno požádaly Google Play Integrity, aby se za vaše zařízení zaručil, každá se svou ikonou, názvem, úplným časem poslední žádosti a počtem žádostí v aktuálním okně.

Každá položka obsahuje krátké vysvětlení srozumitelným jazykem, co skutečně znamená.

## Soukromí: žádná telemetrie

Aplikace VD Google nedeklaruje **vůbec žádná oprávnění**, dokonce ani přístup k internetu, a nic z toho, co čte, nikdy neopustí vaše zařízení: žádná telemetrie, žádná analytika. Můžete si to ověřit v manifestu a ve zdrojovém kódu. Modul WebUI si přes síť může stáhnout vlastní podepsané aktualizace a na zařízení bez `curl` také podepsanou kopii tohoto nástroje pro stahování. Jediné, co kdy odešle, jsou požadavky na tyto soubory.

## Požadavky

- Android 8.0 (API 26) nebo novější.
- Běží na zařízeních arm, arm64, x86 a x86_64: telefony, tablety, emulátory a ChromeOS.
- **Je vyžadován root.** Výše uvedené informace se nacházejí v chráněných oblastech Androidu přístupných pouze systému. VD Google je čte s přístupem superuživatele a nic jiného s nimi nedělá. Bez rootu aplikace pouze zobrazí obrazovku vysvětlující, proč je root potřeba.

## Časové značky

Všechny časy se zobrazují v aktuálním časovém pásmu vašeho zařízení a pásmo je vždy uvedeno.

## AI agenti

VD Google zapisuje jediný **export** JSON: strukturovaný, strojově čitelný snímek toho, co Google ve vašem zařízení zaznamenává o RCS a Google Wallet / Google Pay, bez jakýchkoli osobních údajů. Agent provádějící audit zařízení přečte tento jediný soubor místo ručního procházení několika aplikací a databází Googlu. Aplikace a WebUI vytvářejí přesně stejné schéma a při vytváření exportu se síť nikdy nepoužije. Viz [docs/cs/AI-AGENTS.md](docs/cs/AI-AGENTS.md).

## Sestavení

Vždy release, nikdy debug. Aplikace pro Android se sestavuje z `VDGoogle/` příkazem `./gradlew assembleRelease`, modul WebUI se balí pomocí `webui/package.sh`. Nativní binární soubor `sqlite3` se kompiluje z amalgamace SQLite ve volném díle pomocí Android NDK a zaznamenává se se svým SHA-256. Viz [Přispívání](docs/cs/CONTRIBUTING.md), [Přibalené binární soubory](https://github.com/VD171/VD-Google/wiki/cs-BINARIES) a [wiki](https://github.com/VD171/VD-Google/wiki/cs-Home).

## Přírůstkové aktualizace (VDLU)

VD Google obsahuje engine **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (vendorovaný v `webui/vdlu/`): modul WebUI se aktualizuje stažením pouze změněných souborů (obsahově adresované bloby plus podepsaný `manifest.json`) místo stažení celého `.zip`. Profil **hardened** činí podpis ed25519 povinným a blokuje downgrady, a celý `.zip` zůstává platný jako záloha. Aplikace `.apk` tím není dotčena a zachovává čtení na zařízení bez jakéhokoli oprávnění.

- **Živě, bez přeflashování**: aktualizace se použije na místě, když otevřete WebUI, nebo ze záložky Aktualizace, a `service.sh` navíc při startu kontroluje aktualizace na pozadí. Není-li dostupný žádný feed, nedělá nic.
- **Stav** žije v `/data/adb/vdgoogle/vdlu/`, mimo modul, takže přežije přeflashnutí.
- **WebUI**: záložka **Aktualizace** s ukazatelem průběhu a zrušením, automatická aktualizace je ve výchozím stavu zapnutá a lze ji tam vypnout.

## Dokumentace

- **[Wiki](https://github.com/VD171/VD-Google/wiki/cs-Home)**: veškerá dokumentace, k procházení online.
- **[Uživatelská příručka](https://github.com/VD171/VD-Google/wiki/cs-USER-GUIDE)**: co každá obrazovka zobrazuje a co každý výsledek znamená.
- **[Architektura](https://github.com/VD171/VD-Google/wiki/cs-ARCHITECTURE)** a **[Struktura souborů](https://github.com/VD171/VD-Google/wiki/cs-FILE-STRUCTURE)**: jak to funguje a kde se co nachází.
- **[Soukromí](https://github.com/VD171/VD-Google/wiki/cs-PRIVACY)**: každé čtení probíhá přes root, žádná telemetrie, nic z toho, co vidíte, nikdy neopustí zařízení.
- **[Přibalené binární soubory](https://github.com/VD171/VD-Google/wiki/cs-BINARIES)**: původ a SHA-256 každého přibaleného binárního souboru, pro úplný audit.
- **[Přispívání](https://github.com/VD171/VD-Google/wiki/cs-CONTRIBUTING)** a **[Zabezpečení](https://github.com/VD171/VD-Google/wiki/cs-SECURITY)**.
- **[Changelog](CHANGELOG.md)** a **[Kodex chování](https://github.com/VD171/VD-Google/wiki/cs-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Viz také

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: globální falšování otisku zařízení, pro celé zařízení s rozsahem pro jednotlivé aplikace a s WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: úplné zálohování a obnovení aplikací a dat pomocí root, ovládané výhradně z WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: samostatný rootovaný SSH démon (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: bezproblémový rootový instalátor pro sideload jednotlivých, dávkových a rozdělených APK, s přepínačem ověřování Play Protect a falšováním zdroje instalace.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: ladicí nástroj metod zařízení, který čte každou položku všemi metodami, jež ji umí přečíst, a porovnává je vedle sebe.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: přírůstkový engine pro samoaktualizaci bez flashování, vložený do modulů KernelSU, APatch a Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: domov a katalog ekosystému Androidu od VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: datová sada otisků `build.prop` z Pixelu (fork od [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: použijte Telegram jako úložiště objektů z drobného Go CLI.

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

## Licence

**GNU AGPL-3.0-or-later**: viz [LICENSE](LICENSE). Copyleft včetně síťové klauzule: kdo provozuje upravenou verzi (i jako službu), musí nabídnout její zdrojový kód. Zvoleno záměrně, aby forky zůstaly otevřené.

## Ochranné známky

VD Google je nezávislý, neoficiální projekt. Není spojen se společností Google LLC, není jí podporován ani sponzorován. „Google", „Google Wallet", „Google Pay", „Google Play", „Play Integrity", „Android" a související názvy a loga jsou ochranné známky společnosti Google LLC. VD Google čte pouze to, co již ve vašem zařízení je, a nikam nic neposílá.

## Štítky

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Připojte se ke kanálu pro aktualizace:** @Priv8_VD https://t.me/Priv8_VD
