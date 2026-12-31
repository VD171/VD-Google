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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · Español · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privacidad

La privacidad no es una función de VD Google: es el objetivo entero. Esta página expone exactamente
qué hace y qué no hace la app con tus datos, en términos claros que puedes verificar.

## La promesa

- **No se otorga ningún permiso de internet.** El manifiesto de la app no declara ningún permiso en
  absoluto: ni internet, ni almacenamiento, ni contactos, nada. No hay nada que permitir.
- **Nada de lo que lees se almacena, envía ni transmite** fuera de tu dispositivo. El módulo WebUI puede descargar sus propias actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga, pero no envía nada sobre ti.
- Cada lectura ocurre **localmente, a través de root**, y permanece en el dispositivo.

## Por qué necesita root en lugar de permisos

El estado de RCS, Wallet y atestación que explica VD Google vive en áreas protegidas y exclusivas del
sistema de Android que las apps normales no pueden ver. VD Google las lee con root en vez de pedirte
permisos amplios. Root es la vía de entrada estrecha y auditable, un montón de permisos en tiempo de
ejecución sería la vía amplia y con fugas. La app elige la estrecha.

## La exportación está saneada

Cuando exportas un informe, VD Google lo sanea antes de escribir:

- **Nunca se incluye:** tu número de teléfono, ninguna credencial, cookie o token, el contenido de
  mensajes, los nombres de contactos ni blobs de capacidades en bruto.
- **Omitido u ocultado:** las claves y los valores que parecen secretos se omiten, y las secuencias largas de dígitos se reemplazan por
  un marcador de posición.
- **Los diagnósticos** solo llevan estructura (nombres de esquema, recuentos, tamaños, versiones, indicadores de función de RCS).
  Cualquier huella por identidad que aparezca dentro de un nombre se colapsa y elimina.

El informe es tuyo. La app lo escribe donde tú elijas, la WebUI lo escribe en tu carpeta de Descargas, se comparte solo si tú lo compartes, y no contiene
nada que te identifique.

## Las acciones son explícitas y quedan registradas

VD Google puede borrar el resultado de atestación en caché de Google Wallet / Google Pay para que una futura
reverificación empiece de cero, lo que reinicia brevemente los servicios de Google Play. Cualquier acción que cambie el estado:

1. te pide confirmación primero, y
2. se escribe en un registro JSON local en el dispositivo.

Ninguna de esas acciones llega jamás a la red, y nada de lo que hace sale de tu teléfono.

## Verifícalo tú mismo

No tienes que aceptar nada de esto por confianza:

- El código fuente es público: <https://github.com/VD171/VD-Google>.
- El manifiesto está en el código fuente, confirma que no declara permisos.
- La Content-Security-Policy de la WebUI está en el código fuente, confirma que permite
  únicamente el origen del feed de actualización y bloquea todos los demás.
- Los binarios incluidos están documentados con sumas de verificación en [Binarios
  incluidos](BINARIES.md).

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
