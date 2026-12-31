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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · Deutsch · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Mitgelieferte Binärdateien: Herkunft und Prüfung

VD Google verspricht, dass nichts Undurchsichtiges in ihm mitgeliefert wird. Es läuft als Root und
liest deinen privatesten Zustand, daher musst du genau sehen können, was es mit sich führt. Diese
Seite listet jedes native Werkzeug auf, das die App und das Modul mitliefern, woher jedes stammt und
wie man es verifiziert.

## Grundsatz

VD Google liefert zwei native Werkzeuge mit, beide aus dem Quellcode gebaut. Die App und das
WebUI-Modul tragen beide einen `sqlite3`-Befehl, erforderlich, weil Androids eigenes Framework-SQLite
auf manchen Hersteller-ROMs daran scheitert, die Datenbanken anderer Apps zu öffnen, was VD Google
auf diesen Geräten nichts lesen lassen würde (siehe [Architektur](ARCHITECTURE.md) für das Warum).
Das WebUI-Modul trägt zusätzlich `ed25519-mini`, einen winzigen Signaturprüfer, den das
Selbstaktualisierungs-Subsystem ausführt, um zu prüfen, dass jede Aktualisierung, die es abruft, mit
dem Projektschlüssel signiert ist, bevor sie angewendet wird.

- **Aus dem Quellcode gebaut, niemals von einem Gerät.** Beide Werkzeuge werden aus ihrem offiziellen
  gemeinfreien Quellcode mit dem Android NDK gebaut, niemals aus einem Telefon kopiert und niemals als
  vorgefertigtes Paket ausgeliefert. `sqlite3` ist allein gegen Androids eigene C-Bibliothek gelinkt,
  trägt also keine eigenen Bibliotheken mit sich.
- **Überall dieselben Bytes.** Das identische `sqlite3` wird in der App (unter `assets/bin/`) und im
  WebUI-Modul (unter `bin/`) mitgeliefert, sodass beide über eine Engine lesen und übereinstimmen.
- **Die Prüfsumme ist die Identität.** An welchem Pfad eine Kopie auch liegt, sie ist nur dann das
  echte Werkzeug, wenn ihr SHA-256 mit dem festgehaltenen Wert übereinstimmt.
- **Eine festgehaltene Prüfspur.** Jedes ABI-Verzeichnis trägt eine `PROVENANCE.json`, die die Quelle
  (Version, URL, SHA-256), die Compile-Flags, die Toolchain und den SHA-256 der mitgelieferten
  Binärdatei festhält. Nichts wird ohne einen Eintrag mitgeliefert, den du prüfen kannst.

## Herkunft

`.github/scripts/build_bin.sh` baut `sqlite3` in drei Schritten:

1. Es lädt die offizielle **SQLite-Amalgamation** von `sqlite.org` herunter, eine einzelne
   gemeinfreie `sqlite3.c`, fixiert und gegen einen festgehaltenen SHA-256 verifiziert.
2. Es kompiliert sie für jedes ABI mit dem Android NDK (`clang`, API 26) zur `sqlite3`-Kommandozeilen-Shell, wobei
   die Funktionen der interaktiven Shell (`readline`, `ncurses`) weggelassen werden, weil VD Google
   sie ohnehin nur nicht-interaktiv ausführt.
3. Es strippt jede Binärdatei und schreibt ihre `PROVENANCE.json`.

Da sie gegen Androids eigene C-Bibliothek (`bionic`) und nichts weiter gebaut wird, ist die
Binärdatei eigenständig: es gibt keinen Abschluss an gemeinsam genutzten Bibliotheken auszuliefern
und keinen `LD_LIBRARY_PATH` zu setzen. Die einzigen einkompilierten Funktionen sind die
Standard-Abfrage-Engine sowie FTS5, R*Tree, die Mathematikfunktionen und die Tabelle `dbstat`. Das Laden externer
Erweiterungen ist deaktiviert.

## Die Dateien

Upstream-**SQLite**-Kommandozeilen-Shell, gebaut aus der **SQLite-Amalgamation 3.55.0**. Eine
eigenständige Binärdatei pro ABI, ohne mitgelieferte Bibliotheken. Jede Binärdatei, mit ihrem SHA-256
und ihrer Größe:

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

Dieselben Prüfsummen sind in jeder `bin/<abi>/PROVENANCE.json` festgehalten, die neben der Binärdatei
mitgeliefert wird.

## Der Aktualisierungsprüfer

Das WebUI-Modul liefert außerdem `ed25519-mini` aus, eine kleine Binärdatei pro ABI, unter
`webui/vdlu/verify/<abi>/`. Es ist der Prüfer, den das Selbstaktualisierungs-Subsystem ausführt, um
die Ed25519-Signatur jeder Aktualisierung vor dem Anwenden zu prüfen. Nichts wird installiert, das
der Projektschlüssel nicht signiert hat. Wie `sqlite3` wird er aus dem Quellcode gebaut
(TweetNaCl 20140427, Public Domain) mit dem Android NDK, und jedes
ABI-Verzeichnis trägt seine eigene `PROVENANCE.json` (Quell-URL, Version, Build-Flags, Toolchain,
SHA-256). Quellcode und Build-Skript liegen im Repository [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Jeder ausgelieferte Prüfer, mit seinem SHA-256 und seiner Größe:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifiziere es selbst

Aus einem Checkout des Quellcodes, bestätige jede mitgelieferte Datei:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Jeder Hash muss mit der obigen Auflistung übereinstimmen, und die `sqlite3`-Kopien der App und der
WebUI müssen miteinander übereinstimmen. Um ein Werkzeug von Anfang bis Ende zu prüfen, hole die in
seiner `PROVENANCE.json` aufgeführte, fixierte Quelle erneut, verifiziere ihren SHA-256, kompiliere
sie mit den festgehaltenen Flags und der Toolchain neu und vergleiche das Ergebnis mit der
ausgelieferten Binärdatei. Der Build von `sqlite3` ist reproduzierbar: Derselbe Quellcode, dieselben Flags und dieselbe NDK-Revision ergeben dieselben Bytes, egal in welchem Verzeichnis gebaut wird.

## Integrität beim Flashen

Das WebUI-Modul prüft sich selbst, während es installiert wird. Jede mitgelieferte Datei
wird neben einer `.sha256`-Begleitdatei ausgeliefert, und `customize.sh` verifiziert jede
einzelne, bevor es das System anfasst. Wurde eine Datei beschädigt oder die `.zip` unterwegs
abgeschnitten, wird das Flashen mit einer klaren Meldung abgebrochen, statt eine beschädigte
Nutzlast zu installieren. Wenn das `sha256sum` des Geräts `-c` nicht versteht, wird diese Prüfung mit einem Hinweis übersprungen, und das mitgelieferte `sqlite3` wird trotzdem anhand seines hinterlegten SHA-256 geprüft.

## Wofür es verwendet wird

`sqlite3` wird als Root gegen eine beiseitegelegte Kopie einer Datenbank ausgeführt, rein zum
**Lesen**. Es wird niemals verwendet, um in irgendeine von Googles Datenbanken zu schreiben. Seine
einzige Aufgabe ist es, VD Google auf jedem Gerät dieselben Werte lesen zu lassen. Die einzige
weitere mitgelieferte Binärdatei ist der oben beschriebene `ed25519-mini`-Prüfer. Das WebUI-Modul enthält außerdem `etc/vdgoogle_helper.dex`, einen kleinen Helfer, der beim Bauen des Releases aus `VDGoogle/dex/` in diesem Repository kompiliert wird und nur dazu dient, App-Namen und Symbole in der Liste Attestierungen anzuzeigen. Die App enthält außerdem zwei kleine Bibliotheken, die beim Bauen der APK hinzukommen: `libksusu.so`, kompiliert aus `ksusu.c` in diesem Repository, und `libandroidx.graphics.path.so`, ein Teil von Googles AndroidX.

Auf einem Gerät ohne `curl` lädt das WebUI-Modul eines von derselben Update-Quelle herunter, wenn es zum ersten Mal nach Updates sucht. Das signierte Manifest und der SHA-256 werden vor der Verwendung geprüft, und es wird in `/data/adb/vdgoogle/vdlu/tools/` aufbewahrt.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
