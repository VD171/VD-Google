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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · Português · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Guia do usuário do VD Google

Um passo a passo amigável e completo do VD Google: o que ele mostra, o que cada linha
significa e como ler o seu dispositivo com honestidade. O VD Google lê o estado de RCS,
Google Wallet / Google Pay e das atestações do Play Integrity que os aplicativos solicitam, e explica
cada item em palavras simples. Ele lê apenas no seu aparelho e nunca altera nada a menos que você peça.

## Índice

- [1. O que é o VD Google](#1-o-que-é-o-vd-google)
- [2. O que ele não é](#2-o-que-ele-não-é)
- [3. Requisitos](#3-requisitos)
- [4. Aplicativo ou WebUI](#4-aplicativo-ou-webui)
- [5. Instalação e primeira execução](#5-instalação-e-primeira-execução)
- [6. As abas](#6-as-abas)
  - [6.1 Sobre](#61-sobre)
  - [6.2 RCS](#62-rcs)
  - [6.3 Carteira](#63-carteira)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Atestações](#65-atestações)
  - [6.6 Atualizações](#66-atualizações)
- [7. Exporte seu relatório](#7-exporte-seu-relatório)
- [8. Ações que alteram o estado](#8-ações-que-alteram-o-estado)
- [9. Idioma e tema](#9-idioma-e-tema)
- [10. Perguntas frequentes](#10-perguntas-frequentes)

## 1. O que é o VD Google

O VD Google é um leitor. Ele olha o que os próprios aplicativos do Google já armazenam no
seu dispositivo sobre três coisas, e explica cada uma delas para que você realmente a
entenda:

- **RCS**: se o chat moderno está mesmo funcionando na sua linha, com quem você pode
  conversar e se o Gemini no Google Messages está pronto.
- **Google Wallet / Google Pay**: qual aplicativo de pagamento você tem e se o seu dispositivo
  está configurado, atestado e autorizado para pagamentos por aproximação.
- **Atestações do Play Integrity**: quais aplicativos pediram ao Android para provar que
  o seu dispositivo é genuíno, e se o Google atualmente o certifica.

Tudo é lido localmente, por meio do root, e mostrado com uma explicação. Nenhum valor é
inventado: quando o dispositivo não tem uma resposta, o VD Google diz "Desconhecido" em
vez de adivinhar.

## 2. O que ele não é

**O VD Google não é um verificador de integridade.** Ele não executa nem relata nenhum
veredito basic / device / strong. Esse resultado vive apenas dentro do token criptografado
que um aplicativo envia ao seu próprio servidor, e nunca é armazenado no dispositivo,
então nenhum leitor honesto pode mostrá-lo. Ferramentas que afirmam exibir o seu "veredito
do Play Integrity" localmente estão mostrando a você um palpite em cache ou uma requisição
que elas mesmas fizeram, não a resposta real.

O VD Google também não faz spoof de nada, nem oculta ou forja. Ele lê a verdade. Se um valor
parecer errado para você, o objetivo deste guia é explicar por que a verdade parece assim.

## 3. Requisitos

- **Android 8.0 (API 26) ou mais recente.**
- **Root.** Os dados que o VD Google lê vivem em áreas protegidas, exclusivas do sistema,
  do Android, alcançáveis apenas com root. Qualquer solução de root moderna funciona:
  KernelSU, KernelSU Next, APatch ou Magisk.
- **Zero telemetria.** O aplicativo não declara permissão alguma. A WebUI acessa a rede
  apenas para buscar as próprias atualizações assinadas e, em um aparelho sem `curl`, uma cópia assinada dessa ferramenta de download, nunca para enviar os seus dados.

## 4. Aplicativo ou WebUI

O VD Google é distribuído de duas formas, e elas mostram exatamente as mesmas informações:

- **O aplicativo (APK).** Um aplicativo Android normal que você instala e abre. Pede root
  na primeira vez, como qualquer aplicativo root.
- **O módulo WebUI (ZIP).** Instale-o no seu gerenciador de root (KernelSU, APatch ou
  Magisk) e abra-o de lá. Nada é instalado como aplicativo, ele roda dentro da WebUI do seu
  gerenciador de root.

Escolha o que preferir. As telas, a redação e o relatório exportado são idênticos entre os
dois. O módulo WebUI adiciona uma tela que o aplicativo não precisa: uma aba
**Atualizações** que mantém o próprio módulo em dia (o aplicativo se atualiza como qualquer
aplicativo instalado). Veja [6.6 Atualizações](#66-atualizações).

## 5. Instalação e primeira execução

**Aplicativo:** instale o APK e abra-o. Na primeira vez, conceda root quando o seu
gerenciador de root pedir. Se você negar ou dispensar o root, o VD Google mostra uma tela
explicando por que o root é necessário e oferece tentar de novo.

**WebUI:** instale o ZIP como módulo no seu gerenciador de root e, em seguida, abra a
WebUI do módulo pelo gerenciador. Cada aba lê os seus dados quando você a abre.

No aplicativo, você pode escolher o seu idioma na primeira abertura e mudá-lo depois pelo ícone
de engrenagem no topo. A WebUI segue o idioma do seu sistema, e você pode mudá-lo na aba Sobre dela.

## 6. As abas

Há cinco abas de leitura, na parte de baixo no aplicativo e no topo na WebUI: Sobre, DroidGuard, RCS, Carteira e Atestações. A
aba Sobre abre primeiro. O módulo WebUI adiciona uma sexta aba, Atualizações, para a sua
própria autoatualização.

### 6.1 Sobre

O que é o aplicativo, a promessa de privacidade, a versão e os links. Leia a seção de
privacidade uma vez: é todo o propósito do aplicativo.

### 6.2 RCS

Esta é a aba mais rica. Os horários são sempre mostrados no fuso horário do seu
dispositivo, com o fuso rotulado.

- **Conexão**: a única linha que diz a verdade. Ela é calculada a partir da configuração
  real do chat e do motor de provisionamento, então diz Conectado quando o RCS está de
  fato funcionando na sua linha, mesmo no Android mais novo, onde as flags antigas mentem.
  **Na dúvida, confie nesta linha.**
- **Operadora**: a operadora móvel da sua linha (nome e MCC/MNC), obtida do seu SIM de
  dados em telefones com dois SIMs.
- **Sinalizador de disponibilidade (cache)**: um sinalizador em cache que o aplicativo de mensagens mantém para o seu próprio número. Ele pode ficar desatualizado depois que o RCS já está
  funcionando, então um "Não" aqui não significa que o RCS está desligado. Confie na linha
  Conexão acima.
- **Seu número RCS**: o número registrado para RCS, mascarado por padrão. Toque no olho (**Mostrar** na WebUI) para exibi-lo.
- **Estado de provisionamento (cache)** e **Versão da configuração**: valores internos
  que o aplicativo de mensagens mantém. Eles podem aparecer como 0 mesmo com o RCS
  funcionando. Veja a nota sobre operadora x backend do Google abaixo.
- **Contatos compatíveis com RCS**: quantos dos seus contatos sabidamente têm suporte ao chat RCS no momento.
- **Sinalizador de recurso (cache)**: se o aplicativo de mensagens tem o recurso RCS ligado.
  O sinalizador fica em cache, então pode atrasar.
- **Autorização da operadora**, **Presença (UCE)**, **Serviço IMS presente**: estes descrevem
  o caminho de RCS *da operadora* (a rede IMS da operadora). Um "Não" aqui é normal
  quando o seu RCS roda pelo próprio backend do Google em vez da operadora. Veja abaixo.
- **Gemini**: se o Gemini no Google Messages está pronto: **Magic Compose** (a ajuda de
  escrita do Gemini), **AICore** (o motor no dispositivo que roda o Gemini Nano) e **Chat com o Gemini**, que é entregue por RCS e, portanto, precisa do RCS conectado.
- **Datas e horários**: provisionamento, sincronização, última mensagem, expiração do token e
  mais.

**RCS da operadora x backend do Google.** Há duas formas de o RCS chegar ao seu telefone.
Uma é o RCS *da sua operadora* pela rede IMS dela, a outra é o *próprio backend do Google*
(Jibe), que funciona por cima, independente da operadora. Se o seu RCS roda pelo backend
do Google, como é o caso da maioria das pessoas, então as linhas do lado da operadora
(autorização da operadora, presença/UCE, serviço IMS, versão da configuração) são
genuinamente "Não" ou "0", e isso está correto, não é um cache desatualizado. O seu RCS
pode ter funcionado assim por anos. A linha Conexão é o que diz a você que ele está
funcionando.

### 6.3 Carteira

- **Aparelho atestado**: se o Google julgou este dispositivo genuíno e seguro o
  suficiente para guardar cartões de pagamento. É o último resultado que o Google salvou
  neste dispositivo, então pode atrasar em relação ao aplicativo Wallet até o Google
  reavaliar. Se o resultado salvo estiver ausente, o VD Google mostra **Desconhecido** em
  vez de um "Não" enganoso.
- **Última verificação**: quando essa verificação de segurança foi concluída pela última
  vez.
- **Carteira do Google instalada**, **Google Pay instalado**: qual aplicativo de pagamento você
  tem. O Google divide os pagamentos entre a Carteira do Google (Google Wallet) e o Google Pay conforme o país,
  então você pode ter um, o outro ou ambos.
- **Google Pay bloqueado**: o motivo que o Google Pay salvou ao bloquear este aparelho.
  `ROOTED_DEVICE` significa que ele considera o aparelho rooteado. Um "-" significa que não
  há bloqueio salvo, não que o aparelho foi aprovado.
- **Google Pay bloqueado em**: Quando o Google Pay salvou o bloqueio. Ele pode voltar direto à tela de bloqueio sem verificar de novo, então uma correção posterior pode não aparecer. Limpar os dados do Google Pay faz ele verificar de novo, mas encerra a sua sessão nele. Essa verificação é separada da verificação da Carteira: o aparelho pode estar atestado e mesmo assim bloqueado.
- **Carteira de acesso rápido**: se o atalho de carteira do próprio Android, aquele da tela de bloqueio e do menu de energia, está presente. Ele é separado dos dois aplicativos acima.
- **Autorizado para pagamentos**: se o Google permite atualmente que este dispositivo adicione
  ou use cartões de pagamento, com a contagem de quantos aplicativos que pediram foram
  autorizados. É derivado dos vereditos de pagamento por aplicativo que o Google guardou em
  cache neste dispositivo, então fica **Desconhecido** até que um aplicativo peça.
- **Hardware NFC**, **Serviço da Carteira**, **Pagar por aproximação**, **Bloqueio de tela aceito**,
  **Cartão já adicionado**: as peças que tornam o pagamento por aproximação possível.

### 6.4 DroidGuard

- **Certificado pelo Play Protect**: se o Google Play reconhece o seu dispositivo como
  certificado (a certificação mostrada na Play Store).
- **Cache de atestações**: as atestações do Play Integrity e do DroidGuard que o seu
  dispositivo tem em cache, cada uma com quando expira.

### 6.5 Atestações

O histórico de quais aplicativos solicitaram o Play Integrity no seu dispositivo: ícone,
nome, quando pediram pela última vez e quantos pedidos fizeram na janela atual. Isso permite que você saiba se um
determinado aplicativo verifica integridade ou não. Use a caixa de busca para filtrar por
nome do aplicativo ou pacote.

### 6.6 Atualizações

*Apenas módulo WebUI.* O VD Google mantém o módulo em dia pela aba Atualizações. Ele
verifica se há uma nova versão assinada e a aplica no lugar, de forma incremental, buscando
apenas os arquivos que mudaram e mostrando um progresso que você pode cancelar. As atualizações automáticas vêm ligadas por padrão: o módulo procura por elas quando o aparelho inicia e quando você abre a WebUI, e aplica o que encontrar. Você pode desligar qualquer uma das duas nesta aba. Esta é a única parte do VD Google que usa a rede, e ela só
recebe as próprias atualizações assinadas (e, em um aparelho sem `curl`, uma cópia assinada dessa ferramenta de download), nunca envia nada sobre você. O aplicativo (APK)
não tem essa aba, então você o atualiza como qualquer aplicativo instalado.

## 7. Exporte seu relatório

A exportação grava um relatório **JSON** com o estado do seu dispositivo, do RCS e da Wallet, incluindo o resultado da atestação da Wallet. Os aplicativos da aba Atestações e a certificação do Play Protect não entram nele. No aplicativo, o ícone de salvar o grava em um arquivo que você escolhe e o ícone de compartilhar o envia para outro aplicativo. Na WebUI, o ícone de exportar o salva em `Download/VDGoogle/`. O relatório não
contém **nenhum número de telefone, nenhuma credencial e nenhum conteúdo pessoal**: ele é
higienizado antes de ser gravado. Ele também inclui uma seção de **diagnóstico**
(nomes de esquema, contagens, versões e flags de recurso do RCS, nunca os seus dados) que ajuda a resolver problemas
específicos do dispositivo. O aplicativo e a WebUI gravam o mesmo relatório.

## 8. Ações que alteram o estado

O VD Google é, em sua maior parte, somente leitura, mas pode executar uma **ação de
higienização**: limpar o resultado de atestação em cache do Google Wallet / Google Pay, o que permite
que uma futura reavaliação comece do zero. Os serviços do Google Play reiniciam por um instante enquanto ela roda. Toda ação que altera o estado pede que você
confirme primeiro, e é gravada em um log JSON local no dispositivo. Nada sai do seu
telefone.

## 9. Idioma e tema

O VD Google fala 22 idiomas. No aplicativo, escolha o seu na primeira execução, ou mude-o a qualquer
momento pelo ícone de engrenagem (também disponível na tela de root negado). Na WebUI, mude-o na aba Sobre, que também tem um controle deslizante de escala da interface. O ícone de
brilho alterna entre claro e escuro, e na WebUI ele também pode seguir o sistema.

## 10. Perguntas frequentes

**O RCS diz Conectado, mas várias linhas dizem Não ou 0. Por quê?** Porque o seu RCS roda
pelo próprio backend do Google, não pela sua operadora. As linhas do lado da operadora
estão corretamente negativas. Veja [6.2 RCS](#62-rcs).

**Aparelho atestado diz Desconhecido.** O resultado em cache do Wallet está ausente no
seu dispositivo. Isso é honesto: o VD Google não vai mostrar um "Não" que não consegue
sustentar.

**Onde está o meu veredito do Play Integrity?** Ele não está no seu dispositivo. Veja
[2. O que ele não é](#2-o-que-ele-não-é).

**Funciona sem root?** Não. Os dados vivem em áreas exclusivas do sistema.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
