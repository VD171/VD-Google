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
  <b>I tuoi servizi Google, letti sul dispositivo. Nulla di ciò che vedi lo lascia mai.</b><br>
  VD Google ti mostra ciò che Google stesso registra sul tuo telefono riguardo a RCS, Wallet e Play Integrity, e spiega cosa significa ogni voce, senza inviare nulla da nessuna parte.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-USER-GUIDE">Guida utente</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-ARCHITECTURE">Architettura</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-PRIVACY">Privacy</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-BINARIES">Binari inclusi</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/it-FILE-STRUCTURE">Struttura dei file</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · Italiano · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/it/about.png" height="420"/>
  <img src="docs/screenshots/it/droidguard.png" height="420"/>
  <img src="docs/screenshots/it/rcs.png" height="420"/>
  <img src="docs/screenshots/it/wallet.png" height="420"/>
  <img src="docs/screenshots/it/attestations.png" height="420"/>
</p>

---

## App o WebUI

Ogni versione è disponibile in due forme, ed entrambe leggono le stesse informazioni sul tuo dispositivo:

- **App**: l'`.apk`, una normale app Android.
- **WebUI**: lo `.zip`, un modulo che installi nel tuo gestore root (KernelSU, APatch o Magisk) e apri da lì.

In entrambi i casi è necessario il root.

## Cosa mostra

### RCS
Se l'RCS è disponibile per la tua linea, il tuo numero RCS, lo stato RCS, la versione della configurazione, quanti dei tuoi contatti supportano l'RCS, l'abilitazione dell'operatore, la presenza (UCE) e le date e orari correlati (provisioning, sincronizzazione, ultimo messaggio, scadenza del token e altro). Mostra anche se Gemini in Google Messages è pronto: Magic Compose (l'aiuto alla scrittura di Gemini), il motore IA sul dispositivo (AICore, che esegue Gemini Nano) e la chat con Gemini, che viene fornita tramite RCS.

### Google Wallet e Google Pay
Quale app di pagamento è installata, Google Wallet o Google Pay (Google suddivide i pagamenti tra le due in base al paese), se il tuo dispositivo è attestato e incluso nell'elenco consentito per i pagamenti, se dispone di hardware NFC, lo stato del servizio di pagamento e del pagamento contactless, se il tuo blocco schermo è accettato e se è mai stata aggiunta una carta. Mostra anche il motivo che Google Pay ha salvato se ha bloccato il dispositivo.

### DroidGuard
Se Google Play riconosce questo dispositivo come certificato. È la certificazione Play Protect mostrata nel Play Store. Attestazioni che questo dispositivo ha memorizzato nella cache per Play Integrity e DroidGuard. L'ora mostrata è quando ciascuna scade.

### Attestazioni (Play Integrity)
Le app che hanno chiesto di recente a Google Play Integrity di garantire per il tuo dispositivo, ciascuna con la propria icona, il nome, l'orario completo dell'ultima richiesta e quante richieste ha effettuato nella finestra attuale.

Ogni voce è accompagnata da una breve spiegazione, in linguaggio semplice, di cosa significa davvero.

## Privacy: niente telemetria

L'app VD Google non dichiara **alcun permesso**, nemmeno l'accesso a Internet, e nulla di ciò che legge lascia mai il tuo dispositivo: niente telemetria, niente analisi. Puoi verificarlo nel manifest e nel codice sorgente. Il modulo WebUI può scaricare i propri aggiornamenti firmati dalla rete e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download. Le richieste di quei file sono l'unica cosa che invia.

## Requisiti

- Android 8.0 (API 26) o più recente.
- Funziona su dispositivi arm, arm64, x86 e x86_64: telefoni, tablet, emulatori e ChromeOS.
- **È necessario il root.** Le informazioni sopra risiedono in aree protette di Android, accessibili solo al sistema. VD Google le legge con accesso da superutente e non ne fa nient'altro. Senza root, l'app mostra solo una schermata che spiega perché serve il root.

## Date e orari

Tutti gli orari sono mostrati nel fuso orario attuale del dispositivo, e il fuso è sempre indicato.

## Agenti AI

VD Google scrive un unico **export** JSON: un'istantanea strutturata e leggibile dalla macchina di ciò che Google registra sul tuo dispositivo riguardo a RCS e Google Wallet / Google Pay, senza alcun dato personale. Un agente che verifica un dispositivo legge quel singolo file invece di setacciare a mano diverse app e database di Google. L'app e la WebUI producono esattamente lo stesso schema, e la generazione dell'export non tocca mai la rete. Vedi [docs/it/AI-AGENTS.md](docs/it/AI-AGENTS.md).

## Compilazione

Sempre release, mai debug. L'app Android si compila da `VDGoogle/` con `./gradlew assembleRelease`, il modulo WebUI si impacchetta con `webui/package.sh`. Il binario nativo `sqlite3` è compilato dall'amalgamation SQLite di dominio pubblico con l'NDK di Android e registrato con il suo SHA-256. Vedi [Contribuire](docs/it/CONTRIBUTING.md), [Binari inclusi](https://github.com/VD171/VD-Google/wiki/it-BINARIES) e la [wiki](https://github.com/VD171/VD-Google/wiki/it-Home).

## Aggiornamenti incrementali (VDLU)

VD Google include il motore **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (incorporato in `webui/vdlu/`): il modulo WebUI si aggiorna scaricando solo i file cambiati (blob indirizzati per contenuto più un `manifest.json` firmato), invece di riscaricare tutto il `.zip`. Il profilo **hardened** rende obbligatoria la firma ed25519 e blocca i downgrade, e il `.zip` completo resta valido come ripiego. L'app `.apk` non è toccata e mantiene le sue letture sul dispositivo, senza alcun permesso.

- **Live, senza reflash**: un aggiornamento si applica sul posto quando apri la WebUI o dalla scheda Aggiornamenti, e `service.sh` controlla anche in background all'avvio. Se nessun feed è raggiungibile, non fa nulla.
- **Lo stato** vive in `/data/adb/vdgoogle/vdlu/`, fuori dal modulo, così sopravvive a un reflash.
- **WebUI**: una scheda **Aggiornamenti** con avviso di avanzamento e annullamento, l'aggiornamento automatico è attivo per impostazione predefinita e si può disattivare lì.

## Documentazione

- **[Wiki](https://github.com/VD171/VD-Google/wiki/it-Home)**: tutta la documentazione, consultabile online.
- **[Guida utente](https://github.com/VD171/VD-Google/wiki/it-USER-GUIDE)**: cosa legge ogni schermata e cosa significa ogni risultato.
- **[Architettura](https://github.com/VD171/VD-Google/wiki/it-ARCHITECTURE)** e **[Struttura dei file](https://github.com/VD171/VD-Google/wiki/it-FILE-STRUCTURE)**: come funziona e dove si trova ogni cosa.
- **[Privacy](https://github.com/VD171/VD-Google/wiki/it-PRIVACY)**: ogni lettura passa dal root, niente telemetria, nulla di ciò che vedi lascia mai il dispositivo.
- **[Binari inclusi](https://github.com/VD171/VD-Google/wiki/it-BINARIES)**: provenienza e SHA-256 di ogni binario incluso, per una verifica completa.
- **[Contribuire](https://github.com/VD171/VD-Google/wiki/it-CONTRIBUTING)** e **[Sicurezza](https://github.com/VD171/VD-Google/wiki/it-SECURITY)**.
- **[Changelog](CHANGELOG.md)** e **[Codice di condotta](https://github.com/VD171/VD-Google/wiki/it-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Vedi anche

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: spoofing globale dell'impronta del dispositivo, sull'intero dispositivo con ambito per app e una WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: backup e ripristino completi di app e dati come root, gestiti interamente da una WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: un demone SSH autonomo con root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: un installer root via sideload senza attriti per APK singoli, in batch e split, con un interruttore per il verificatore Play Protect e spoofing dell'origine di installazione.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: un debugger di metodi per il dispositivo che legge ogni voce tramite ogni metodo in grado di leggerla e li confronta fianco a fianco.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: un motore di autoaggiornamento incrementale e senza flash, integrato nei moduli KernelSU, APatch e Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: la casa e il catalogo dell'ecosistema Android di VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: un dataset di fingerprint `build.prop` di Pixel (fork di [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: usa Telegram come archivio di oggetti da un piccolo CLI Go.

## Contatti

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

## Licenza

**GNU AGPL-3.0-or-later**: vedi [LICENSE](LICENSE). Copyleft, inclusa la clausola di rete: chiunque esegua una versione modificata (anche come servizio) deve offrirne il codice sorgente. Scelta di proposito per mantenere i fork aperti.

## Marchi

VD Google è un progetto indipendente e non ufficiale. Non è affiliato, approvato o sponsorizzato da Google LLC. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" e i nomi e loghi correlati sono marchi di Google LLC. VD Google legge solo ciò che è già presente sul tuo dispositivo e non invia nulla da nessuna parte.

## Etichette

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Unisciti al canale per gli aggiornamenti:** @Priv8_VD https://t.me/Priv8_VD
