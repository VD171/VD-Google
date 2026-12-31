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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · Español · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Arquitectura

Cómo está construido VD Google y por qué. Esta página explica el diseño y los principios. No enumera
los archivos, tablas o consultas exactos que usa cada lector, eso vive únicamente en el código
fuente, por diseño, para que la app y la documentación nunca deriven hacia un manual para alguien que
quiera falsificar los mismos valores.

## Objetivos de diseño

1. **Leer la verdad.** Mostrar lo que las propias apps de Google ya registraron, explicarlo y nunca
   inventar un valor. Cuando el dispositivo no contiene una respuesta, decir Desconocido.
2. **Cero telemetría.** La app no declara ningún permiso en absoluto, y nada de lo que lees se
   envía a ninguna parte. El módulo WebUI accede a la red solo para descargar sus propias
   actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga. Su Content-Security-Policy permite únicamente ese origen y bloquea los demás.
3. **Un comportamiento, dos caras.** La app y el módulo WebUI se mantienen a la par:
   las mismas señales, la misma redacción, el mismo informe exportado.
4. **Honesto antes que halagador.** Un negativo real se muestra como negativo, una caché obsoleta se
   etiqueta como almacenada en caché, un valor ausente es Desconocido. La detección nunca se suaviza
   para verse mejor.

## Las dos caras

- **La app** es Kotlin con Jetpack Compose (Material 3). Obtiene root a través del `RootService` de
  libsu, iniciado por un pequeño auxiliar nativo que pregunta directamente a KernelSU y, si no, usa el `su` de tu gestor de root, y lee dentro de ese servicio privilegiado.
- **El módulo WebUI** es una pequeña raíz web HTML/JS servida por tu gestor de root (KernelSU, APatch
  o Magisk). Realiza las mismas lecturas a través del puente de root del gestor. Una
  Content-Security-Policy estricta permite únicamente el origen del feed de actualización y
  bloquea todos los demás, de modo que la página no puede enviar tus datos fuera.

Ambas llevan las mismas cadenas en 22 idiomas, reflejadas entre la app y la WebUI, de modo que una etiqueta se lee igual en cualquiera de las dos caras.

## Leer bases de datos: el sqlite3 incluido

Parte del estado que lee VD Google vive en bases de datos SQLite que pertenecen a las apps de Google.
Android incluye su propio SQLite, pero el SQLite del framework no es fiable para abrir la copia
apartada de la base de datos de otra app: en algunas ROM de fabricante falla con *todas* las bases de
datos, devolviendo nada. Para leer de la misma manera en todos los dispositivos, VD Google incluye su
propio binario `sqlite3` (arm64, arm32, x86_64 y x86) y ejecuta las consultas a través de él como root. La app y
la WebUI usan el binario idéntico, de modo que siempre leen el mismo motor y el mismo resultado. La
procedencia y las sumas de verificación de ese binario están documentadas en [Binarios
incluidos](BINARIES.md).

Las lecturas copian la base de datos a un lado antes de abrirla, sin tocar nunca el archivo en vivo, y
nunca copian el índice de memoria compartida, que una base de datos en ejecución puede reportar como
malformado.

## La señal de RCS

Lo más difícil de leer RCS de forma honesta es que las banderas obvias mienten. La simple bandera de
"disponible", las banderas de características y el estado de aprovisionamiento pueden leerse todas en
negativo en una línea donde RCS funciona a la perfección, porque son cachés o porque la línea corre
sobre el propio backend de Google (Jibe) en lugar de la red IMS de la operadora. VD Google calcula un
único veredicto de **Conexión** a partir de la configuración de chat real y el motor de
aprovisionamiento, que se mantiene correcto a través de las versiones de Android y de Google Messages,
y presenta las banderas que mienten claramente etiquetadas como almacenadas en caché, de modo que
informen sin confundir. Consulta la [guía del usuario](USER-GUIDE.md) para saber qué significa cada
línea.

## La exportación

La exportación es una instantánea JSON saneada. Un saneador se ejecuta antes de que se escriba nada:
descarta claves y valores que parecen credenciales, oculta las secuencias largas de dígitos y nunca
emite tu número de teléfono, el contenido de mensajes, los nombres de contactos ni blobs de
capacidades en bruto. La sección de diagnósticos lleva solo nombres de esquema, recuentos,
tamaños, versiones e indicadores de función de RCS, e incluso ahí, cualquier huella por identidad incrustada en un nombre se
colapsa y elimina. La app y la WebUI producen el mismo esquema.

## Lo que VD Google nunca hace

- La app nunca declara un permiso de red. La WebUI contacta la red solo para descargar sus propias actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga, nunca para enviar tus datos.
- Nunca fabrica, falsea ni oculta un valor.
- Nunca reporta un veredicto de Play Integrity, porque ese veredicto no está en el dispositivo.
- Cambia el estado solo mediante una acción explícita, confirmada y registrada localmente.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
