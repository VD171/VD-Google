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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · Italiano · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privacy

La privacy non è una funzionalità di VD Google: è l'intero scopo. Questa pagina dichiara
esattamente cosa l'app fa e non fa con i tuoi dati, in termini chiari che puoi verificare.

## La promessa

- **Nessun permesso di internet viene concesso.** Il manifest dell'app non dichiara alcun
  permesso: né internet, né archiviazione, né contatti, niente. Non c'è nulla da
  consentire.
- **Niente di ciò che legge viene memorizzato, inviato o trasmesso** fuori dal tuo dispositivo. Il modulo WebUI può scaricare i propri aggiornamenti firmati e, su un dispositivo senza `curl`, una copia firmata di questo strumento di download, ma non invia nulla su di te.
- Ogni lettura avviene **localmente, tramite root**, e resta sul dispositivo.

## Perché ha bisogno di root invece dei permessi

Lo stato di RCS, Wallet e attestazione che VD Google spiega vive in aree protette di Android
riservate al sistema, che le app normali non possono vedere. VD Google le legge con root
anziché chiederti permessi ampi. Root è la via d'accesso stretta e verificabile, una pila di
permessi runtime sarebbe la via ampia e dispersiva. L'app sceglie quella stretta.

## L'esportazione è sanificata

Quando esporti un report, VD Google lo sanifica prima di scriverlo:

- **Mai incluso:** il tuo numero di telefono, qualsiasi credenziale, cookie o token, il
  contenuto dei messaggi, i nomi dei contatti o i blob grezzi di capacità.
- **Omesso o oscurato:** le chiavi e i valori che somigliano a segreti vengono omessi, e le lunghe sequenze di cifre vengono
  sostituite con un segnaposto.
- **La diagnostica** contiene solo la struttura (nomi di schema, conteggi, dimensioni,
  versioni, flag delle funzionalità RCS). Qualsiasi impronta per-identità che dovesse comparire all'interno di un nome viene compattata ed eliminata.

Il report è tuo. L'app lo scrive dove scegli tu, la WebUI lo scrive nella tua cartella Download, viene condiviso solo se lo condividi tu, e non
contiene nulla che ti identifichi.

## Le azioni sono esplicite e registrate

VD Google può cancellare il risultato di attestazione memorizzato in cache di Google Wallet / Google Pay
affinché una futura verifica riparta da zero, il che riavvia brevemente i servizi Google Play. Qualsiasi azione che cambia lo stato:

1. ti chiede prima di confermare, e
2. viene scritta in un log JSON locale sul dispositivo.

Nessuna di queste azioni raggiunge mai la rete, e niente di ciò che fa lascia il tuo telefono.

## Verificalo tu stesso

Non devi credere a nulla di tutto questo sulla fiducia:

- Il sorgente è pubblico: <https://github.com/VD171/VD-Google>.
- Il manifest è nel sorgente, verifica che non dichiari alcun permesso.
- La Content-Security-Policy della WebUI è nel sorgente, verifica che consenta solo l'origine del feed di aggiornamento e blocchi tutte le altre.
- I binari inclusi sono documentati con i checksum in [Binari inclusi](BINARIES.md).

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
