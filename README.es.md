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
  <b>Tus servicios de Google, leídos en tu dispositivo. Nada de lo que ves sale jamás de él.</b><br>
  VD Google te muestra lo que el propio Google registra en tu teléfono sobre RCS, Wallet y Play Integrity, y explica qué significa cada dato, sin enviar nada a ninguna parte.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-USER-GUIDE">Guía de usuario</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-ARCHITECTURE">Arquitectura</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-PRIVACY">Privacidad</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-BINARIES">Binarios incluidos</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/es-FILE-STRUCTURE">Estructura de archivos</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · Español · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/es/about.png" height="420"/>
  <img src="docs/screenshots/es/droidguard.png" height="420"/>
  <img src="docs/screenshots/es/rcs.png" height="420"/>
  <img src="docs/screenshots/es/wallet.png" height="420"/>
  <img src="docs/screenshots/es/attestations.png" height="420"/>
</p>

---

## App o WebUI

Cada versión viene de dos formas, y ambas leen lo mismo en tu dispositivo:

- **App**: el `.apk`, una aplicación de Android normal.
- **WebUI**: el `.zip`, un módulo que instalas en tu gestor de root (KernelSU, APatch o Magisk) y abres desde ahí.

En cualquier caso, se requiere root.

## Qué muestra

### RCS
Si RCS está disponible para tu línea, tu número RCS, el estado de RCS, la versión de la configuración, cuántos de tus contactos admiten RCS, la autorización del operador, la presencia (UCE) y las marcas de tiempo relacionadas (aprovisionamiento, sincronización, último mensaje, caducidad del token y más). También muestra si Gemini en Google Messages está listo: Magic Compose (la ayuda de escritura de Gemini), el motor de IA en el dispositivo (AICore, que ejecuta Gemini Nano) y el chat de Gemini, que se entrega por RCS.

### Google Wallet y Google Pay
Qué aplicación de pago está instalada, Google Wallet o Google Pay (Google reparte los pagos entre ambas según el país), si tu dispositivo está atestado e incluido en la lista de permitidos para pagos, si tiene hardware NFC, el estado del servicio de pago y del pago sin contacto, si tu bloqueo de pantalla se acepta y si alguna vez se ha añadido una tarjeta. También muestra el motivo que Google Pay guardó si bloqueó el dispositivo.

### DroidGuard
Si Google Play reconoce este dispositivo como certificado. Es la certificación de Play Protect que se muestra en Play Store. Atestaciones que este dispositivo tiene en caché para Play Integrity y DroidGuard. La hora mostrada es cuando cada una caduca.

### Atestaciones (Play Integrity)
Las apps que pidieron hace poco a Google Play Integrity que respondiera por tu dispositivo, cada una con su icono, su nombre, la hora completa de su última petición y cuántas peticiones hizo en la ventana actual.

Cada dato incluye una explicación breve, en lenguaje sencillo, de lo que realmente significa.

## Privacidad: sin telemetría

La app VD Google no declara **ningún permiso**, ni siquiera acceso a internet, y nada de lo que lee sale jamás de tu dispositivo: sin telemetría, sin analíticas. Puedes comprobarlo en el manifiesto y en el código fuente. El módulo WebUI puede descargar sus propias actualizaciones firmadas por la red y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga. Las peticiones de esos archivos son lo único que llega a enviar.

## Requisitos

- Android 8.0 (API 26) o posterior.
- Funciona en dispositivos arm, arm64, x86 y x86_64: teléfonos, tablets, emuladores y ChromeOS.
- **Se necesita root.** La información anterior reside en zonas protegidas de Android, accesibles solo para el sistema. VD Google la lee con acceso de superusuario y no hace nada más con ella. Sin root, la app solo muestra una pantalla que explica por qué se necesita root.

## Marcas de tiempo

Todas las horas se muestran en la zona horaria actual de tu dispositivo, y la zona horaria siempre se indica.

## Agentes de IA

VD Google escribe una única **exportación** JSON: una instantánea estructurada y legible por máquina de lo que Google registra en tu dispositivo sobre RCS y Google Wallet / Google Pay, sin ningún dato personal. Un agente que audita un dispositivo lee ese único archivo en lugar de rastrear varias apps y bases de datos de Google a mano. La App y la WebUI producen exactamente el mismo esquema, y generar la exportación nunca toca la red. Consulta [docs/es/AI-AGENTS.md](docs/es/AI-AGENTS.md).

## Compilación

Siempre release, nunca debug. La app de Android se compila desde `VDGoogle/` con `./gradlew assembleRelease`, el módulo WebUI se empaqueta con `webui/package.sh`. El binario nativo `sqlite3` se compila a partir de la amalgamación de SQLite de dominio público con el Android NDK y se registra con su SHA-256. Consulta [Contribuir](docs/es/CONTRIBUTING.md), [Binarios incluidos](https://github.com/VD171/VD-Google/wiki/es-BINARIES) y la [wiki](https://github.com/VD171/VD-Google/wiki/es-Home).

## Actualizaciones incrementales (VDLU)

VD Google incluye el motor **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (incorporado en `webui/vdlu/`): el módulo WebUI se actualiza descargando solo los archivos que cambiaron (blobs direccionados por contenido más un `manifest.json` firmado), en vez de volver a descargar todo el `.zip`. El perfil **hardened** hace obligatoria la firma ed25519 y bloquea los downgrades, y el `.zip` completo sigue siendo válido como alternativa. La app `.apk` no se ve afectada y mantiene sus lecturas en el dispositivo sin ningún permiso.

- **En vivo, sin volver a flashear**: una actualización se aplica in situ cuando abres la WebUI o desde la pestaña Actualizaciones, y `service.sh` también comprueba en segundo plano al arrancar. Si no hay ningún feed accesible, no hace nada.
- **El estado** vive en `/data/adb/vdgoogle/vdlu/`, fuera del módulo, así que sobrevive a un reflasheo.
- **WebUI**: una pestaña **Actualizaciones** con aviso de progreso y opción de cancelar, la actualización automática está activada de forma predeterminada y se puede desactivar ahí.

## Documentación

- **[Wiki](https://github.com/VD171/VD-Google/wiki/es-Home)**: toda la documentación, consultable en línea.
- **[Guía de usuario](https://github.com/VD171/VD-Google/wiki/es-USER-GUIDE)**: qué muestra cada pantalla y qué significa cada resultado.
- **[Arquitectura](https://github.com/VD171/VD-Google/wiki/es-ARCHITECTURE)** y **[Estructura de archivos](https://github.com/VD171/VD-Google/wiki/es-FILE-STRUCTURE)**: cómo funciona y dónde está cada cosa.
- **[Privacidad](https://github.com/VD171/VD-Google/wiki/es-PRIVACY)**: cada lectura pasa por root, sin telemetría, nada de lo que ves sale jamás del dispositivo.
- **[Binarios incluidos](https://github.com/VD171/VD-Google/wiki/es-BINARIES)**: procedencia y SHA-256 de cada binario incluido, para una auditoría completa.
- **[Contribuir](https://github.com/VD171/VD-Google/wiki/es-CONTRIBUTING)** y **[Seguridad](https://github.com/VD171/VD-Google/wiki/es-SECURITY)**.
- **[Changelog](CHANGELOG.md)** y **[Código de conducta](https://github.com/VD171/VD-Google/wiki/es-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Ver también

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: falsificación global de la huella del dispositivo, en todo el dispositivo con alcance por app y una WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: copia de seguridad y restauración completas de apps y datos con root, controladas por completo desde una WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: un demonio SSH con root independiente (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: un instalador de carga lateral con root sin fricciones para APKs únicos, por lotes y divididos, con un interruptor del verificador de Play Protect y falsificación del origen de instalación.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: un depurador de métodos de dispositivo que lee cada elemento con todos los métodos que pueden leerlo y los compara uno al lado del otro.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: un motor de autoactualización incremental y sin flasheo, integrado en los módulos de KernelSU, APatch y Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: el hogar y catálogo del ecosistema Android de VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: un conjunto de datos de huellas `build.prop` de Pixel (fork de [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: usa Telegram como almacén de objetos desde una pequeña CLI de Go.

## Contactos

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

## Licencia

**GNU AGPL-3.0-or-later**: consulta [LICENSE](LICENSE). Copyleft, incluida la cláusula de red: quien ejecute una versión modificada (incluso como servicio) debe ofrecer su código fuente. Elegida a propósito para mantener los forks abiertos.

## Marcas comerciales

VD Google es un proyecto independiente y no oficial. No está afiliado a Google LLC ni cuenta con su respaldo o patrocinio. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" y los nombres y logotipos relacionados son marcas comerciales de Google LLC. VD Google solo lee lo que ya está en tu dispositivo y no envía nada a ninguna parte.

## Etiquetas

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Únete al canal para las actualizaciones:** @Priv8_VD https://t.me/Priv8_VD
