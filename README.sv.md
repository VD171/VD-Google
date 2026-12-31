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
  <b>Dina Google-tjänster, lästa på din enhet. Inget av det du ser lämnar den någonsin.</b><br>
  VD Google visar vad Google självt registrerar i din telefon om RCS, Wallet och Play Integrity, och förklarar vad varje post betyder, utan att skicka något någonstans.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-USER-GUIDE">Användarguide</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-ARCHITECTURE">Arkitektur</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-PRIVACY">Integritet</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-BINARIES">Medföljande binärer</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/sv-FILE-STRUCTURE">Filstruktur</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · Svenska · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/sv/about.png" height="420"/>
  <img src="docs/screenshots/sv/droidguard.png" height="420"/>
  <img src="docs/screenshots/sv/rcs.png" height="420"/>
  <img src="docs/screenshots/sv/wallet.png" height="420"/>
  <img src="docs/screenshots/sv/attestations.png" height="420"/>
</p>

---

## App eller WebUI

Varje version finns i två former, och båda läser samma saker på din enhet:

- **App**: `.apk`-filen, en vanlig Android-app.
- **WebUI**: `.zip`-filen, en modul som du flashar i din root-hanterare (KernelSU, APatch eller Magisk) och öppnar därifrån.

I båda fallen krävs root.

## Vad den visar

### RCS
Om RCS är tillgängligt för din linje, ditt RCS-nummer, RCS-tillståndet, konfigurationsversionen, hur många av dina kontakter som stöder RCS, operatörsbehörigheten, närvaron (UCE) och de relaterade tidsstämplarna (provisionering, synkronisering, senaste meddelande, tokenutgång med mera). Visar också om Gemini i Google Messages är redo: Magic Compose (Geminis skrivhjälp), AI-motorn på enheten (AICore, som kör Gemini Nano) och Gemini-chatten, som levereras via RCS.

### Google Wallet och Google Pay
Vilken betalapp som är installerad, Google Wallet eller Google Pay (Google fördelar betalningar mellan de två beroende på land), om din enhet är attesterad och tillåten för betalningar, om den har NFC-hårdvara, tillståndet för betaltjänsten och betalning genom att hålla mot, om ditt skärmlås accepteras och om ett kort någonsin har lagts till. Orsaken som Google Pay sparade om appen blockerade enheten visas också.

### DroidGuard
Om Google Play känner igen den här enheten som certifierad. Det är Play Protect-certifieringen som visas i Play Butik. Attesteringar som den här enheten har cachat för Play Integrity och DroidGuard. Tiden som visas är när var och en upphör att gälla.

### Attesteringar (Play Integrity)
Apparna som nyligen bad Google Play Integrity att gå i god för din enhet, var och en med sin ikon, sitt namn, den fullständiga tiden för sin senaste begäran och hur många begäranden den gjorde i det aktuella fönstret.

Varje post åtföljs av en kort förklaring på vanligt språk om vad den egentligen betyder.

## Integritet: ingen telemetri

VD Google-appen deklarerar **inga behörigheter alls**, inte ens internetåtkomst, och inget av det den läser lämnar någonsin din enhet: ingen telemetri, ingen analys. Du kan kontrollera detta i manifestet och i källkoden. WebUI-modulen kan hämta sina egna signerade uppdateringar över nätverket och, på en enhet utan `curl`, en signerad kopia av det nedladdningsverktyget. Förfrågningar om de filerna är det enda den någonsin skickar.

## Krav

- Android 8.0 (API 26) eller senare.
- Körs på arm-, arm64-, x86- och x86_64-enheter: telefoner, surfplattor, emulatorer och ChromeOS.
- **Root krävs.** Informationen ovan finns i skyddade områden i Android som endast systemet kommer åt. VD Google läser den med superanvändaråtkomst och gör inget annat med den. Utan root visar appen bara en skärm som förklarar varför root behövs.

## Tidsstämplar

Alla tider visas i enhetens aktuella tidszon, och tidszonen anges alltid.

## AI-agenter

VD Google skriver en enda JSON-**export**: en strukturerad, maskinläsbar ögonblicksbild av vad Google registrerar på din enhet om RCS och Google Wallet / Google Pay, utan några personuppgifter i den. En agent som granskar en enhet läser den enda filen i stället för att manuellt skrapa flera Google-appar och databaser. Appen och WebUI producerar exakt samma schema, och att skapa exporten rör aldrig nätverket. Se [docs/sv/AI-AGENTS.md](docs/sv/AI-AGENTS.md).

## Bygga

Alltid release, aldrig debug. Android-appen byggs från `VDGoogle/` med `./gradlew assembleRelease`, WebUI-modulen paketeras med `webui/package.sh`. Den nativa binären `sqlite3` kompileras från SQLite-amalgamationen (allmän egendom) med Android NDK och registreras med sitt SHA-256. Se [Bidra](docs/sv/CONTRIBUTING.md), [Medföljande binärer](https://github.com/VD171/VD-Google/wiki/sv-BINARIES) och [wikin](https://github.com/VD171/VD-Google/wiki/sv-Home).

## Inkrementella uppdateringar (VDLU)

VD Google levererar motorn **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (vendorerad i `webui/vdlu/`): WebUI-modulen uppdaterar sig själv genom att bara hämta de filer som ändrats (innehållsadresserade blobbar plus en signerad `manifest.json`), i stället för att ladda ner hela `.zip` igen. **hardened**-profilen gör ed25519-signaturen obligatorisk och blockerar nedgraderingar, och den fullständiga `.zip` förblir giltig som reserv. Appen `.apk` påverkas inte och behåller sina läsningar på enheten utan någon behörighet.

- **Live, utan omflashning**: en uppdatering tillämpas på plats när du öppnar WebUI eller från fliken Uppdateringar, och `service.sh` kontrollerar dessutom i bakgrunden vid uppstart. När inget flöde kan nås gör den ingenting.
- **Tillståndet** bor i `/data/adb/vdgoogle/vdlu/`, utanför modulen, så det överlever en omflashning.
- **WebUI**: en flik **Uppdateringar** med förloppsavisering och möjlighet att avbryta, automatisk uppdatering är på som standard och kan stängas av där.

## Dokumentation

- **[Wiki](https://github.com/VD171/VD-Google/wiki/sv-Home)**: all dokumentation, läsbar online.
- **[Användarguide](https://github.com/VD171/VD-Google/wiki/sv-USER-GUIDE)**: vad varje skärm läser och vad varje resultat betyder.
- **[Arkitektur](https://github.com/VD171/VD-Google/wiki/sv-ARCHITECTURE)** och **[Filstruktur](https://github.com/VD171/VD-Google/wiki/sv-FILE-STRUCTURE)**: hur det fungerar och var allt finns.
- **[Integritet](https://github.com/VD171/VD-Google/wiki/sv-PRIVACY)**: varje läsning går via root, ingen telemetri, inget av det du ser lämnar någonsin enheten.
- **[Medföljande binärer](https://github.com/VD171/VD-Google/wiki/sv-BINARIES)**: ursprung och SHA-256 för varje medföljande binär, för fullständig granskning.
- **[Bidra](https://github.com/VD171/VD-Google/wiki/sv-CONTRIBUTING)** och **[Säkerhet](https://github.com/VD171/VD-Google/wiki/sv-SECURITY)**.
- **[Ändringslogg](CHANGELOG.md)** och **[Uppförandekod](https://github.com/VD171/VD-Google/wiki/sv-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Se även

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: global spoofing av enhetens fingeravtryck, för hela enheten med omfattning per app och ett WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: fullständig säkerhetskopiering och återställning av appar och data som root, helt styrd från ett WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: en fristående SSH-daemon med root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: en friktionsfri root-sideload-installerare för enstaka, batch- och delade APK:er, med en växel för Play Protect-verifieraren och spoofing av installationskällan.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: en metoddebugger för enheten som läser varje post genom varje metod som kan läsa den och jämför dem sida vid sida.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: en flashlös, inkrementell självuppdateringsmotor inbäddad i KernelSU-, APatch- och Magisk-moduler.
- **[VDModules](https://github.com/VD171/VD-Modules)**: hemmet och katalogen för VD171:s Android-ekosystem.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: en datauppsättning med Pixel-`build.prop`-fingeravtryck (fork av [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: använd Telegram som ett objektlager från ett litet Go-CLI.

## Kontakter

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

## Licens

**GNU AGPL-3.0-or-later**: se [LICENSE](LICENSE). Copyleft, inklusive nätverksklausulen: den som kör en modifierad version (även som tjänst) måste erbjuda dess källkod. Vald med avsikt för att hålla forkar öppna.

## Varumärken

VD Google är ett oberoende, inofficiellt projekt. Det är inte anslutet till, godkänt av eller sponsrat av Google LLC. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" och relaterade namn och logotyper är varumärken som tillhör Google LLC. VD Google läser endast det som redan finns på din enhet och skickar ingenting någonstans.

## Taggar

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Gå med i kanalen för uppdateringar:** @Priv8_VD https://t.me/Priv8_VD
