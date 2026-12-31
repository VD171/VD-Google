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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · Español · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# Binarios incluidos: procedencia y auditoría

VD Google promete que nada opaco viaja dentro de él. Se ejecuta como root y lee tu estado más
privado, así que debes poder ver exactamente qué lleva consigo. Esta página enumera cada
herramienta nativa que incluyen la app y el módulo, de dónde proviene cada una y cómo verificarla.

## Principio

VD Google incluye dos herramientas nativas, ambas compiladas desde el código fuente. La app y el
módulo WebUI llevan ambos un comando `sqlite3`, requerido porque el propio SQLite del framework de
Android falla al abrir las bases de datos de otras apps en algunas ROM de fabricante, lo que haría
que VD Google no leyera nada en esos dispositivos (consulta [Arquitectura](ARCHITECTURE.md) para
saber por qué). El módulo WebUI lleva además `ed25519-mini`, un diminuto verificador de firmas que el
subsistema de autoactualización ejecuta para comprobar que cada actualización que obtiene está
firmada con la clave del proyecto antes de aplicarla.

- **Compilado desde el código fuente, nunca de un dispositivo.** Ambas herramientas se construyen a
  partir de su código fuente oficial de dominio público con el Android NDK, nunca copiadas de un
  teléfono ni distribuidas como un paquete precompilado. `sqlite3` se enlaza únicamente contra la
  propia biblioteca C de Android, de modo que no lleva bibliotecas propias incluidas.
- **Los mismos bytes en todas partes.** El `sqlite3` idéntico viaja en la app (bajo `assets/bin/`) y
  en el módulo WebUI (bajo `bin/`), de modo que ambos leen a través de un solo motor y coinciden.
- **La suma de verificación es la identidad.** En cualquier ruta en la que se encuentre una copia, es
  la herramienta real solo si su SHA-256 coincide con el valor registrado.
- **Un rastro de auditoría registrado.** Cada directorio de ABI lleva un `PROVENANCE.json` que
  registra el origen (versión, URL, SHA-256), los flags de compilación, la cadena de herramientas y
  el SHA-256 del binario distribuido. Nada se incluye sin una entrada que puedas comprobar.

## Origen

`.github/scripts/build_bin.sh` construye `sqlite3` en tres pasos:

1. Descarga la **amalgamación de SQLite** oficial desde `sqlite.org`, un único `sqlite3.c` de dominio
   público, fijado y verificado contra un SHA-256 registrado.
2. Lo compila para cada ABI con el Android NDK (`clang`, API 26) para obtener la shell de línea de comandos
   `sqlite3`, dejando fuera las funciones de shell interactiva (`readline`, `ncurses`), porque VD Google solo
   lo ejecuta de forma no interactiva.
3. Elimina los símbolos de cada binario y escribe su `PROVENANCE.json`.

Como se construye contra la propia biblioteca C de Android (`bionic`) y nada más, el binario es
autónomo: no hay ningún cierre de bibliotecas compartidas que distribuir ni ningún `LD_LIBRARY_PATH`
que establecer. Las únicas funciones compiladas son el motor de consultas estándar, más FTS5, R*Tree,
las funciones matemáticas y la tabla `dbstat`. La carga de extensiones externas está deshabilitada.

## Los archivos

Shell de línea de comandos **SQLite** upstream, construida a partir de la **amalgamación de SQLite
3.55.0**. Un binario autónomo por ABI, sin bibliotecas incluidas. Cada binario, con su SHA-256 y su
tamaño:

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

Las mismas sumas de verificación están registradas en cada `bin/<abi>/PROVENANCE.json`, que se
distribuye junto al binario.

## El verificador de actualizaciones

El módulo WebUI también distribuye `ed25519-mini`, un pequeño binario por ABI, bajo
`webui/vdlu/verify/<abi>/`. Es el verificador que el subsistema de autoactualización ejecuta para
comprobar la firma Ed25519 de cada actualización antes de aplicarla. No se instala nada que la clave
del proyecto no haya firmado. Al igual que `sqlite3`, se compila desde el código fuente (TweetNaCl
20140427, dominio público) con el Android NDK, y cada directorio de
ABI lleva su propio `PROVENANCE.json` (URL de origen, versión, flags de compilación, cadena de
herramientas, SHA-256). Su código fuente y su script de compilación están en el repositorio [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Cada verificador distribuido, con su SHA-256 y su tamaño:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Verifícalo tú mismo

Desde una copia de trabajo del código fuente, confirma cada archivo distribuido:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Cada hash debe coincidir con la lista de arriba, y las copias de `sqlite3` de la app y la WebUI deben
coincidir entre sí. Para auditar una herramienta de principio a fin, vuelve a obtener la fuente
fijada indicada en su `PROVENANCE.json`, verifica su SHA-256, recompílala con los flags y la cadena
de herramientas registrados, y compara el resultado con el binario que se distribuye. La compilación de `sqlite3` es reproducible: el mismo código fuente, los mismos flags y la misma revisión del NDK dan los mismos bytes, sea cual sea el directorio en el que se compile.

## Integridad durante la instalación

El módulo WebUI se verifica a sí mismo mientras se instala. Cada archivo incluido se
distribuye junto a un acompañante `.sha256`, y `customize.sh` verifica cada uno antes de
tocar el sistema. Si un archivo se corrompió o el `.zip` se truncó en el camino, la
instalación se aborta con un mensaje claro en lugar de instalar una carga útil dañada. Si el `sha256sum` del dispositivo no entiende `-c`, esta comprobación se omite con un aviso, y el `sqlite3` incluido se sigue comprobando con su SHA-256 registrado.

## Para qué se usa

`sqlite3` se ejecuta como root, contra una copia de una base de datos apartada, puramente para
**leer**. Nunca se usa para escribir en ninguna de las bases de datos de Google. Su única función es
permitir que VD Google lea los mismos valores en todos los dispositivos. El único otro binario
incluido es el verificador `ed25519-mini` descrito arriba. El módulo WebUI lleva además `etc/vdgoogle_helper.dex`, un pequeño auxiliar compilado desde `VDGoogle/dex/` en este repositorio cuando se construye la versión, que solo se usa para mostrar los nombres y los iconos de las apps en la lista de Atestaciones. La app lleva además dos bibliotecas pequeñas que se añaden al compilar el APK: `libksusu.so`, compilada desde `ksusu.c` en este repositorio, y `libandroidx.graphics.path.so`, parte de AndroidX de Google.

En un dispositivo sin `curl`, el módulo WebUI descarga uno desde el mismo origen de las actualizaciones la primera vez que las busca. Su manifiesto firmado y su SHA-256 se verifican antes de usarlo, y se guarda en `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
