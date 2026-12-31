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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · Português · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privacidade

Privacidade não é um recurso do VD Google: é todo o seu propósito. Esta página declara
exatamente o que o aplicativo faz e não faz com os seus dados, em termos simples que você
pode verificar.

## A promessa

- **Nenhuma permissão de internet é concedida.** O manifest do aplicativo não declara
  permissão alguma: nem internet, nem armazenamento, nem contatos, nada. Não há nada a
  autorizar.
- **Nada do que você lê é armazenado, enviado ou transmitido** para fora do seu dispositivo.
  O módulo WebUI pode buscar as próprias atualizações assinadas e, em um aparelho sem `curl`, uma cópia assinada dessa ferramenta de download, mas não envia nada sobre você.
- Toda leitura acontece **localmente, por meio do root**, e permanece no dispositivo.

## Por que ele precisa de root em vez de permissões

O estado de RCS, Wallet e atestação que o VD Google explica vive em áreas protegidas,
exclusivas do sistema, do Android, que aplicativos normais não conseguem ver. O VD Google
os lê com root em vez de pedir a você permissões amplas. O root é a entrada estreita e
auditável, uma pilha de permissões de runtime seria a via ampla e vazante. O aplicativo
escolhe a estreita.

## A exportação é higienizada

Quando você exporta um relatório, o VD Google o higieniza antes de gravar:

- **Nunca incluído:** seu número de telefone, qualquer credencial, cookie ou token,
  conteúdo de mensagens, nomes de contatos ou blobs brutos de capacidade.
- **Descartado ou ocultado:** chaves e valores que parecem segredos ficam de fora, e longas sequências de dígitos são
  substituídas por um marcador.
- **O diagnóstico** carrega apenas estrutura (nomes de esquema, contagens, tamanhos,
  versões, flags de recurso do RCS). Qualquer impressão digital ligada a uma identidade que por acaso apareça
  dentro de um nome é removida.

O relatório é seu. O aplicativo o grava onde você escolher, a WebUI o grava na sua pasta Downloads, ele é compartilhado apenas se você o
compartilhar, e não contém nada que identifique você.

## As ações são explícitas e registradas

O VD Google pode limpar o resultado de atestação em cache do Google Wallet / Google Pay, para que uma
futura reavaliação comece do zero, o que reinicia os serviços do Google Play por um instante. Qualquer ação que altera o estado:

1. pede que você confirme primeiro, e
2. é gravada em um log JSON local no dispositivo.

Nenhuma ação dessas jamais alcança a rede, e nada do que ela faz sai do seu telefone.

## Verifique você mesmo

Você não precisa aceitar nada disso por confiança:

- O código-fonte é público: <https://github.com/VD171/VD-Google>.
- O manifest está no código-fonte, confirme que ele não declara permissões.
- A Content-Security-Policy da WebUI está no código-fonte, confirme que ela libera só a
  origem do feed de atualização e bloqueia todas as outras.
- Os binários embarcados estão documentados com somas de verificação em
  [Binários embarcados](BINARIES.md).

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
