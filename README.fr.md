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
  <b>Vos services Google, lus sur votre appareil. Rien de ce que vous voyez ne le quitte jamais.</b><br>
  VD Google vous montre ce que Google lui-même enregistre sur votre téléphone à propos du RCS, de Wallet et de Play Integrity, et explique ce que signifie chaque élément, sans rien envoyer nulle part.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-USER-GUIDE">Guide d'utilisation</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-ARCHITECTURE">Architecture</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-PRIVACY">Confidentialité</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-BINARIES">Binaires inclus</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/fr-FILE-STRUCTURE">Structure des fichiers</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · Français · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/fr/about.png" height="420"/>
  <img src="docs/screenshots/fr/droidguard.png" height="420"/>
  <img src="docs/screenshots/fr/rcs.png" height="420"/>
  <img src="docs/screenshots/fr/wallet.png" height="420"/>
  <img src="docs/screenshots/fr/attestations.png" height="420"/>
</p>

---

## App ou WebUI

Chaque version existe sous deux formes, et les deux lisent les mêmes informations sur votre appareil :

- **App**: le `.apk`, une application Android classique.
- **WebUI**: le `.zip`, un module que vous flashez dans votre gestionnaire root (KernelSU, APatch ou Magisk) et que vous ouvrez depuis celui-ci.

Dans les deux cas, le root est requis.

## Ce qu'il affiche

### RCS
Si le RCS est disponible pour votre ligne, votre numéro RCS, l'état du RCS, la version de la configuration, combien de vos contacts prennent en charge le RCS, l'autorisation de l'opérateur, la présence (UCE) et les horodatages associés (provisionnement, synchronisation, dernier message, expiration du jeton, etc.). Indique aussi si Gemini dans Google Messages est prêt : Magic Compose (l'aide à la rédaction de Gemini), le modèle sur l'appareil (AICore, qui exécute Gemini Nano) et le chat Gemini, qui passe par le RCS.

### Google Wallet et Google Pay
Quelle application de paiement est installée, Google Wallet ou Google Pay (Google répartit les paiements entre les deux selon le pays), si votre appareil est attesté et autorisé pour les paiements, s'il dispose du matériel NFC, l'état du service de paiement et du paiement sans contact, si votre verrouillage d'écran est accepté, et si une carte a déjà été ajoutée. La raison enregistrée par Google Pay s'il a bloqué l'appareil est aussi affichée.

### DroidGuard
Si Google Play reconnaît cet appareil comme certifié. C'est la certification Play Protect affichée dans le Play Store. Attestations que cet appareil a mises en cache pour Play Integrity et DroidGuard. L'heure indiquée est celle de leur expiration.

### Attestations (Play Integrity)
Les applications qui ont récemment demandé à Google Play Integrity de se porter garant de votre appareil, chacune avec son icône, son nom, l'heure complète de sa dernière demande et le nombre de demandes effectuées dans la fenêtre actuelle.

Chaque élément est accompagné d'une brève explication, en langage clair, de ce qu'il signifie réellement.

## Confidentialité : aucune télémétrie

L'application VD Google ne déclare **aucune autorisation**, pas même l'accès à Internet, et rien de ce qu'elle lit ne quitte jamais votre appareil : aucune télémétrie, aucune analyse. Vous pouvez le vérifier dans le manifeste et dans le code source. Le module WebUI peut récupérer ses propres mises à jour signées via le réseau et, sur un appareil sans `curl`, une copie signée de cet outil de téléchargement. Les requêtes pour ces fichiers sont la seule chose qu'il envoie.

## Prérequis

- Android 8.0 (API 26) ou plus récent.
- Fonctionne sur les appareils arm, arm64, x86 et x86_64 : téléphones, tablettes, émulateurs et ChromeOS.
- **Le root est requis.** Les informations ci-dessus se trouvent dans des zones protégées d'Android, accessibles uniquement au système. VD Google les lit avec un accès superutilisateur et n'en fait rien d'autre. Sans root, l'application affiche seulement un écran expliquant pourquoi le root est nécessaire.

## Horodatages

Toutes les heures sont affichées dans le fuseau horaire actuel de votre appareil, et le fuseau est toujours indiqué.

## Agents d'IA

VD Google écrit un unique **export** JSON : un instantané structuré et lisible par machine de ce que Google enregistre sur votre appareil au sujet du RCS et de Google Wallet / Google Pay, sans aucune donnée personnelle. Un agent qui audite un appareil lit ce seul fichier au lieu de fouiller plusieurs applis et bases de données Google à la main. L'application et la WebUI produisent exactement le même schéma, et la génération de l'export ne touche jamais au réseau. Voir [docs/fr/AI-AGENTS.md](docs/fr/AI-AGENTS.md).

## Compilation

Toujours en release, jamais en debug. L'application Android se compile depuis `VDGoogle/` avec `./gradlew assembleRelease`, le module WebUI est empaqueté avec `webui/package.sh`. Le binaire natif `sqlite3` est compilé à partir de l'amalgamation SQLite du domaine public avec le NDK Android et enregistré avec son SHA-256. Voir [Contribuer](docs/fr/CONTRIBUTING.md), [Binaires inclus](https://github.com/VD171/VD-Google/wiki/fr-BINARIES) et le [wiki](https://github.com/VD171/VD-Google/wiki/fr-Home).

## Mises à jour incrémentielles (VDLU)

VD Google embarque le moteur **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (intégré dans `webui/vdlu/`) : le module WebUI se met à jour en ne récupérant que les fichiers modifiés (blobs adressés par contenu et un `manifest.json` signé), au lieu de retélécharger tout le `.zip`. Le profil **hardened** rend la signature ed25519 obligatoire et bloque les rétrogradations, et le `.zip` complet reste valable comme repli. L'app `.apk` n'est pas touchée et conserve ses lectures sur l'appareil, sans aucune permission.

- **En direct, sans reflasher**: une mise à jour s'applique sur place quand vous ouvrez la WebUI ou depuis l'onglet Mises à jour, et `service.sh` vérifie aussi en arrière-plan au démarrage. Si aucun flux n'est joignable, il ne fait rien.
- **L'état** vit dans `/data/adb/vdgoogle/vdlu/`, hors du module, et survit donc à un reflash.
- **WebUI**: un onglet **Mises à jour** avec notification de progression et annulation, la mise à jour automatique est activée par défaut et peut y être désactivée.

## Documentation

- **[Wiki](https://github.com/VD171/VD-Google/wiki/fr-Home)**: toute la documentation, consultable en ligne.
- **[Guide d'utilisation](https://github.com/VD171/VD-Google/wiki/fr-USER-GUIDE)**: ce que chaque écran affiche et ce que signifie chaque résultat.
- **[Architecture](https://github.com/VD171/VD-Google/wiki/fr-ARCHITECTURE)** et **[Structure des fichiers](https://github.com/VD171/VD-Google/wiki/fr-FILE-STRUCTURE)**: comment ça fonctionne et où se trouve chaque chose.
- **[Confidentialité](https://github.com/VD171/VD-Google/wiki/fr-PRIVACY)**: chaque lecture passe par le root, aucune télémétrie, rien de ce que vous voyez ne quitte jamais l'appareil.
- **[Binaires inclus](https://github.com/VD171/VD-Google/wiki/fr-BINARIES)**: provenance et SHA-256 de chaque binaire inclus, pour un audit complet.
- **[Contribuer](https://github.com/VD171/VD-Google/wiki/fr-CONTRIBUTING)** et **[Sécurité](https://github.com/VD171/VD-Google/wiki/fr-SECURITY)**.
- **[Changelog](CHANGELOG.md)** et **[Code de conduite](https://github.com/VD171/VD-Google/wiki/fr-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Voir aussi

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: usurpation globale de l'empreinte de l'appareil, pour tout l'appareil avec une portée par application et une WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: sauvegarde et restauration complètes des applications et des données en root, entièrement pilotées depuis une WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: un démon SSH autonome en root (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: un installateur root par sideload sans friction pour les APK uniques, par lots et scindés, avec un commutateur pour le vérificateur Play Protect et l'usurpation de la source d'installation.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: un débogueur de méthodes pour l'appareil qui lit chaque élément via toutes les méthodes capables de le lire et les compare côte à côte.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: un moteur d'auto-mise à jour incrémentale et sans flash, intégré aux modules KernelSU, APatch et Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: le foyer et le catalogue de l'écosystème Android de VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: un jeu de données d'empreintes `build.prop` de Pixel (fork de [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: utilisez Telegram comme stockage d'objets depuis un petit CLI Go.

## Contacts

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

## Licence

**GNU AGPL-3.0-or-later**: voir [LICENSE](LICENSE). Copyleft, y compris la clause réseau : quiconque exécute une version modifiée (même comme service) doit en proposer le code source. Choisie délibérément pour garder les forks ouverts.

## Marques

VD Google est un projet indépendant et non officiel. Il n'est ni affilié à Google LLC, ni approuvé ou sponsorisé par elle. « Google », « Google Wallet », « Google Pay », « Google Play », « Play Integrity », « Android » ainsi que les noms et logos associés sont des marques de Google LLC. VD Google lit uniquement ce qui se trouve déjà sur votre appareil et n'envoie rien nulle part.

## Étiquettes

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Rejoignez le canal pour les mises à jour :** @Priv8_VD https://t.me/Priv8_VD
