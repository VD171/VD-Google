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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · Italiano · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Contribuire

Grazie per il tuo interesse in VD Google. I contributi sono benvenuti: traduzioni,
segnalazioni di bug, documentazione e codice.

## Regole di base

- **VD Google legge la verità e non falsifica mai nulla.** I contributi devono mantenerlo
  tale. Un vero esito negativo resta negativo, una cache obsoleta è etichettata come
  memorizzata in cache, un valore mancante è Sconosciuto. Non ammorbidire una lettura per
  farla apparire più gradevole.
- **La privacy è assoluta.** L'app non dichiara alcun permesso e legge solo sul dispositivo.
  La WebUI raggiunge la rete per una cosa soltanto, recuperare i propri aggiornamenti firmati e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download. Mantienila così: non aggiungere mai un permesso all'app, non
  aggiungere mai telemetria e non inviare mai nulla sull'utente fuori dal dispositivo.
- **L'app e la WebUI sono identiche.** Qualsiasi modifica a ciò che viene mostrato, o al
  report esportato, deve approdare in entrambe, con la stessa formulazione. Non devono mai
  divergere.
- **Le etichette vivono in entrambe, in 22 lingue.** Ogni stringa rivolta all'utente è
  definita per l'app (`res/values*/strings.xml`) e per la WebUI (`webroot/lang/`). Se
  aggiungi o modifichi un'etichetta, aggiorna tutte le lingue.

## Traduzioni

Le traduzioni sono il contributo più semplice e prezioso. Il readme è tradotto per lingua
(`README.<lang>.md`), le stringhe dell'app e della WebUI per lingua, e questa documentazione
sotto `docs/<lang>/`. Mantieni la terminologia coerente all'interno di una lingua, rispetta
il tono esistente e non tradurre mai automaticamente un termine tecnico di cui non sei sicuro.

## Segnalare un bug

Apri una issue con il modello del tuo dispositivo, la versione di Android e, se riguarda una
lettura, un'**esportazione** (non contiene dati personali). La sezione diagnostica
dell'esportazione è costruita esattamente per questo.

## Codice

- Compila in release, mai in debug. Testa su un dispositivo reale con root.
- Tieni i commenti fuori dal codice, i nomi spiegano l'intento. L'unica intestazione è il
  banner della licenza in cima a ogni file sorgente.
- Rispetta lo stile esistente e mantieni le modifiche mirate.

## Licenza

Contribuendo, accetti che il tuo contributo sia rilasciato sotto la
**GNU AGPL-3.0-or-later** del progetto.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
