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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · Español · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Contribuir

Gracias por tu interés en VD Google. Las contribuciones son bienvenidas: traducciones, informes de
errores, documentación y código.

## Reglas básicas

- **VD Google lee la verdad y nunca falsifica nada.** Las contribuciones deben mantenerlo así. Un
  negativo real sigue siendo negativo, una caché obsoleta se etiqueta como almacenada en caché, un
  valor ausente es Desconocido. No suavices una lectura para que se vea mejor.
- **La privacidad es absoluta.** La app no declara permisos y lee solo en el dispositivo. La WebUI
  accede a la red para una sola cosa, para obtener sus propias actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga. Mantenlo así: nunca agregues un permiso a la app, nunca agregues telemetría y nunca
  envíes nada sobre el usuario fuera del dispositivo.
- **La app y la WebUI son idénticas.** Cualquier cambio en lo que se muestra, o en el informe
  exportado, debe aterrizar en ambas, con la misma redacción. Nunca deben derivar.
- **Las etiquetas viven en ambas, en 22 idiomas.** Cada cadena visible para el usuario está
  definida para la app (`res/values*/strings.xml`) y la WebUI (`webroot/lang/`). Si agregas o cambias
  una etiqueta, actualiza todos los idiomas.

## Traducciones

Las traducciones son la contribución más fácil y valiosa. El readme se traduce por idioma
(`README.<lang>.md`), las cadenas de la app y la WebUI por idioma, y esta documentación bajo
`docs/<lang>/`. Mantén la terminología coherente dentro de un idioma, ajústate al tono existente y
nunca traduzcas automáticamente un término técnico del que no estés seguro.

## Reportar un error

Abre una incidencia con el modelo de tu dispositivo, la versión de Android y, si se trata de una
lectura, una **exportación** (no contiene datos personales). La sección de diagnósticos de la
exportación está hecha exactamente para esto.

## Código

- Compila en release, nunca en debug. Prueba en un dispositivo real con root.
- Mantén los comentarios fuera del código, los nombres explican la intención. El único encabezado es
  el banner de licencia al principio de cada archivo fuente.
- Ajústate al estilo existente y mantén los cambios enfocados.

## Licencia

Al contribuir, aceptas que tu contribución se licencia bajo la **GNU AGPL-3.0-or-later** del
proyecto.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
