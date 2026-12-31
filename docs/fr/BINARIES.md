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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · Français · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Binaires embarqués : provenance et audit

VD Google promet que rien d'opaque n'est livré en son sein. Il s'exécute en root et lit votre état le plus privé, vous devez donc pouvoir voir exactement ce qu'il transporte. Cette page énumère chaque outil natif que l'application et le module embarquent, d'où provient chacun, et comment le vérifier.

## Principe

VD Google embarque deux outils natifs, tous deux compilés depuis les sources. L'application et le module WebUI portent tous deux une commande `sqlite3`, requise parce que le SQLite du framework Android échoue à ouvrir les bases de données d'autres applications sur certaines ROM de fabricants, ce qui ferait que VD Google ne lirait rien sur ces appareils (voyez [Architecture](ARCHITECTURE.md) pour en connaître la raison). Le module WebUI porte en outre `ed25519-mini`, un minuscule vérificateur de signature que le sous-système de mise à jour automatique exécute pour contrôler que chaque mise à jour qu'il récupère est signée par la clé du projet avant d'être appliquée.

- **Compilé depuis les sources, jamais depuis un appareil.** Les deux outils sont compilés depuis leurs sources officielles du domaine public avec le NDK Android, jamais copiés depuis un téléphone ni livrés sous forme de paquet précompilé. `sqlite3` n'est lié qu'à la bibliothèque C propre à Android, il ne porte donc aucune bibliothèque embarquée qui lui soit propre.
- **Les mêmes octets partout.** Le `sqlite3` identique est livré dans l'application (sous `assets/bin/`) et dans le module WebUI (sous `bin/`), de sorte que les deux lisent avec un seul moteur et concordent.
- **La somme de contrôle est l'identité.** Quel que soit le chemin où se trouve une copie, ce n'est le véritable outil que si son SHA-256 correspond à la valeur enregistrée.
- **Une piste d'audit consignée.** Chaque répertoire d'ABI porte un `PROVENANCE.json` qui consigne la source (version, URL, SHA-256), les options de compilation, la chaîne d'outils et le SHA-256 du binaire livré. Rien n'est embarqué sans une entrée que vous pouvez vérifier.

## Origine

`.github/scripts/build_bin.sh` compile `sqlite3` en trois étapes :

1. Il télécharge l'**amalgamation SQLite** officielle depuis `sqlite.org`, un unique `sqlite3.c` du domaine public, épinglé et vérifié contre un SHA-256 enregistré.
2. Il le compile pour chaque ABI avec le NDK Android (`clang`, API 26) pour en faire le shell en ligne de commande `sqlite3`, en laissant de côté les fonctions de shell interactif (`readline`, `ncurses`), parce que VD Google ne l'exécute jamais que de façon non interactive.
3. Il strippe chaque binaire et écrit son `PROVENANCE.json`.

Parce qu'il est compilé contre la bibliothèque C propre à Android (`bionic`) et rien d'autre, le binaire est autonome : il n'y a aucune fermeture de bibliothèques partagées à livrer ni aucun `LD_LIBRARY_PATH` à définir. Les seules fonctions compilées sont le moteur de requêtes standard, plus FTS5, R*Tree, les fonctions mathématiques et la table `dbstat`. Le chargement d'extensions externes est désactivé.

## Les fichiers

Shell en ligne de commande **SQLite** amont, compilé à partir de l'**amalgamation SQLite 3.55.0**. Un binaire autonome par ABI, sans bibliothèques embarquées. Chaque binaire, avec son SHA-256 et sa taille :

`arm64-v8a` :

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a` :

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86` :

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64` :

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

Les mêmes sommes de contrôle sont enregistrées dans chaque `bin/<abi>/PROVENANCE.json`, qui est livré à côté du binaire.

## Le vérificateur de mise à jour

Le module WebUI livre également `ed25519-mini`, un petit binaire par ABI, sous `webui/vdlu/verify/<abi>/`. C'est le vérificateur que le sous-système de mise à jour automatique exécute pour contrôler la signature Ed25519 de chaque mise à jour avant de l'appliquer. Rien n'est installé que la clé du projet n'ait signé. Comme `sqlite3`, il est compilé depuis les sources (TweetNaCl 20140427, domaine public) avec le NDK Android, et chaque répertoire d'ABI porte son propre `PROVENANCE.json` (URL source, version, options de compilation, chaîne d'outils, SHA-256). Son code source et son script de compilation se trouvent dans le dépôt [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Chaque vérificateur livré, avec son SHA-256 et sa taille :

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Vérifiez-le vous-même

Depuis une copie locale du code source, confirmez chaque fichier livré :

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Chaque empreinte doit correspondre à la liste ci-dessus, et les copies de `sqlite3` de l'application et de la WebUI doivent correspondre entre elles. Pour auditer un outil de bout en bout, récupérez de nouveau la source épinglée listée dans son `PROVENANCE.json`, vérifiez son SHA-256, recompilez-le avec les options et la chaîne d'outils enregistrées, et comparez le résultat au binaire livré. La compilation de `sqlite3` est reproductible : le même code source, les mêmes options et la même révision du NDK donnent les mêmes octets, quel que soit le répertoire de compilation.

## Intégrité au flashage

Le module WebUI se vérifie lui-même pendant qu'il s'installe. Chaque fichier livré est distribué à côté d'un compagnon `.sha256`, et `customize.sh` vérifie chacun d'eux avant de toucher au système. Si un fichier a été corrompu ou si le `.zip` a été tronqué en chemin, le flashage est interrompu avec un message clair au lieu d'installer une charge utile endommagée. Si le `sha256sum` de l'appareil ne comprend pas `-c`, cette vérification est ignorée avec un avertissement, et le `sqlite3` fourni est tout de même contrôlé avec son SHA-256 enregistré.

## À quoi il sert

`sqlite3` est exécuté en root, sur une copie d'une base de données prise à part, uniquement pour **lire**. Il n'est jamais utilisé pour écrire dans une quelconque base de données de Google. Son seul rôle est de permettre à VD Google de lire les mêmes valeurs sur tous les appareils. Le seul autre binaire embarqué est le vérificateur `ed25519-mini` décrit ci-dessus. Le module WebUI contient aussi `etc/vdgoogle_helper.dex`, un petit assistant compilé depuis `VDGoogle/dex/` dans ce dépôt lors de la construction de la version, utilisé uniquement pour afficher les noms et les icônes des applications dans la liste Attestations. L'application contient aussi deux petites bibliothèques ajoutées à la compilation de l'APK : `libksusu.so`, compilée depuis `ksusu.c` dans ce dépôt, et `libandroidx.graphics.path.so`, qui fait partie d'AndroidX de Google.

Sur un appareil sans `curl`, le module WebUI en télécharge un depuis la même origine que les mises à jour, la première fois qu'il en recherche. Son manifeste signé et son SHA-256 sont vérifiés avant toute utilisation, et il est conservé dans `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
