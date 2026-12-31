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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · Italiano · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agenti AI

VD Google trasforma i registri che Google tiene sul dispositivo in qualcosa che un **agente AI può leggere in un solo passaggio**. Invece di aprire diverse app e database di Google e indovinarne il significato, un agente legge un unico **export** strutturato e sa esattamente cosa il dispositivo riporta su RCS e Google Wallet / Google Pay.

Questa pagina approfondisce l'idea presentata nel README.

## L'export

Sia l'app sia la WebUI producono lo stesso export JSON:

- **App**: l'azione **Esporta** condivide o salva il report.
- **WebUI**: l'azione **Esporta** lo scrive in `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Hanno lo stesso schema, perché app e WebUI sono mantenute identiche. Non viene inviato nulla da nessuna parte: l'export viene scritto sul dispositivo e vi rimane.

## Cosa contiene

L'export è un unico oggetto JSON con queste chiavi di primo livello:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: cosa ha prodotto il report, da quale interfaccia (app o WebUI), la versione dello schema e quando, nel fuso orario etichettato del dispositivo.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: i verdetti principali come semplice true o false, oppure null quando il dispositivo non dà risposta, così un agente legge la risposta senza ricavarla dal dettaglio sottostante.
- `device`: produttore, modello, versione di Android e livello SDK.
- `rcs`: disponibilità, stato, versione della configurazione, contatti compatibili, abilitazione dell'operatore, presenza (UCE) e i timestamp correlati.
- `wallet`: quale app di pagamento è installata (Google Wallet e Google Pay), l'attestazione di pagamento, il riepilogo dell'elenco consentito per i pagamenti (quante app che hanno richiesto a Google un verdetto di pagamento su questo dispositivo sono state autorizzate), l'hardware NFC, lo stato del pagamento contactless, accettazione del blocco schermo e se è mai stata aggiunta una carta. Mostra anche il motivo che Google Pay ha salvato se ha bloccato il dispositivo.
- `diagnostics`: una sezione di autodiagnosi, pensata per le segnalazioni di bug.

L'export non contiene **nessun dato personale**: nessun numero di telefono, nessuna credenziale, nessun contenuto di messaggi, nessun nome di contatto. Ogni valore è la lettura onesta: un negativo reale resta `false` e un valore mancante è `null`. `available`, `state` e `featureEnabled` sono flag che Google tiene in cache e possono essere in ritardo, quindi fidati di `rcsConnected`.

## Sola lettura, con un'azione registrata

VD Google legge. L'unica eccezione è un'azione di sanificazione (cancellare il risultato di attestazione in cache di Google Wallet / Google Pay per forzare una nuova verifica). Ogni azione che modifica lo stato chiede una conferma sul dispositivo e viene scritta in un registro azioni locale in JSON. Un agente che guida la WebUI vede la stessa conferma e lo stesso registro, non c'è alcun percorso nascosto o non registrato.

## Un file, non un servizio di rete

VD Google non espone alcuna API di rete né socket per i tuoi dati: l'app non dichiara alcun permesso, e la WebUI accede alla rete solo per i propri aggiornamenti firmati e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download. Un agente consuma il **file di export**, non chiama un servizio. Questa è la garanzia di privacy, mantenuta anche per l'automazione.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
