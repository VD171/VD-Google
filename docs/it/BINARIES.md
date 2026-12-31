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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · Italiano · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Binari inclusi: provenienza e verifica

VD Google promette che niente di opaco viene distribuito al suo interno. Gira come root e
legge il tuo stato più privato, quindi devi poter vedere esattamente cosa trasporta. Questa
pagina elenca ogni strumento nativo che l'app e il modulo includono, da dove proviene
ciascuno e come verificarlo.

## Principio

VD Google include due strumenti nativi, entrambi compilati dal sorgente. L'app e il modulo
WebUI portano entrambi un comando `sqlite3`, necessario perché il SQLite del framework di
Android non riesce ad aprire i database di altre app su alcune ROM dei produttori, il che
farebbe sì che VD Google non legga nulla su quei dispositivi (vedi
[Architettura](ARCHITECTURE.md) per il perché). Il modulo WebUI porta inoltre `ed25519-mini`,
un piccolo verificatore di firma che il sottosistema di self-update esegue per controllare
che ogni aggiornamento che recupera sia firmato con la chiave del progetto prima di essere
applicato.

- **Compilato dal sorgente, mai da un dispositivo.** Entrambi gli strumenti sono costruiti dal
  loro sorgente ufficiale di dominio pubblico con l'NDK di Android, mai copiati da un telefono
  e mai distribuiti come pacchetto precompilato. `sqlite3` è collegato solo alla libreria C
  propria di Android, quindi non porta con sé alcuna libreria inclusa.
- **Gli stessi byte ovunque.** Lo stesso identico `sqlite3` è distribuito nell'app (sotto
  `assets/bin/`) e nel modulo WebUI (sotto `bin/`), così entrambi leggono tramite un unico
  motore e concordano.
- **Il checksum è l'identità.** Qualunque percorso una copia occupi, è lo strumento reale
  solo se il suo SHA-256 corrisponde al valore registrato.
- **Una traccia di audit registrata.** Ogni directory ABI porta un `PROVENANCE.json` che
  registra il sorgente (versione, URL, SHA-256), i flag di compilazione, la toolchain e lo
  SHA-256 del binario distribuito. Niente viene incluso senza una voce che puoi controllare.

## Origine

`.github/scripts/build_bin.sh` costruisce `sqlite3` in tre passaggi:

1. Scarica l'**amalgamation SQLite** ufficiale da `sqlite.org`, un singolo `sqlite3.c` di
   dominio pubblico, fissato e verificato rispetto a uno SHA-256 registrato.
2. Lo compila per ciascuna ABI con l'NDK di Android (`clang`, API 26) nella shell a riga di comando `sqlite3`,
   lasciando fuori le funzioni della shell interattiva (`readline`, `ncurses`), perché VD Google lo
   esegue sempre e solo in modo non interattivo.
3. Fa lo strip di ciascun binario e scrive il suo `PROVENANCE.json`.

Poiché è costruito rispetto alla libreria C propria di Android (`bionic`) e nient'altro, il
binario è autonomo: non c'è alcuna chiusura di librerie condivise da distribuire né alcun
`LD_LIBRARY_PATH` da impostare. Le uniche funzioni compilate sono il motore di query standard,
più FTS5, R*Tree, le funzioni matematiche e la tabella `dbstat`. Il caricamento di estensioni esterne è disabilitato.

## I file

Shell a riga di comando **SQLite** upstream, costruita dall'**amalgamation SQLite 3.55.0**. Un
binario autonomo per ABI, senza librerie incluse. Ogni binario, con il suo SHA-256 e la sua
dimensione:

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

Gli stessi checksum sono registrati in ciascun `bin/<abi>/PROVENANCE.json`, che è distribuito
accanto al binario.

## Il verificatore degli aggiornamenti

Il modulo WebUI distribuisce anche `ed25519-mini`, un piccolo binario per ABI, sotto
`webui/vdlu/verify/<abi>/`. È il verificatore che il sottosistema di self-update esegue per
controllare la firma Ed25519 di ogni aggiornamento prima di applicarlo. Non viene installato
nulla che la chiave del progetto non abbia firmato. Come `sqlite3`, è compilato dal sorgente
(TweetNaCl 20140427, dominio pubblico) con l'NDK di Android, e ogni directory ABI porta il
proprio `PROVENANCE.json` (URL del sorgente, versione, flag di build, toolchain, SHA-256). Il suo sorgente e il suo script di build si trovano nel repository [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Ogni verificatore distribuito, con il suo SHA-256 e la sua dimensione:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verificalo tu stesso

Da un checkout del sorgente, verifica ogni file distribuito:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Ogni hash deve corrispondere all'elenco qui sopra, e le copie di `sqlite3` dell'app e della
WebUI devono corrispondere tra loro. Per verificare uno strumento da capo a fondo, riscarica
il sorgente fissato elencato nel suo `PROVENANCE.json`, verificane lo SHA-256, ricompilalo con
i flag e la toolchain registrati e confronta il risultato con il binario distribuito. La build di `sqlite3` è riproducibile: lo stesso sorgente, gli stessi flag e la stessa revisione dell'NDK danno gli stessi byte, qualunque sia la directory in cui viene compilato.

## Integrità al momento dell'installazione

Il modulo WebUI verifica sé stesso durante l'installazione. Ogni file incluso è distribuito
accanto a un compagno `.sha256`, e `customize.sh` ne verifica ciascuno prima di toccare il sistema. Se un file è stato corrotto o lo `.zip` è stato troncato durante il trasferimento,
l'installazione viene interrotta con un messaggio chiaro invece di installare un payload
danneggiato. Se il `sha256sum` del dispositivo non comprende `-c`, questo controllo viene saltato con un avviso, e il `sqlite3` incluso viene comunque verificato con il suo SHA-256 registrato.

## A cosa serve

`sqlite3` viene eseguito come root, contro una copia di un database messa da parte,
puramente per **leggere**. Non viene mai usato per scrivere su alcun database di Google. Il
suo unico compito è permettere a VD Google di leggere gli stessi valori su ogni dispositivo.
L'unico altro binario incluso è il verificatore `ed25519-mini` descritto sopra. Il modulo WebUI contiene anche `etc/vdgoogle_helper.dex`, un piccolo helper compilato da `VDGoogle/dex/` in questo repository quando viene costruita la release, usato solo per mostrare i nomi e le icone delle app nell'elenco Attestazioni. L'app contiene anche due piccole librerie aggiunte durante la build dell'APK: `libksusu.so`, compilata da `ksusu.c` in questo repository, e `libandroidx.graphics.path.so`, parte di AndroidX di Google.

Su un dispositivo senza `curl`, il modulo WebUI ne scarica uno dalla stessa origine degli aggiornamenti la prima volta che li cerca. Il suo manifest firmato e il suo SHA-256 vengono verificati prima dell'uso, e viene conservato in `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
