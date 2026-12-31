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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · Español · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Guía del usuario de VD Google

Un recorrido amigable y completo por VD Google: qué muestra, qué significa cada línea y cómo leer tu
dispositivo con honestidad. VD Google lee el estado de RCS, Google Wallet / Google Pay y las atestaciones de Play
Integrity que solicitan las apps, y explica cada elemento en palabras sencillas. Lee solo en tu dispositivo, y nunca cambia nada a menos que se lo pidas.

## Tabla de contenidos

- [1. Qué es VD Google](#1-qué-es-vd-google)
- [2. Qué no es](#2-qué-no-es)
- [3. Requisitos](#3-requisitos)
- [4. App o WebUI](#4-app-o-webui)
- [5. Instalación y primer uso](#5-instalación-y-primer-uso)
- [6. Las pestañas](#6-las-pestañas)
  - [6.1 Acerca de](#61-acerca-de)
  - [6.2 RCS](#62-rcs)
  - [6.3 Wallet](#63-wallet)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Atestaciones](#65-atestaciones)
  - [6.6 Actualizaciones](#66-actualizaciones)
- [7. Exporta tu informe](#7-exporta-tu-informe)
- [8. Acciones que cambian el estado](#8-acciones-que-cambian-el-estado)
- [9. Idioma y tema](#9-idioma-y-tema)
- [10. Preguntas frecuentes](#10-preguntas-frecuentes)

## 1. Qué es VD Google

VD Google es un lector. Observa lo que las propias apps de Google ya almacenan en tu dispositivo
sobre tres cosas, y explica cada una para que de verdad la entiendas:

- **RCS**: si el chat moderno realmente funciona en tu línea, con quién puedes chatear y si Gemini en
  Google Messages está listo.
- **Google Wallet / Google Pay**: qué aplicación de pago tienes y si tu dispositivo está configurado, atestado e incluido en la lista de permitidos para pagos sin contacto.
- **Atestaciones de Play Integrity**: qué apps han pedido a Android que demuestre que tu dispositivo
  es auténtico, y si Google actualmente lo certifica.

Todo se lee localmente, a través de root, y se muestra con una explicación. No se inventa ningún
valor: cuando el dispositivo no contiene una respuesta, VD Google dice "Desconocido" en lugar de
adivinar.

## 2. Qué no es

**VD Google no es un verificador de integridad.** No ejecuta ni reporta ningún veredicto basic /
device / strong. Ese resultado vive únicamente dentro del token cifrado que una app envía a su propio
servidor, y nunca se almacena en el dispositivo, así que ningún lector honesto puede mostrarlo. Las
herramientas que afirman mostrar tu "veredicto de Play Integrity" localmente te muestran una
conjetura en caché o una solicitud que ellas mismas hicieron, no la respuesta real.

VD Google tampoco falsea, oculta ni inventa nada. Lee la verdad. Si un valor te parece incorrecto, el
objetivo de esta guía es explicar por qué la verdad se ve así.

## 3. Requisitos

- **Android 8.0 (API 26) o más reciente.**
- **Root.** Los datos que lee VD Google viven en áreas protegidas y exclusivas del sistema de
  Android, alcanzables solo con root. Cualquier solución de root moderna funciona: KernelSU, KernelSU
  Next, APatch o Magisk.
- **Cero telemetría.** La app no declara ningún permiso en absoluto. La WebUI accede a la red
  solo para descargar sus propias actualizaciones firmadas y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga, nunca para enviar tus datos.

## 4. App o WebUI

VD Google se distribuye de dos maneras, y muestran exactamente la misma información:

- **La app (APK).** Una app de Android normal que instalas y abres. Pide root la primera vez, como
  cualquier app de root.
- **El módulo WebUI (ZIP).** Flashéalo en tu gestor de root (KernelSU, APatch o Magisk) y ábrelo
  desde ahí. Nada se instala como app, corre dentro de la WebUI de tu gestor de root.

Elige el que prefieras. Las pantallas, la redacción y el informe exportado son idénticos entre los
dos. El módulo WebUI añade una pantalla que la app no necesita: una pestaña **Actualizaciones** que
mantiene el propio módulo al día (la app se actualiza como cualquier app instalada). Consulta
[6.6 Actualizaciones](#66-actualizaciones).

## 5. Instalación y primer uso

**App:** instala la APK y ábrela. La primera vez, concede root cuando tu gestor de root lo pida. Si
deniegas o descartas root, VD Google muestra una pantalla que explica por qué se requiere root y
ofrece volver a intentarlo.

**WebUI:** flashea el ZIP como módulo en tu gestor de root, luego abre la WebUI del módulo desde el
gestor. Cada pestaña lee sus datos cuando la abres.

En la app, puedes elegir tu idioma en la primera apertura y cambiarlo más tarde desde el icono del
engranaje en la parte superior. La WebUI sigue el idioma de tu sistema, y puedes cambiarlo en su pestaña Acerca de.

## 6. Las pestañas

Hay cinco pestañas de lectura, en la parte inferior en la app y en la parte superior en la WebUI: Acerca de, DroidGuard, RCS, Wallet y
Atestaciones. Acerca de se abre primero. El módulo WebUI añade una sexta pestaña, Actualizaciones,
para su propia autoactualización.

### 6.1 Acerca de

Qué es la app, la promesa de privacidad, la versión y los enlaces. Lee la sección de privacidad una
vez: es el objetivo entero de la app.

### 6.2 RCS

Esta es la pestaña más rica. Las marcas de tiempo siempre se muestran en la zona horaria de tu
dispositivo, con la zona etiquetada.

- **Conexión**: la única línea que dice la verdad. Se calcula a partir de la configuración de chat
  real y el motor de aprovisionamiento, de modo que dice Conectado cuando RCS realmente funciona en
  tu línea, incluso en versiones de Android más nuevas donde las banderas antiguas mienten. **En caso
  de duda, confía en esta línea.**
- **Operador**: el operador móvil de tu línea (nombre y MCC/MNC), tomado de tu SIM de datos en
  teléfonos con doble SIM.
- **Indicador de disponibilidad (en caché)**: un indicador en caché que la app de mensajería mantiene para tu propio número. Puede quedar desactualizado después de que RCS ya funcione, así que un "No"
  aquí no significa que RCS esté apagado. Confía en la línea de Conexión de arriba.
- **Tu número RCS**: el número registrado para RCS, enmascarado por defecto. Toca el ojo (**Mostrar** en la WebUI) para verlo.
- **Estado de aprovisionamiento (en caché)** y **Versión de la configuración**: valores internos que
  mantiene la app de mensajería. Pueden mostrar 0 incluso mientras RCS funciona. Consulta la nota sobre
  operadora frente al backend de Google más abajo.
- **Contactos compatibles con RCS**: cuántos de tus contactos se sabe actualmente que admiten chat
  por RCS.
- **Indicador de función (en caché)**: si la app de mensajería tiene activada la función RCS. El indicador está en caché, así que puede ir con retraso.
- **Autorización del operador**, **Presencia (UCE)**, **Servicio IMS presente**: estas describen la
  ruta de RCS de la *operadora* (la red IMS del operador). Un "No" aquí es normal cuando tu RCS
  corre a través del propio backend de Google en lugar de tu operadora. Consulta más abajo.
- **Gemini**: si Gemini en Google Messages está listo: **Magic Compose** (la ayuda de escritura de
  Gemini), **AICore** (el motor en el dispositivo que ejecuta Gemini Nano) y **Chat de Gemini**, que
  se entrega sobre RCS y por tanto necesita RCS conectado.
- **Marcas de tiempo**: aprovisionamiento, sincronización, último mensaje, caducidad de token y más.

**RCS de operadora frente al backend de Google.** Hay dos maneras en que RCS llega a tu teléfono. Una
es el RCS de tu *operadora* sobre su red IMS, la otra es el *propio backend de Google* (Jibe), que
funciona por encima, independiente de la operadora. Si tu RCS corre a través del backend de Google,
como ocurre para la mayoría de la gente, entonces las líneas del lado de la operadora (autorización del operador, presencia/UCE, servicio IMS, versión de configuración) son genuinamente "No" o "0", y
eso es correcto, no una caché obsoleta. Tu RCS puede haber funcionado así durante años. La línea de
Conexión es la que te dice que está funcionando.

### 6.3 Wallet

- **Dispositivo atestado**: si Google juzgó este dispositivo lo bastante auténtico y seguro como para
  guardar tarjetas de pago. Es el último resultado que Google guardó en este dispositivo, así que
  puede ir con retraso respecto a la app de Wallet hasta que Google vuelva a verificar. Si el
  resultado guardado falta, VD Google muestra **Desconocido** en lugar de un "No" engañoso.
- **Última comprobación**: cuándo se completó por última vez esa comprobación de seguridad.
- **Google Wallet instalada**, **Google Pay instalada**: qué aplicación de pago tienes.
  Google reparte los pagos entre Google Wallet y Google Pay según el país, así que puedes
  tener una, la otra, o ambas.
- **Google Pay bloqueada**: el motivo que Google Pay guardó al bloquear este dispositivo.
  `ROOTED_DEVICE` significa que considera que el dispositivo tiene root. Un "-" significa
  que no hay ningún bloqueo guardado, no que el dispositivo haya sido aprobado.
- **Google Pay bloqueada el**: Cuándo guardó Google Pay el bloqueo. Puede volver directamente a la pantalla de bloqueo sin comprobarlo de nuevo, así que una corrección posterior puede no notarse. Borrar los datos de Google Pay hace que lo compruebe de nuevo, pero cierra tu sesión en la app. Esta comprobación es independiente de la de la Cartera: el dispositivo puede estar atestado y aun así bloqueado.
- **Cartera de acceso rápido**: si está presente el acceso directo a la cartera del propio Android, el de la pantalla de bloqueo y el menú de encendido. Es independiente de las dos apps anteriores.
- **En la lista de permitidos para pagos**: si Google permite actualmente que este
  dispositivo agregue o use tarjetas de pago, con un recuento de cuántas apps que lo pidieron
  fueron permitidas. Se deriva de los veredictos de pago por app que Google guardó en caché en
  este dispositivo, así que es **Desconocido** hasta que una app lo pide.
- **Hardware NFC**, **Servicio de Wallet**, **Pago sin contacto**, **Bloqueo de pantalla aceptado**,
  **Tarjeta añadida alguna vez**: las piezas que hacen posible el pago sin contacto.

### 6.4 DroidGuard

- **Certificado por Play Protect**: si Google Play reconoce tu dispositivo como certificado (la
  certificación que se muestra en la Play Store).
- **Caché de atestaciones**: las atestaciones de Play Integrity y DroidGuard que tu dispositivo tiene en
  caché, cada una con cuándo caduca.

### 6.5 Atestaciones

El historial de qué apps solicitaron Play Integrity en tu dispositivo: icono, nombre, cuándo
preguntaron por última vez y cuántas peticiones hicieron en la ventana actual. Esto te permite saber si una app determinada verifica la
integridad o no. Usa el cuadro de búsqueda para filtrar por nombre de app o paquete.

### 6.6 Actualizaciones

*Solo módulo WebUI.* VD Google mantiene el módulo al día desde su pestaña Actualizaciones. Busca una
nueva versión firmada y la aplica en el sitio, de forma incremental, descargando solo los archivos
que cambiaron y mostrando un progreso que puedes cancelar. Las actualizaciones automáticas están activadas de forma predeterminada: el módulo las busca al arrancar el dispositivo y al abrir la WebUI, y aplica lo que encuentra. Puedes desactivar cualquiera de las dos en esta pestaña. Esta
es la única parte de VD Google que usa la red, y solo recibe sus propias actualizaciones firmadas (y, en un dispositivo sin `curl`, una copia firmada de esa herramienta de descarga), nunca envía nada sobre ti. La app (APK) no tiene una pestaña así, por lo que la actualizas como cualquier app
instalada.

## 7. Exporta tu informe

La exportación escribe un informe **JSON** con el estado de tu dispositivo, RCS y Wallet, incluido el resultado de la atestación de Wallet. Las apps de la pestaña Atestaciones y la certificación de Play Protect no figuran en él. En la app, el icono de guardar lo escribe en un archivo que tú eliges y el icono de compartir lo envía a otra app. En la WebUI, el icono de exportar lo guarda en `Download/VDGoogle/`. El informe no contiene **ningún número de
teléfono, ninguna credencial ni ningún contenido personal**: se sanea antes de escribirse. También
incluye una sección de **diagnósticos** (nombres de esquema, recuentos, versiones e indicadores de función de RCS, nunca
tus datos) que ayuda a solucionar problemas específicos del dispositivo. La app y la WebUI escriben el
mismo informe.

## 8. Acciones que cambian el estado

VD Google es mayormente de solo lectura, pero puede realizar una **acción de saneamiento**: borrar el
resultado de atestación en caché de Google Wallet / Google Pay, lo que permite que una futura reverificación
empiece de cero. Los servicios de Google Play se reinician brevemente mientras se ejecuta. Cada acción que cambia el estado te pide confirmación primero y se escribe en un
registro JSON local en el dispositivo. Nada sale de tu teléfono.

## 9. Idioma y tema

VD Google habla 22 idiomas. En la app, elige el tuyo en el primer uso, o cámbialo en cualquier momento desde el
icono del engranaje (también disponible en la pantalla de root denegado). En la WebUI, cámbialo en la pestaña Acerca de, que también tiene un control deslizante de escala de la interfaz. El icono de brillo cambia
entre claro y oscuro, y en la WebUI también puede seguir al sistema.

## 10. Preguntas frecuentes

**RCS dice Conectado pero varias líneas dicen No o 0. ¿Por qué?** Porque tu RCS corre a través del
propio backend de Google, no de tu operadora. Las líneas del lado de la operadora son correctamente
negativas. Consulta [6.2 RCS](#62-rcs).

**Dispositivo atestado dice Desconocido.** El resultado de Wallet en caché falta en tu dispositivo.
Eso es honesto: VD Google no mostrará un "No" que no pueda respaldar.

**¿Dónde está mi veredicto de Play Integrity?** No está en tu dispositivo. Consulta [2. Qué no
es](#2-qué-no-es).

**¿Funciona sin root?** No. Los datos viven en áreas exclusivas del sistema.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
