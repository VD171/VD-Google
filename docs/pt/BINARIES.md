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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · Português · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Binários embarcados: procedência e auditoria

O VD Google promete que nada opaco é embarcado dentro dele. Ele roda como root e lê seu
estado mais privado, então você precisa poder ver exatamente o que ele carrega. Esta
página lista todas as ferramentas nativas que o aplicativo e o módulo embarcam, de onde
cada uma vem e como conferi-las.

## Princípio

O VD Google embarca duas ferramentas nativas, ambas compiladas a partir do código-fonte.
O aplicativo e o módulo WebUI carregam ambos um comando `sqlite3`, necessário porque o
próprio SQLite do framework do Android falha ao abrir os bancos de dados de outros
aplicativos em algumas ROMs de fabricantes, o que faria o VD Google não ler nada nesses
dispositivos (veja [Arquitetura](ARCHITECTURE.md) para entender o porquê). O módulo WebUI
carrega adicionalmente o `ed25519-mini`, um pequeno verificador de assinatura que o
subsistema de self-update executa para conferir que cada atualização que ele busca está
assinada pela chave do projeto antes de ser aplicada.

- **Compilado a partir do código-fonte, nunca de um dispositivo.** Ambas as ferramentas
  são construídas a partir de sua fonte oficial de domínio público com o NDK do Android,
  nunca copiadas de um telefone e nunca distribuídas como um pacote pré-compilado. O
  `sqlite3` é vinculado apenas à própria biblioteca C do Android, então ele não carrega
  bibliotecas embarcadas próprias.
- **Os mesmos bytes em todo lugar.** O `sqlite3` idêntico é embarcado no aplicativo (sob
  `assets/bin/`) e no módulo WebUI (sob `bin/`), então ambos leem por um único motor e
  concordam.
- **A soma de verificação é a identidade.** Seja qual for o caminho em que uma cópia
  esteja, ela só é a ferramenta real se o seu SHA-256 corresponder ao valor registrado.
- **Uma trilha de auditoria registrada.** Cada diretório de ABI carrega um
  `PROVENANCE.json` registrando a fonte (versão, URL, SHA-256), as flags de compilação, a
  toolchain e o SHA-256 do binário distribuído. Nada é embarcado sem uma entrada que você
  possa conferir.

## Origem

O `.github/scripts/build_bin.sh` constrói o `sqlite3` em três passos:

1. Ele baixa a **amalgamation oficial do SQLite** de `sqlite.org`, um único `sqlite3.c` de
   domínio público, fixado e verificado contra um SHA-256 registrado.
2. Ele o compila para cada ABI com o NDK do Android (`clang`, API 26) no shell de linha de comando `sqlite3`,
   deixando de fora os recursos de shell interativo (`readline`, `ncurses`), porque o VD Google só
   o executa de forma não interativa.
3. Ele remove os símbolos de cada binário e grava o `PROVENANCE.json` dele.

Como ele é construído contra a própria biblioteca C do Android (`bionic`) e nada mais, o
binário é autossuficiente: não há fecho de bibliotecas compartilhadas para distribuir nem
`LD_LIBRARY_PATH` para definir. Os únicos recursos compilados são o motor de consultas
padrão, mais FTS5, R*Tree, as funções matemáticas e a tabela `dbstat`. O carregamento de extensões externas
está desabilitado.

## Os arquivos

Shell de linha de comando **SQLite** oficial, construído a partir da **amalgamation 3.55.0
do SQLite**. Um binário autossuficiente por ABI, sem bibliotecas embarcadas. Cada binário,
com o seu SHA-256 e tamanho:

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

As mesmas somas de verificação estão registradas em cada `bin/<abi>/PROVENANCE.json`, que é
distribuído ao lado do binário.

## O verificador de atualizações

O módulo WebUI também distribui o `ed25519-mini`, um pequeno binário por ABI, sob
`webui/vdlu/verify/<abi>/`. É o verificador que o subsistema de self-update executa para
conferir a assinatura Ed25519 de cada atualização antes de aplicá-la. Nada é instalado que
a chave do projeto não tenha assinado. Assim como o `sqlite3`, ele é compilado a partir do
código-fonte (TweetNaCl 20140427, domínio público) com o NDK do Android, e cada diretório
de ABI carrega o seu próprio `PROVENANCE.json` (URL da fonte, versão, flags de build,
toolchain, SHA-256). O código-fonte e o script de build dele ficam no repositório [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Cada verificador distribuído, com o seu SHA-256 e tamanho:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifique você mesmo

A partir de um checkout do código-fonte, confirme cada arquivo distribuído:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Cada hash deve corresponder à listagem acima, e as cópias do `sqlite3` do aplicativo e da
WebUI devem corresponder uma à outra. Para auditar uma ferramenta de ponta a ponta, baixe
novamente a fonte fixada listada em seu `PROVENANCE.json`, verifique o seu SHA-256,
recompile-a com as flags e a toolchain registradas e compare o resultado com o binário que
é distribuído. A compilação do `sqlite3` é reproduzível: o mesmo código-fonte, as mesmas flags e a mesma revisão do NDK dão os mesmos bytes, seja qual for o diretório em que ele é compilado.

## Integridade em tempo de flash

O módulo WebUI verifica a si mesmo enquanto se instala. Cada arquivo embarcado é distribuído
ao lado de um companheiro `.sha256`, e o `customize.sh` verifica cada um antes de tocar no sistema. Se um arquivo foi corrompido ou o `.zip` foi truncado no trânsito, o flash é abortado
com uma mensagem clara em vez de instalar um payload danificado. Se o `sha256sum` do aparelho não entender `-c`, essa verificação é pulada com um aviso, e o `sqlite3` embarcado ainda é conferido com o seu SHA-256 registrado.

## Para que serve

O `sqlite3` é executado como root, contra uma cópia de um banco de dados feita à parte, puramente para **ler**. Ele nunca é usado para gravar em nenhum dos bancos de dados
do Google. Seu único trabalho é permitir que o VD Google leia os mesmos valores em todo
dispositivo. O único outro binário embarcado é o verificador `ed25519-mini` descrito
acima. O módulo WebUI também carrega o `etc/vdgoogle_helper.dex`, um pequeno auxiliar compilado a partir de `VDGoogle/dex/` neste repositório quando a release é gerada, usado apenas para mostrar os nomes e os ícones dos aplicativos na lista de Atestações. O aplicativo também carrega duas bibliotecas pequenas, incluídas quando o APK é compilado: `libksusu.so`, compilada a partir de `ksusu.c` neste repositório, e `libandroidx.graphics.path.so`, parte do AndroidX do Google.

Em um aparelho sem `curl`, o módulo WebUI baixa um da mesma origem das atualizações na primeira vez que procura por elas. O manifesto assinado e o SHA-256 dele são verificados antes do uso, e ele fica guardado em `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
