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
  <b>Deine Google-Dienste, direkt auf dem Gerät gelesen. Nichts, was du siehst, verlässt es jemals.</b><br>
  VD Google zeigt dir, was Google selbst auf deinem Telefon über RCS, Wallet und Play Integrity festhält, und erklärt, was jeder Punkt bedeutet, ohne irgendetwas irgendwohin zu senden.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-USER-GUIDE">Benutzerhandbuch</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-ARCHITECTURE">Architektur</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-PRIVACY">Datenschutz</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-BINARIES">Mitgelieferte Binärdateien</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/de-FILE-STRUCTURE">Dateistruktur</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · Deutsch · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/de/about.png" height="420"/>
  <img src="docs/screenshots/de/droidguard.png" height="420"/>
  <img src="docs/screenshots/de/rcs.png" height="420"/>
  <img src="docs/screenshots/de/wallet.png" height="420"/>
  <img src="docs/screenshots/de/attestations.png" height="420"/>
</p>

---

## App oder WebUI

Jede Version gibt es in zwei Formen, und beide lesen dieselben Dinge auf deinem Gerät:

- **App**: die `.apk`, eine normale Android-App.
- **WebUI**: die `.zip`, ein Modul, das du in deinem Root-Manager (KernelSU, APatch oder Magisk) flashst und von dort öffnest.

In beiden Fällen ist Root erforderlich.

## Was es anzeigt

### RCS
Ob RCS für deine Leitung verfügbar ist, deine RCS-Nummer, der RCS-Zustand, die Konfigurationsversion, wie viele deiner Kontakte RCS unterstützen, die Anbieter-Berechtigung, die Präsenz (UCE) und die zugehörigen Zeitstempel (Bereitstellung, Synchronisierung, letzte Nachricht, Token-Ablauf und mehr). Zeigt auch, ob Gemini in Google Messages bereit ist: Magic Compose (Geminis Schreibhilfe), die KI-Engine auf dem Gerät (AICore, auf dem Gemini Nano läuft) und der Gemini-Chat, der über RCS bereitgestellt wird.

### Google Wallet und Google Pay
Welche Zahlungs-App installiert ist, Google Wallet oder Google Pay (Google teilt Zahlungen je nach Land zwischen beiden auf), ob dein Gerät für Zahlungen attestiert und zugelassen ist, ob es NFC-Hardware hat, der Zustand des Zahlungsdienstes und des Bezahlens durch Auflegen, ob deine Bildschirmsperre akzeptiert wird und ob jemals eine Karte hinzugefügt wurde. Außerdem wird der Grund angezeigt, den Google Pay gespeichert hat, falls es das Gerät blockiert hat.

### DroidGuard
Ob Google Play dieses Gerät als zertifiziert erkennt. Das ist die Play Protect-Zertifizierung, die im Play Store angezeigt wird. Attestierungen, die dieses Gerät für Play Integrity und DroidGuard zwischengespeichert hat. Die angezeigte Zeit ist der jeweilige Ablaufzeitpunkt.

### Attestierungen (Play Integrity)
Die Apps, die kürzlich Google Play Integrity gebeten haben, für dein Gerät zu bürgen, jeweils mit Symbol, Name, der vollständigen Zeit der letzten Anfrage und der Anzahl der Anfragen im aktuellen Zeitfenster.

Jeder Punkt enthält eine kurze, verständliche Erklärung, was er wirklich bedeutet.

## Datenschutz: keine Telemetrie

Die VD-Google-App deklariert **überhaupt keine Berechtigungen**, nicht einmal Internetzugriff, und nichts, was sie liest, verlässt jemals dein Gerät: keine Telemetrie, keine Analyse. Du kannst das im Manifest und im Quellcode überprüfen. Das WebUI-Modul kann seine eigenen signierten Updates über das Netzwerk abrufen und auf einem Gerät ohne `curl` auch eine signierte Kopie dieses Download-Werkzeugs. Anfragen nach diesen Dateien sind das Einzige, was es je sendet.

## Voraussetzungen

- Android 8.0 (API 26) oder neuer.
- Läuft auf arm-, arm64-, x86- und x86_64-Geräten: Smartphones, Tablets, Emulatoren und ChromeOS.
- **Root ist erforderlich.** Die obigen Informationen liegen in geschützten, nur für das System zugänglichen Bereichen von Android. VD Google liest sie mit Superuser-Zugriff und tut sonst nichts damit. Ohne Root zeigt die App nur einen Bildschirm, der erklärt, warum Root nötig ist.

## Zeitstempel

Alle Zeiten werden in der aktuellen Zeitzone deines Geräts angezeigt, und die Zeitzone wird immer angegeben.

## KI-Agenten

VD Google schreibt einen einzigen JSON-**Export**: eine strukturierte, maschinenlesbare Momentaufnahme dessen, was Google auf deinem Gerät über RCS und Google Wallet / Google Pay festhält, ohne personenbezogene Daten darin. Ein Agent, der ein Gerät prüft, liest diese eine Datei, statt mehrere Google-Apps und Datenbanken von Hand zu durchsuchen. Die App und die WebUI erzeugen genau dasselbe Schema, und das Erzeugen des Exports berührt niemals das Netzwerk. Siehe [docs/de/AI-AGENTS.md](docs/de/AI-AGENTS.md).

## Build

Immer Release, nie Debug. Die Android-App wird aus `VDGoogle/` mit `./gradlew assembleRelease` gebaut, das WebUI-Modul wird mit `webui/package.sh` paketiert. Das native Binary `sqlite3` wird aus der gemeinfreien SQLite-Amalgamation mit dem Android NDK kompiliert und mit seinem SHA-256 festgehalten. Siehe [Mitwirken](docs/de/CONTRIBUTING.md), [Mitgelieferte Binärdateien](https://github.com/VD171/VD-Google/wiki/de-BINARIES) und das [Wiki](https://github.com/VD171/VD-Google/wiki/de-Home).

## Inkrementelle Updates (VDLU)

VD Google enthält die **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)**-Engine (eingebettet in `webui/vdlu/`): Das WebUI-Modul aktualisiert sich selbst, indem es nur die geänderten Dateien lädt (inhaltsadressierte Blobs plus eine signierte `manifest.json`), statt das ganze `.zip` erneut herunterzuladen. Das **hardened**-Profil macht die ed25519-Signatur verpflichtend und blockiert Downgrades, und das vollständige `.zip` bleibt als Fallback gültig. Die `.apk`-App ist davon unberührt und behält ihre berechtigungsfreien Lesevorgänge auf dem Gerät.

- **Live, ohne erneutes Flashen**: Ein Update wird an Ort und Stelle angewendet, wenn du die WebUI öffnest oder es im Tab Aktualisierungen anstößt, und `service.sh` prüft außerdem beim Gerätestart im Hintergrund. Ist kein Feed erreichbar, passiert nichts.
- **Zustand** liegt in `/data/adb/vdgoogle/vdlu/`, außerhalb des Moduls, und übersteht so ein erneutes Flashen.
- **WebUI**: ein Tab **Aktualisierungen** mit Fortschritts-Toast und Abbrechen, automatische Updates sind standardmäßig aktiviert und lassen sich dort ausschalten.

## Dokumentation

- **[Wiki](https://github.com/VD171/VD-Google/wiki/de-Home)**: die gesamte Dokumentation, online durchsuchbar.
- **[Benutzerhandbuch](https://github.com/VD171/VD-Google/wiki/de-USER-GUIDE)**: was jeder Bildschirm anzeigt und was jedes Ergebnis bedeutet.
- **[Architektur](https://github.com/VD171/VD-Google/wiki/de-ARCHITECTURE)** und **[Dateistruktur](https://github.com/VD171/VD-Google/wiki/de-FILE-STRUCTURE)**: wie es funktioniert und wo alles liegt.
- **[Datenschutz](https://github.com/VD171/VD-Google/wiki/de-PRIVACY)**: jeder Lesevorgang läuft über Root, keine Telemetrie, nichts, was du siehst, verlässt jemals das Gerät.
- **[Mitgelieferte Binärdateien](https://github.com/VD171/VD-Google/wiki/de-BINARIES)**: Herkunft und SHA-256 jeder mitgelieferten Binärdatei, für eine vollständige Prüfung.
- **[Mitwirken](https://github.com/VD171/VD-Google/wiki/de-CONTRIBUTING)** und **[Sicherheit](https://github.com/VD171/VD-Google/wiki/de-SECURITY)**.
- **[Changelog](CHANGELOG.md)** und **[Verhaltenskodex](https://github.com/VD171/VD-Google/wiki/de-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Siehe auch

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: globales Spoofing des Geräte-Fingerprints, geräteweit mit App-spezifischem Bereich und einer WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: vollständige Sicherung und Wiederherstellung von Apps und Daten als root, komplett über eine WebUI gesteuert.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: ein eigenständiger SSH-Daemon mit Root-Rechten (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: ein reibungsloser Root-Sideload-Installer für einzelne, Batch- und Split-APKs, mit einem Schalter für den Play Protect-Prüfer und Spoofing der Installationsquelle.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: ein Geräte-Methoden-Debugger, der jedes Element über jede Methode liest, die es lesen kann, und sie nebeneinander vergleicht.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: eine flashlose, inkrementelle Selbstaktualisierungs-Engine, eingebettet in KernelSU-, APatch- und Magisk-Module.
- **[VDModules](https://github.com/VD171/VD-Modules)**: die Heimat und der Katalog des Android-Ökosystems von VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: ein Datensatz mit Pixel-`build.prop`-Fingerprints (Fork von [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: Telegram als Objektspeicher nutzen, über ein winziges Go-CLI.

## Kontakte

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

## Lizenz

**GNU AGPL-3.0-or-later**: siehe [LICENSE](LICENSE). Copyleft, einschließlich der Netzwerk-Klausel: wer eine modifizierte Version betreibt (auch als Dienst), muss ihren Quellcode anbieten. Bewusst gewählt, um Forks offen zu halten.

## Markenzeichen

VD Google ist ein unabhängiges, inoffizielles Projekt. Es steht in keiner Verbindung zu Google LLC und wird von Google LLC weder unterstützt noch gefördert. „Google", „Google Wallet", „Google Pay", „Google Play", „Play Integrity", „Android" und zugehörige Namen und Logos sind Marken von Google LLC. VD Google liest nur das, was bereits auf deinem Gerät vorhanden ist, und sendet nichts irgendwohin.

## Schlagwörter

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Tritt dem Kanal für Updates bei:** @Priv8_VD https://t.me/Priv8_VD
