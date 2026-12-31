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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · Italiano · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struttura dei file

Come è organizzato il repository di VD Google, così da poterti orientare nel codice sorgente.

```
VD-Google/
├── README.md, README.<lang>.md       # il readme, in 22 lingue
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # note di rilascio rivolte all'utente
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # governance (inglese canonico)
├── images/                           # logo e immagini promozionali
├── docs/                             # questa documentazione (fonte del wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # gli screenshot dell'app, per lingua
│   └── <lang>/                       # le stesse docs in ogni lingua
├── tools/                            # gen-update-json.sh, che scrive update.json
├── .github/                          # workflow di CI, release e wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, verifiche di provenienza
└── VDGoogle/                         # il progetto Gradle
    ├── app/                          # l'app Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # i lettori e i loro modelli di dati
    │       │   ├── ui/               # schermate Compose e view model
    │       │   ├── root/             # il ponte libsu RootService
    │       │   └── util/             # esportazione, formattazione, registro delle azioni
    │       ├── cpp/                  # ksusu.c, l'helper di root-exec (compilato in un .so)
    │       ├── aidl/                 # l'interfaccia IPC di RootService
    │       ├── res/                  # icone, temi e le stringhe in 22 lingue
    │       └── assets/bin/           # il sqlite3 incluso (vedi BINARIES.md)
    ├── dex/                          # sorgente del dex helper della WebUI
    └── webui/                        # il modulo WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # il sqlite3 incluso, per ABI
        ├── etc/                      # vdgoogle_helper.dex, l'helper sul dispositivo (compilato da dex/)
        ├── vdlu/                     # il sottosistema di auto-aggiornamento firmato
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # la chiave pubblica del progetto
        │   └── verify/<abi>/         # il verificatore ed25519-mini (vedi BINARIES.md)
        └── webroot/                  # la WebUI HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # le stringhe in 22 lingue per la WebUI
```

## Dove vivono le cose

- **I reader**: cosa VD Google legge e come lo legge, vivono solo in
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (l'app) e
  `VDGoogle/webui/webroot/scripts.js` (la WebUI). I due si rispecchiano esattamente.
- **Le stringhe** contengono ogni etichetta in 22 lingue, in due insiemi speculari: l'app sotto
  `res/values*/strings.xml`, la WebUI sotto `webroot/lang/`. Un'etichetta modificata in uno viene modificata anche nell'altro.
- **La documentazione** vive in `docs/`. È la fonte autorevole per il wiki del progetto, il
  wiki è generato da essa (vedi `.github/scripts/gen_wiki.sh`).
- **Lo strumento incluso** (`sqlite3`) vive in `assets/bin/` per l'app e `bin/` per il
  modulo, ed è documentato in [Binari inclusi](BINARIES.md).

## Output della build

Le build di release producono l'APK e lo ZIP della WebUI. Gli artefatti di build non sono
committati. Vedi il readme per come compilare.

## Stato a runtime

Sul dispositivo, il modulo WebUI mantiene il suo stato sotto `/data/adb/vdgoogle/`:

- `.job-*`: lo spazio di lavoro di breve durata di una lettura in background: il suo output e le copie di un database messe da parte affinché una query non
  tocchi mai il file vivo. Ogni lettura elimina il proprio, e qualsiasi residuo di
  un'esecuzione interrotta viene ripulito da una lettura successiva. Niente qui
  viene conservato.
- `actions.jsonl`: il log locale delle azioni (la cancellazione della
  cache di Google Wallet / Google Pay e ogni export), una riga JSON ciascuna, limitato alle ultime 200 voci. Non lascia
  mai il dispositivo.
- `vdlu/`: le impostazioni e lo stato dell'auto-aggiornamento, più lo strumento di download se è stato necessario scaricarne uno. Si trovano fuori dal modulo, quindi reinstallarlo non li azzera.

L'app mantiene invece le stesse copie scratch di breve durata nella propria cache privata, e
scrive il suo log delle azioni all'interno della propria directory privata dei file.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
