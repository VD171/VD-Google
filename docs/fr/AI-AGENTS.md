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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · Français · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agents d'IA

VD Google transforme les propres relevés de Google sur l'appareil en quelque chose qu'un **agent d'IA peut lire en une seule étape**. Au lieu d'ouvrir plusieurs applis et bases de données Google et d'en deviner le sens, un agent lit un unique **export** structuré et sait exactement ce que l'appareil rapporte sur le RCS et Google Wallet / Google Pay.

Cette page développe l'idée présentée dans le README.

## L'export

L'application et la WebUI produisent le même export JSON :

- **Application**: l'action **Exporter** partage ou enregistre le rapport.
- **WebUI**: l'action **Exporter** l'écrit dans `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Les deux ont le même schéma, car l'application et la WebUI sont tenues identiques. Rien n'est envoyé nulle part : l'export est écrit sur l'appareil et y reste.

## Ce qu'il contient

L'export est un unique objet JSON avec ces clés de premier niveau :

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone` : ce qui a produit le rapport, depuis quelle surface (app ou WebUI), la version du schéma et quand, dans le fuseau horaire étiqueté de l'appareil.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted` : les verdicts principaux sous forme d'un simple true ou false, ou null quand l'appareil ne donne pas de réponse, pour qu'un agent lise la réponse sans la déduire du détail ci-dessous.
- `device` : fabricant, modèle, version d'Android et niveau de SDK.
- `rcs` : disponibilité, état, version de la configuration, contacts compatibles, autorisation de l'opérateur, présence (UCE) et les horodatages associés.
- `wallet` : quelle application de paiement est installée (Google Wallet et Google Pay), l'attestation de paiement, le résumé de la liste d'autorisation de paiement (combien d'applications ayant demandé à Google un verdict de paiement sur cet appareil ont été autorisées), le matériel NFC, l'état du paiement sans contact, l'acceptation du verrouillage d'écran et si une carte a déjà été ajoutée. La raison enregistrée par Google Pay s'il a bloqué l'appareil est aussi affichée.
- `diagnostics` : une section d'auto-vérification, conçue pour les rapports de bug.

L'export ne contient **aucune donnée personnelle** : pas de numéro de téléphone, pas d'identifiant, pas de contenu de message, pas de nom de contact. Chaque valeur est la lecture honnête : un vrai négatif reste `false` et une valeur absente est `null`. `available`, `state` et `featureEnabled` sont des indicateurs que Google met en cache et qui peuvent être en retard, fiez-vous donc à `rcsConnected`.

## Lecture seule, avec une action journalisée

VD Google lit. La seule exception est une action d'assainissement (effacer le résultat d'attestation mis en cache de Google Wallet / Google Pay pour forcer une réévaluation). Toute action qui modifie l'état demande une confirmation sur l'appareil et est écrite dans un journal d'actions local en JSON. Un agent qui pilote la WebUI voit la même confirmation et le même journal, il n'existe aucun chemin caché ou non journalisé.

## Un fichier, pas un service réseau

VD Google n'expose aucune API réseau ni socket pour vos données : l'application ne déclare aucune permission, et la WebUI n'accède au réseau que pour ses propres mises à jour signées et, sur un appareil sans `curl`, une copie signée de cet outil de téléchargement. Un agent consomme le **fichier d'export**, il n'appelle aucun service. C'est la garantie de confidentialité, maintenue même pour l'automatisation.

<!-- doc-footer -->

---

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
