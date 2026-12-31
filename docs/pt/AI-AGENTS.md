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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · Português · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agentes de IA

O VD Google transforma os próprios registros do Google no aparelho em algo que um **agente de IA consegue ler em um único passo**. Em vez de abrir vários apps e bancos de dados do Google e adivinhar o que significam, um agente lê uma única **exportação** estruturada e sabe exatamente o que o aparelho reporta sobre RCS e Google Wallet / Google Pay.

Esta página expande a ideia apresentada no README.

## A exportação

Tanto o App quanto a WebUI produzem a mesma exportação JSON:

- **App**: a ação **Exportar** compartilha ou salva o relatório.
- **WebUI**: a ação **Exportar** grava em `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

As duas têm o mesmo esquema, porque o app e a WebUI são mantidos idênticos. Nada é enviado a lugar nenhum: a exportação é gravada no aparelho e fica nele.

## O que há nela

A exportação é um único objeto JSON com estas chaves de nível superior:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: o que gerou o relatório, a partir de qual superfície (app ou WebUI), a versão do esquema e quando, no fuso rotulado do aparelho.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: os vereditos principais como um simples true ou false, ou null quando o aparelho não dá resposta, para que um agente leia a resposta sem derivá-la dos detalhes abaixo.
- `device`: fabricante, modelo, versão do Android e nível de SDK.
- `rcs`: disponibilidade, estado, versão da configuração, contatos compatíveis, autorização da operadora, presença (UCE) e os horários relacionados.
- `wallet`: qual aplicativo de pagamento está instalado (Google Wallet e Google Pay), a atestação de pagamento, o resumo da lista de autorização de pagamentos (quantos aplicativos que pediram ao Google um veredito de pagamento neste aparelho foram autorizados), hardware NFC, o estado do pagamento por aproximação, aceitação do bloqueio de tela e se algum cartão já foi adicionado. Também mostra o motivo que o Google Pay salvou, se ele bloqueou o aparelho.
- `diagnostics`: uma seção de autoverificação, feita para relatórios de bug.

A exportação não carrega **nenhum dado pessoal**: nenhum número de telefone, nenhuma credencial, nenhum conteúdo de mensagem, nenhum nome de contato. Todo valor é a leitura honesta: um negativo real continua `false` e um valor ausente é `null`. `available`, `state` e `featureEnabled` são flags que o Google mantém em cache e podem estar atrasadas, então confie em `rcsConnected`.

## Somente leitura, com uma ação registrada

O VD Google lê. A única exceção é uma ação de higienização (limpar o resultado de atestação em cache do Google Wallet / Google Pay para forçar uma reavaliação). Toda ação que altera estado pede uma confirmação no aparelho e é escrita num log de ações local em JSON. Um agente operando a WebUI vê a mesma confirmação e o mesmo log, não existe caminho oculto nem sem registro.

## Um arquivo, não um serviço de rede

O VD Google não expõe nenhuma API de rede nem socket para os seus dados: o aplicativo não declara permissão nenhuma, e a WebUI acessa a rede apenas para as próprias atualizações assinadas e, em um aparelho sem `curl`, uma cópia assinada dessa ferramenta de download. Um agente consome o **arquivo de exportação**, ele não chama um serviço. Essa é a garantia de privacidade, mantida até na automação.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
