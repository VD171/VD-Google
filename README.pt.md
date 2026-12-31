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

# VD Google

<p align="center">
  <img src="images/logo-wordmark.png" alt="VD Google" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/VD-Google?label=release&color=0969da" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/VD-Google/releases"><img src="https://img.shields.io/github/downloads/VD171/VD-Google/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/VD-Google/stargazers"><img src="https://img.shields.io/github/stars/VD171/VD-Google?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>Seus serviços Google, lidos no seu aparelho. Nada do que você vê sai dele.</b><br>
  O VD Google mostra o que o próprio Google registra no seu celular sobre RCS, Wallet e Play Integrity, e explica cada item, sem mandar nada para lugar nenhum.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-USER-GUIDE">Guia do usuário</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-ARCHITECTURE">Arquitetura</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-PRIVACY">Privacidade</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-BINARIES">Binários embarcados</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/pt-FILE-STRUCTURE">Estrutura de arquivos</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · Português · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/pt/about.png" height="420"/>
  <img src="docs/screenshots/pt/droidguard.png" height="420"/>
  <img src="docs/screenshots/pt/rcs.png" height="420"/>
  <img src="docs/screenshots/pt/wallet.png" height="420"/>
  <img src="docs/screenshots/pt/attestations.png" height="420"/>
</p>

---

## App ou WebUI

Cada versão vem de duas formas, e as duas leem as mesmas coisas no seu aparelho:

- **App**: o `.apk`, um aplicativo Android comum.
- **WebUI**: o `.zip`, um módulo que você instala no seu gerenciador de root (KernelSU, APatch ou Magisk) e abre por lá.

De qualquer forma, é necessário root.

## O que ele mostra

### RCS
Se o RCS está disponível para a sua linha, o seu número RCS, o estado do RCS, a versão da configuração, quantos dos seus contatos têm RCS, a autorização da operadora, a presença (UCE) e os horários relacionados (provisionamento, sincronização, última mensagem, expiração do token e mais). Também mostra se o Gemini no Google Messages está pronto: o Magic Compose (a ajuda de escrita do Gemini), o modelo no aparelho (AICore, que roda o Gemini Nano) e o chat com o Gemini, que é entregue via RCS.

### Google Wallet e Google Pay
Qual aplicativo de pagamento está instalado, Google Wallet ou Google Pay (o Google divide os pagamentos entre os dois conforme o país), se o seu aparelho está atestado e autorizado para pagamentos, se tem hardware NFC, o estado do serviço de pagamento e do pagamento por aproximação, se o seu bloqueio de tela é aceito e se algum cartão já foi adicionado. Também mostra o motivo que o Google Pay salvou, se ele bloqueou o aparelho.

### DroidGuard
Se o Google Play reconhece este aparelho como certificado. É a certificação do Play Protect exibida na Play Store. Atestações que este aparelho tem em cache para o Play Integrity e o DroidGuard. O horário mostrado é quando cada uma expira.

### Atestações (Play Integrity)
Os apps que pediram recentemente ao Google Play Integrity para atestar o seu aparelho, cada um com o seu ícone, o seu nome, o horário completo do último pedido e quantos pedidos fez na janela atual.

Cada item traz uma explicação curta, em linguagem simples, do que ele realmente significa.

## Privacidade: zero telemetria

O app VD Google não declara **nenhuma permissão**, nem mesmo acesso à internet, e nada do que ele lê sai do seu aparelho: sem telemetria, sem analytics. Você pode conferir isso no manifesto e no código-fonte. O módulo WebUI pode buscar as próprias atualizações assinadas pela rede e, em um aparelho sem `curl`, uma cópia assinada dessa ferramenta de download. Os pedidos desses arquivos são a única coisa que ele chega a enviar.

## Requisitos

- Android 8.0 (API 26) ou mais recente.
- Roda em aparelhos arm, arm64, x86 e x86_64: celulares, tablets, emuladores e ChromeOS.
- **É necessário root.** As informações acima ficam em áreas protegidas do Android, acessíveis apenas ao sistema. O VD Google as lê com acesso de superusuário e não faz mais nada com elas. Sem root, o app apenas mostra uma tela explicando por que o root é necessário.

## Horários

Todos os horários são exibidos no fuso atual do seu aparelho, e o fuso é sempre identificado.

## Agentes de IA

O VD Google grava uma única **exportação** JSON: um retrato estruturado e legível por máquina do que o Google registra no seu aparelho sobre RCS e Google Wallet / Google Pay, sem nenhum dado pessoal. Um agente que audita um aparelho lê esse único arquivo em vez de vasculhar vários apps e bancos de dados do Google na mão. O App e a WebUI produzem exatamente o mesmo esquema, e gerar a exportação nunca toca a rede. Veja [docs/pt/AI-AGENTS.md](docs/pt/AI-AGENTS.md).

## Compilação

Sempre release, nunca debug. O app Android é compilado a partir de `VDGoogle/` com `./gradlew assembleRelease`, o módulo WebUI é empacotado com `webui/package.sh`. O binário nativo `sqlite3` é compilado a partir da amalgamation do SQLite, de domínio público, com o NDK do Android e registrado com o seu SHA-256. Veja [Contribuindo](docs/pt/CONTRIBUTING.md), [Binários embarcados](https://github.com/VD171/VD-Google/wiki/pt-BINARIES) e a [wiki](https://github.com/VD171/VD-Google/wiki/pt-Home).

## Atualizações incrementais (VDLU)

O VD Google embarca o motor **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (vendorizado em `webui/vdlu/`): o módulo WebUI se atualiza buscando só os arquivos que mudaram (blobs endereçados por conteúdo e um `manifest.json` assinado), em vez de baixar de novo o `.zip` inteiro. O perfil **hardened** torna a assinatura ed25519 obrigatória e bloqueia downgrades, e o `.zip` completo continua válido como alternativa. O app `.apk` não é afetado e mantém as leituras no aparelho, sem permissão nenhuma.

- **Ao vivo, sem novo flash**: uma atualização é aplicada na hora quando você abre a WebUI ou pela aba Atualizações, e o `service.sh` também verifica em segundo plano no boot. Sem nenhum feed acessível, ele não faz nada.
- **O estado** vive em `/data/adb/vdgoogle/vdlu/`, fora do módulo, então sobrevive a um reflash.
- **WebUI**: uma aba **Atualizações** com aviso de progresso e opção de cancelar, a atualização automática vem ligada por padrão e pode ser desligada ali.

## Documentação

- **[Wiki](https://github.com/VD171/VD-Google/wiki/pt-Home)**: toda a documentação, para navegar online.
- **[Guia do usuário](https://github.com/VD171/VD-Google/wiki/pt-USER-GUIDE)**: o que cada tela lê e o que cada resultado significa.
- **[Arquitetura](https://github.com/VD171/VD-Google/wiki/pt-ARCHITECTURE)** e **[Estrutura de arquivos](https://github.com/VD171/VD-Google/wiki/pt-FILE-STRUCTURE)**: como funciona e onde cada coisa fica.
- **[Privacidade](https://github.com/VD171/VD-Google/wiki/pt-PRIVACY)**: toda leitura passa pelo root, sem telemetria, nada do que você vê sai do aparelho.
- **[Binários embarcados](https://github.com/VD171/VD-Google/wiki/pt-BINARIES)**: procedência e SHA-256 de cada binário embarcado, para auditoria completa.
- **[Contribuindo](https://github.com/VD171/VD-Google/wiki/pt-CONTRIBUTING)** e **[Segurança](https://github.com/VD171/VD-Google/wiki/pt-SECURITY)**.
- **[Changelog](CHANGELOG.md)** e **[Código de conduta](https://github.com/VD171/VD-Google/wiki/pt-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Veja também

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: spoofing global do fingerprint do aparelho, no aparelho inteiro com escopo por app e uma WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: backup e restauração completos de apps e dados como root, tudo por uma WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: um daemon SSH independente com root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: um instalador root de sideload sem fricção para APKs únicos, em lote e split, com interruptor do verificador do Play Protect e spoofing da fonte de instalação.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: um depurador de métodos do aparelho que lê cada item por todos os métodos que conseguem lê-lo e os compara lado a lado.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: um motor de autoatualização sem flash e incremental, embarcado em módulos KernelSU, APatch e Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: o lar e catálogo do ecossistema Android do VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: um conjunto de dados de fingerprints de `build.prop` de Pixel (fork de [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: use o Telegram como object store a partir de um CLI Go pequeno.

## Contatos

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/VD-Google.4803837/
- **GitHub:** @VD171 https://github.com/VD171

## Licença

**GNU AGPL-3.0-or-later**: veja [LICENSE](LICENSE). Copyleft, incluindo a cláusula de rede: quem rodar uma versão modificada (mesmo como serviço) tem que oferecer a fonte. Escolhida de propósito pra manter os forks abertos.

## Marcas registradas

O VD Google é um projeto independente e não oficial. Não é afiliado, endossado nem patrocinado pela Google LLC. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" e os nomes e logotipos relacionados são marcas registradas da Google LLC. O VD Google apenas lê o que já está no seu aparelho e não envia nada para lugar nenhum.

## Etiquetas

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Entre no canal para receber atualizações:** @Priv8_VD https://t.me/Priv8_VD
