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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · Italiano · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Guida utente di VD Google

Una panoramica amichevole e completa di VD Google: cosa mostra, cosa significa ogni riga e
come leggere il tuo dispositivo in modo onesto. VD Google legge lo stato di RCS, Google
Wallet / Google Pay e le attestazioni Play Integrity che le app richiedono, e spiega ogni elemento con
parole semplici. Legge solo sul tuo dispositivo, e non cambia mai nulla a meno che tu non lo chieda.

## Indice

- [1. Cos'è VD Google](#1-cosè-vd-google)
- [2. Cosa non è](#2-cosa-non-è)
- [3. Requisiti](#3-requisiti)
- [4. App o WebUI](#4-app-o-webui)
- [5. Installazione e primo avvio](#5-installazione-e-primo-avvio)
- [6. Le schede](#6-le-schede)
  - [6.1 Info](#61-info)
  - [6.2 RCS](#62-rcs)
  - [6.3 Wallet](#63-wallet)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Attestazioni](#65-attestazioni)
  - [6.6 Aggiornamenti](#66-aggiornamenti)
- [7. Esporta il tuo report](#7-esporta-il-tuo-report)
- [8. Azioni che cambiano lo stato](#8-azioni-che-cambiano-lo-stato)
- [9. Lingua e tema](#9-lingua-e-tema)
- [10. Domande frequenti](#10-domande-frequenti)

## 1. Cos'è VD Google

VD Google è un lettore. Guarda ciò che le app di Google memorizzano già sul tuo dispositivo
riguardo a tre cose, e spiega ciascuna così che tu la capisca davvero:

- **RCS**: se la chat moderna funziona davvero sulla tua linea, con chi puoi chattare e se
  Gemini in Google Messages è pronto.
- **Google Wallet / Google Pay**: quale app di pagamento hai e se il tuo dispositivo è
  configurato, attestato e incluso nell'elenco consentito per i pagamenti contactless.
- **Attestazioni Play Integrity**: quali app hanno chiesto ad Android di dimostrare che il
  tuo dispositivo è autentico, e se Google attualmente lo certifica.

Tutto viene letto localmente, tramite root, e mostrato con una spiegazione. Nessun valore
viene inventato: quando il dispositivo non ha una risposta, VD Google dice "Sconosciuto"
anziché tirare a indovinare.

## 2. Cosa non è

**VD Google non è un verificatore di integrità.** Non esegue né riporta alcun verdetto
basic / device / strong. Quel risultato vive solo dentro il token cifrato che un'app invia
al proprio server, e non viene mai memorizzato sul dispositivo, quindi nessun lettore onesto
può mostrarlo. Gli strumenti che affermano di visualizzare localmente il tuo "verdetto Play
Integrity" ti stanno mostrando un'ipotesi in cache o una richiesta che hanno fatto loro
stessi, non la risposta reale.

VD Google inoltre non falsifica, nasconde o simula nulla. Legge la verità. Se un valore ti
sembra sbagliato, l'obiettivo di questa guida è spiegare perché la verità appare così.

## 3. Requisiti

- **Android 8.0 (API 26) o più recente.**
- **Root.** I dati che VD Google legge vivono in aree protette di Android riservate al
  sistema, raggiungibili solo con root. Qualsiasi soluzione di root moderna va bene:
  KernelSU, KernelSU Next, APatch o Magisk.
- **Zero telemetria.** L'app non dichiara alcun permesso. La WebUI accede alla rete solo per scaricare i propri aggiornamenti firmati e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download, mai per inviare i tuoi dati.

## 4. App o WebUI

VD Google è distribuito in due modi, e mostrano esattamente le stesse informazioni:

- **L'app (APK).** Una normale app Android che installi e apri. Chiede il root la prima
  volta, come qualsiasi app root.
- **Il modulo WebUI (ZIP).** Installalo nel tuo gestore di root (KernelSU, APatch o Magisk)
  e aprilo da lì. Niente viene installato come app, gira dentro la WebUI del tuo gestore di
  root.

Scegli quello che preferisci. Le schermate, la formulazione e il report esportato sono
identici tra i due. Il modulo WebUI aggiunge una schermata di cui l'app non ha bisogno: una
scheda **Aggiornamenti** che mantiene aggiornato il modulo stesso (l'app si aggiorna come
qualsiasi app installata). Vedi [6.6 Aggiornamenti](#66-aggiornamenti).

## 5. Installazione e primo avvio

**App:** installa l'APK e aprilo. La prima volta, concedi il root quando il tuo gestore di
root lo chiede. Se neghi o ignori il root, VD Google mostra una schermata che spiega perché
il root è necessario e offre di riprovare.

**WebUI:** installa lo ZIP come modulo nel tuo gestore di root, poi apri la WebUI del modulo
dal gestore. Ogni scheda legge i suoi dati quando la apri.

Nell'app, puoi scegliere la tua lingua alla prima apertura e cambiarla in seguito dall'icona
dell'ingranaggio in alto. La WebUI segue la lingua del tuo sistema, e puoi cambiarla nella sua scheda Info.

## 6. Le schede

Ci sono cinque schede di lettura, in basso nell'app e in alto nella WebUI: Info, DroidGuard, RCS,
Wallet e Attestazioni. Info si apre per prima. Il modulo WebUI aggiunge una sesta
scheda, Aggiornamenti, per il proprio auto-aggiornamento.

### 6.1 Info

Cos'è l'app, la promessa di privacy, la versione e i link. Leggi la sezione sulla privacy
una volta: è l'intero scopo dell'app.

### 6.2 RCS

Questa è la scheda più ricca. I timestamp sono sempre mostrati nel fuso orario del tuo
dispositivo, con il fuso etichettato.

- **Connessione**: l'unica riga che dice la verità. È calcolata dalla reale configurazione
  della chat e dal motore di provisioning, quindi dice Connesso quando l'RCS funziona
  davvero sulla tua linea, anche su Android più recente dove i flag più vecchi mentono.
  **Nel dubbio, fidati di questa riga.**
- **Operatore**: l'operatore mobile della tua linea (nome e MCC/MNC), preso dalla tua SIM
  dati sui telefoni dual-SIM.
- **Flag di disponibilità (in cache)**: un flag in cache che l'app di messaggistica tiene
  per il tuo stesso numero. Può restare non aggiornato dopo che l'RCS funziona già, quindi
  un "No" qui non significa che l'RCS sia spento. Fidati della riga Connessione qui sopra.
- **Il tuo numero RCS**: il numero registrato per l'RCS, mascherato per impostazione
  predefinita. Tocca l'occhio (**Mostra** nella WebUI) per vederlo.
- **Stato di provisioning (in cache)** e **Versione della configurazione**: valori interni
  che l'app di messaggistica tiene. Possono risultare 0 anche mentre l'RCS funziona. Vedi la
  nota su operatore vs backend di Google qui sotto.
- **Contatti compatibili con RCS**: quanti dei tuoi contatti sono attualmente noti per supportare la
  chat RCS.
- **Flag di funzione (in cache)**: se l'app di messaggistica ha la funzionalità RCS
  attivata. Il flag è in cache, quindi può essere in ritardo.
- **Abilitazione dell'operatore**, **Presenza (UCE)**, **Servizio IMS presente**: questi
  descrivono il percorso RCS *dell'operatore* (la rete IMS dell'operatore). Un "No"
  qui è normale quando il tuo RCS gira attraverso il backend di Google anziché il tuo
  operatore. Vedi sotto.
- **Gemini**: se Gemini in Google Messages è pronto: **Magic Compose** (l'aiuto alla
  scrittura di Gemini), **AICore** (il motore sul dispositivo che esegue Gemini Nano) e
  **Chat di Gemini**, che viene erogata tramite RCS e quindi richiede l'RCS connesso.
- **Date e orari**: provisioning, sincronizzazione, ultimo messaggio, scadenza del token e
  altro.

**RCS dell'operatore vs backend di Google.** Ci sono due modi in cui l'RCS raggiunge il tuo
telefono. Uno è l'RCS *del tuo operatore* sulla sua rete IMS, l'altro è il *backend proprio
di Google* (Jibe), che funziona over-the-top, indipendente dall'operatore. Se il tuo RCS
gira attraverso il backend di Google, come accade per la maggior parte delle persone,
allora le righe lato operatore (abilitazione dell'operatore, presenza/UCE, servizio IMS,
versione della configurazione) sono genuinamente "No" o "0", e questo è corretto, non una
cache obsoleta. Il tuo RCS può aver funzionato per anni in questo modo. La riga Connessione
è ciò che ti dice che funziona.

### 6.3 Wallet

- **Dispositivo attestato**: se Google ha giudicato questo dispositivo autentico e
  abbastanza sicuro da contenere carte di pagamento. È l'ultimo risultato che Google ha
  salvato su questo dispositivo, quindi può essere in ritardo rispetto all'app Wallet finché
  Google non effettua una nuova verifica. Se il risultato salvato manca, VD Google mostra
  **Sconosciuto** anziché un fuorviante "No".
- **Ultimo controllo**: quando quel controllo di sicurezza si è completato l'ultima volta.
- **Google Wallet installato**, **Google Pay installato**: quale app di pagamento hai. Google
  suddivide i pagamenti tra Google Wallet e Google Pay in base al paese, quindi puoi averne
  una, l'altra o entrambe.
- **Google Pay bloccato**: il motivo che Google Pay ha salvato quando ha bloccato questo
  dispositivo. `ROOTED_DEVICE` significa che considera il dispositivo rootato. Un "-"
  significa che non è salvato alcun blocco, non che il dispositivo sia stato approvato.
- **Google Pay bloccato il**: Quando Google Pay ha salvato il blocco. Può tornare direttamente alla schermata di blocco senza ricontrollare, quindi una correzione successiva potrebbe non vedersi. Cancellare i dati di Google Pay lo fa ricontrollare, ma ti disconnette dall'app. Questo controllo è separato da quello di Wallet: il dispositivo può essere attestato e restare comunque bloccato.
- **Wallet ad accesso rapido**: se è presente la scorciatoia al wallet propria di Android, quella nella schermata di blocco e nel menu di accensione. È separata dalle due app qui sopra.
- **In lista consentiti per i pagamenti**: se Google al momento consente a questo dispositivo di
  aggiungere o usare carte di pagamento, con il conteggio di quante app che l'hanno richiesto
  sono state autorizzate. Deriva dai verdetti di pagamento per singola app che Google ha
  memorizzato nella cache su questo dispositivo, quindi è **Sconosciuto** finché un'app non lo
  richiede.
- **Hardware NFC**, **Servizio Wallet**, **Pagamento contactless**, **Blocco schermo accettato**,
  **Carta già aggiunta in passato**: gli elementi che rendono possibile il pagamento contactless.

### 6.4 DroidGuard

- **Certificato Play Protect**: se Google Play riconosce il tuo dispositivo come
  certificato (la certificazione mostrata nel Play Store).
- **Cache delle attestazioni**: le attestazioni Play Integrity e DroidGuard che il tuo
  dispositivo ha memorizzato in cache, ciascuna con la propria scadenza.

### 6.5 Attestazioni

La cronologia di quali app hanno richiesto Play Integrity sul tuo dispositivo: icona, nome,
quando hanno chiesto l'ultima volta e quante richieste hanno fatto nella finestra attuale. Questo ti permette di capire se una data
app verifica l'integrità o no. Usa la casella di ricerca per filtrare per nome dell'app o
package.

### 6.6 Aggiornamenti

*Solo modulo WebUI.* VD Google mantiene aggiornato il modulo dalla sua scheda Aggiornamenti.
Verifica la presenza di una nuova versione firmata e la applica sul posto, in modo
incrementale, scaricando solo i file che sono cambiati e mostrando un avanzamento che puoi
annullare. Gli aggiornamenti automatici sono attivi per impostazione predefinita: il modulo li cerca all'avvio del dispositivo e all'apertura della WebUI, e applica ciò che trova. Puoi disattivare l'uno o l'altro in questa scheda. Questa è l'unica parte di
VD Google che usa la rete, e riceve sempre e solo i propri aggiornamenti firmati (e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download), non invia
mai nulla che ti riguardi. L'app (APK) non ha una scheda del genere, quindi la aggiorni come
qualsiasi app installata.

## 7. Esporta il tuo report

L'esportazione scrive un report **JSON** con lo stato del tuo dispositivo, di RCS e di Wallet, compreso il risultato dell'attestazione di Wallet. Le app della scheda Attestazioni e la certificazione Play Protect non vi compaiono. Nell'app, l'icona di salvataggio lo scrive in un file che scegli tu e l'icona di condivisione lo invia a un'altra app. Nella WebUI, l'icona di esportazione lo salva in `Download/VDGoogle/`. Il report non contiene **alcun
numero di telefono, alcuna credenziale e alcun contenuto personale**: viene sanificato
prima di essere scritto. Include anche una sezione **diagnostica** (nomi di
schema, conteggi, versioni e flag delle funzionalità RCS, mai i tuoi dati) che aiuta a risolvere problemi specifici del
dispositivo. L'app e la WebUI scrivono lo stesso report.

## 8. Azioni che cambiano lo stato

VD Google è per lo più di sola lettura, ma può eseguire un'**azione di sanificazione**:
cancellare il risultato di attestazione memorizzato in cache di Google Wallet / Google Pay, il che
permette a una futura verifica di ripartire da zero. I servizi Google Play si riavviano brevemente mentre viene eseguita. Ogni azione che cambia lo stato ti
chiede prima di confermare, e viene scritta in un log JSON locale sul dispositivo. Niente
lascia il tuo telefono.

## 9. Lingua e tema

VD Google parla 22 lingue. Nell'app, scegli la tua al primo avvio, o cambiala in qualsiasi momento
dall'icona dell'ingranaggio (disponibile anche nella schermata di root negato). Nella WebUI, cambiala nella scheda Info, che ha anche un cursore per la scala dell'interfaccia. L'icona
della luminosità passa tra chiaro e scuro, e nella WebUI può anche seguire il sistema.

## 10. Domande frequenti

**L'RCS dice Connesso ma diverse righe dicono No o 0. Perché?** Perché il tuo RCS gira
attraverso il backend proprio di Google, non il tuo operatore. Le righe lato operatore sono
correttamente negative. Vedi [6.2 RCS](#62-rcs).

**Dispositivo attestato dice Sconosciuto.** Il risultato Wallet in cache manca sul tuo
dispositivo. Questo è onesto: VD Google non mostrerà un "No" che non può sostenere.

**Dov'è il mio verdetto Play Integrity?** Non è sul tuo dispositivo. Vedi
[2. Cosa non è](#2-cosa-non-è).

**Funziona senza root?** No. I dati vivono in aree riservate al sistema.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
