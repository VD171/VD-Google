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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · Português · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Estrutura de arquivos

Como o repositório do VD Google está organizado, para que você consiga se orientar no
código-fonte.

```
VD-Google/
├── README.md, README.<lang>.md       # o readme, em 22 idiomas
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # notas de release voltadas ao usuário
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # governança (inglês canônico)
├── images/                           # logo e imagens promocionais
├── docs/                             # esta documentação (fonte do wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # os screenshots do app, por idioma
│   └── <lang>/                       # as mesmas docs em cada idioma
├── tools/                            # gen-update-json.sh, que grava o update.json
├── .github/                          # workflows de CI, release e wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, verificações de proveniência
└── VDGoogle/                         # o projeto Gradle
    ├── app/                          # o app Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # os leitores e seus modelos de dados
    │       │   ├── ui/               # telas Compose e view model
    │       │   ├── root/             # a ponte libsu RootService
    │       │   └── util/             # exportação, formatação, registro de ações
    │       ├── cpp/                  # ksusu.c, o auxiliar de root-exec (compilado para um .so)
    │       ├── aidl/                 # a interface IPC do RootService
    │       ├── res/                  # ícones, temas e as strings de 22 idiomas
    │       └── assets/bin/           # o sqlite3 empacotado (ver BINARIES.md)
    ├── dex/                          # código-fonte do dex auxiliar da WebUI
    └── webui/                        # o módulo WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # o sqlite3 empacotado, por ABI
        ├── etc/                      # vdgoogle_helper.dex, o auxiliar no dispositivo (compilado a partir de dex/)
        ├── vdlu/                     # o subsistema de auto-atualização assinada
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # a chave pública do projeto
        │   └── verify/<abi>/         # o verificador ed25519-mini (ver BINARIES.md)
        └── webroot/                  # a WebUI HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # as strings de 22 idiomas da WebUI
```

## Onde cada coisa vive

- **Os leitores**: o que o VD Google lê e como lê, vivem apenas em
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (o aplicativo) e
  `VDGoogle/webui/webroot/scripts.js` (a WebUI). Os dois se espelham exatamente.
- **Os textos** guardam todo rótulo em 22 idiomas, em dois conjuntos espelhados: o aplicativo sob
  `res/values*/strings.xml`, a WebUI sob `webroot/lang/`. Um rótulo alterado em um é alterado no outro.
- **A documentação** vive em `docs/`. É a fonte da verdade para o wiki do projeto, o wiki
  é gerado a partir dela (veja `.github/scripts/gen_wiki.sh`).
- **A ferramenta embarcada** (`sqlite3`) vive em `assets/bin/` para o aplicativo e `bin/`
  para o módulo, e está documentada em [Binários embarcados](BINARIES.md).

## Saída da build

Builds de release produzem o APK e o ZIP da WebUI. Os artefatos de build não são
commitados. Veja o readme para saber como compilar.

## Estado em tempo de execução

No dispositivo, o módulo WebUI mantém o seu estado sob `/data/adb/vdgoogle/`:

- `.job-*`: a área de trabalho temporária de uma leitura em segundo plano: a saída dela e as cópias de um banco de dados feitas à parte para que uma consulta nunca toque no arquivo em uso. Cada leitura apaga a sua, e
  qualquer resíduo de uma execução interrompida é limpo por uma leitura posterior.
  Nada aqui é mantido.
- `actions.jsonl`: o log local das ações (a limpeza do cache do
  Google Wallet / Google Pay e cada exportação), uma linha JSON cada, limitado às últimas 200 entradas. Ele nunca sai do
  dispositivo.
- `vdlu/`: as configurações e o estado da autoatualização, além da ferramenta de download, se foi preciso baixar uma. Eles ficam fora do módulo, então reinstalá-lo não os redefine.

O aplicativo mantém as mesmas cópias scratch de curta duração no seu próprio cache
privado, e grava o seu log de ações dentro do seu próprio diretório de arquivos privado.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
