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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · Français · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Structure des fichiers

Comment le dépôt VD Google est organisé, pour que vous puissiez vous repérer dans le code source.

```
VD-Google/
├── README.md, README.<lang>.md       # le readme, en 22 langues
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # notes de version destinées à l'utilisateur
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # gouvernance (anglais canonique)
├── images/                           # logo et images promotionnelles
├── docs/                             # cette documentation (source du wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # les captures d'écran de l'application, par langue
│   └── <lang>/                       # les mêmes docs dans chaque langue
├── tools/                            # gen-update-json.sh, qui écrit update.json
├── .github/                          # workflows de CI, de release et de wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, vérifications de provenance
└── VDGoogle/                         # le projet Gradle
    ├── app/                          # l'app Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # les lecteurs et leurs modèles de données
    │       │   ├── ui/               # écrans Compose et view model
    │       │   ├── root/             # le pont libsu RootService
    │       │   └── util/             # export, mise en forme, journal des actions
    │       ├── cpp/                  # ksusu.c, l'assistant root-exec (compilé en .so)
    │       ├── aidl/                 # l'interface IPC RootService
    │       ├── res/                  # icônes, thèmes et les chaînes en 22 langues
    │       └── assets/bin/           # le sqlite3 fourni (voir BINARIES.md)
    ├── dex/                          # source du dex d'assistance de la WebUI
    └── webui/                        # le module WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # le sqlite3 fourni, par ABI
        ├── etc/                      # vdgoogle_helper.dex, l'assistant sur l'appareil (compilé depuis dex/)
        ├── vdlu/                     # le sous-système d'auto-mise à jour signée
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # la clé publique du projet
        │   └── verify/<abi>/         # le vérificateur ed25519-mini (voir BINARIES.md)
        └── webroot/                  # la WebUI HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # les chaînes en 22 langues pour la WebUI
```

## Où les choses se trouvent

- **Les lecteurs**: ce que lit VD Google et la façon dont il le lit, vivent uniquement dans `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (l'application) et `VDGoogle/webui/webroot/scripts.js` (la WebUI). Les deux se reflètent exactement l'un l'autre.
- **Les chaînes** contiennent chaque libellé en 22 langues, en deux jeux en miroir : l'application sous `res/values*/strings.xml`, la WebUI sous `webroot/lang/`. Un libellé modifié dans l'un est modifié dans l'autre.
- **La documentation** vit dans `docs/`. Elle est la source de vérité du wiki du projet, le wiki en est généré (voir `.github/scripts/gen_wiki.sh`).
- **L'outil embarqué** (`sqlite3`) vit dans `assets/bin/` pour l'application et `bin/` pour le module, et est documenté dans [Binaires embarqués](BINARIES.md).

## Sortie de compilation

Les compilations en release produisent l'APK et le ZIP de la WebUI. Les artefacts de compilation ne sont pas versionnés. Consultez le readme pour savoir comment compiler.

## État au moment de l'exécution

Sur l'appareil, le module WebUI conserve son état sous `/data/adb/vdgoogle/` :

- `.job-*` : l'espace de travail éphémère d'une lecture en arrière-plan : sa sortie et les copies d'une base de données prises à part afin qu'une requête ne touche jamais au fichier actif. Chaque lecture supprime le sien, et tout reliquat d'une exécution interrompue est effacé par une lecture ultérieure. Rien ici n'est conservé.
- `actions.jsonl` : le journal local des actions (l'effacement du cache de Google Wallet / Google Pay et chaque export), une ligne JSON chacune, plafonné aux 200 dernières entrées. Il ne quitte jamais l'appareil.
- `vdlu/` : les réglages et l'état de la mise à jour automatique, ainsi que l'outil de téléchargement s'il a fallu en récupérer un. Ils se trouvent hors du module, donc le réinstaller ne les réinitialise pas.

L'application conserve plutôt les mêmes copies éphémères dans son propre cache privé, et écrit son journal d'actions à l'intérieur de son propre répertoire de fichiers privés.

<!-- doc-footer -->

---

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
