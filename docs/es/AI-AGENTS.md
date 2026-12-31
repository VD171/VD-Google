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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · Español · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agentes de IA

VD Google convierte los propios registros de Google en el dispositivo en algo que un **agente de IA puede leer en un solo paso**. En lugar de abrir varias apps y bases de datos de Google y adivinar su significado, un agente lee una única **exportación** estructurada y sabe exactamente qué informa el dispositivo sobre RCS y Google Wallet / Google Pay.

Esta página amplía la idea presentada en el README.

## La exportación

Tanto la App como la WebUI producen la misma exportación JSON:

- **App**: la acción **Exportar** comparte o guarda el informe.
- **WebUI**: la acción **Exportar** lo escribe en `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Ambas tienen el mismo esquema, porque la app y la WebUI se mantienen idénticas. No se envía nada a ningún sitio: la exportación se escribe en el dispositivo y se queda ahí.

## Qué contiene

La exportación es un único objeto JSON con estas claves de nivel superior:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: qué generó el informe, desde qué superficie (app o WebUI), la versión del esquema y cuándo, en la zona horaria etiquetada del dispositivo.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: los veredictos principales como un simple true o false, o null cuando el dispositivo no da respuesta, para que un agente lea la respuesta sin deducirla del detalle de abajo.
- `device`: fabricante, modelo, versión de Android y nivel de SDK.
- `rcs`: disponibilidad, estado, versión de la configuración, contactos compatibles, autorización del operador, presencia (UCE) y las marcas de tiempo relacionadas.
- `wallet`: qué aplicación de pago está instalada (Google Wallet y Google Pay), la atestación de pago, el resumen de la lista de permitidos para pagos (cuántas apps que pidieron a Google un veredicto de pago en este dispositivo fueron permitidas), hardware NFC, el estado del pago sin contacto, aceptación del bloqueo de pantalla y si alguna vez se añadió una tarjeta. También muestra el motivo que Google Pay guardó si bloqueó el dispositivo.
- `diagnostics`: una sección de autocomprobación, pensada para los informes de errores.

La exportación no contiene **ningún dato personal**: ni número de teléfono, ni credencial, ni contenido de mensajes, ni nombre de contacto. Cada valor es la lectura honesta: un negativo real sigue siendo `false` y un valor ausente es `null`. `available`, `state` y `featureEnabled` son indicadores que Google guarda en caché y pueden ir con retraso, así que confía en `rcsConnected`.

## Solo lectura, con una acción registrada

VD Google lee. La única excepción es una acción de saneamiento (borrar el resultado de atestación en caché de Google Wallet / Google Pay para forzar una reevaluación). Toda acción que cambia el estado pide una confirmación en el dispositivo y se escribe en un registro de acciones local en JSON. Un agente que maneja la WebUI ve la misma confirmación y el mismo registro, no hay ninguna vía oculta ni sin registrar.

## Un archivo, no un servicio de red

VD Google no expone ninguna API de red ni socket para tus datos: la app no declara ningún permiso, y la WebUI accede a la red solo para sus propias actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga. Un agente consume el **archivo de exportación**, no llama a ningún servicio. Esa es la garantía de privacidad, mantenida incluso en la automatización.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
