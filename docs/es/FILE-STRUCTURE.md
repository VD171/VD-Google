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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · Español · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Estructura de archivos

Cómo está organizado el repositorio de VD Google, para que puedas orientarte en el código fuente.

```
VD-Google/
├── README.md, README.<lang>.md       # el readme, en 22 idiomas
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # notas de versión de cara al usuario
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # gobernanza (inglés canónico)
├── images/                           # logo e imágenes promocionales
├── docs/                             # esta documentación (fuente del wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # las capturas de pantalla de la app, por idioma
│   └── <lang>/                       # las mismas docs en cada idioma
├── tools/                            # gen-update-json.sh, que escribe update.json
├── .github/                          # workflows de CI, release y wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, verificaciones de procedencia
└── VDGoogle/                         # el proyecto Gradle
    ├── app/                          # la app de Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # los lectores y sus modelos de datos
    │       │   ├── ui/               # pantallas Compose y view model
    │       │   ├── root/             # el puente libsu RootService
    │       │   └── util/             # exportación, formato, registro de acciones
    │       ├── cpp/                  # ksusu.c, el auxiliar de root-exec (compilado a un .so)
    │       ├── aidl/                 # la interfaz IPC de RootService
    │       ├── res/                  # iconos, temas y las strings de 22 idiomas
    │       └── assets/bin/           # el sqlite3 incluido (ver BINARIES.md)
    ├── dex/                          # código fuente del dex auxiliar de la WebUI
    └── webui/                        # el módulo WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # el sqlite3 incluido, por ABI
        ├── etc/                      # vdgoogle_helper.dex, el auxiliar en el dispositivo (compilado desde dex/)
        ├── vdlu/                     # el subsistema de autoactualización firmada
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # la clave pública del proyecto
        │   └── verify/<abi>/         # el verificador ed25519-mini (ver BINARIES.md)
        └── webroot/                  # la WebUI HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # las strings de 22 idiomas para la WebUI
```

## Dónde vive cada cosa

- **Los lectores**: lo que lee VD Google y cómo lo lee, viven únicamente en
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (la app) y
  `VDGoogle/webui/webroot/scripts.js` (la WebUI). Los dos se reflejan exactamente.
- **Las cadenas** contienen cada etiqueta en 22 idiomas, en dos conjuntos reflejados: la app bajo
  `res/values*/strings.xml`, la WebUI bajo `webroot/lang/`. Una etiqueta que se cambia en uno se cambia en el otro.
- **La documentación** vive en `docs/`. Es la fuente de verdad para el wiki del proyecto, el wiki se
  genera a partir de ella (consulta `.github/scripts/gen_wiki.sh`).
- **La herramienta incluida** (`sqlite3`) vive en `assets/bin/` para la app y `bin/` para el módulo, y
  está documentada en [Binarios incluidos](BINARIES.md).

## Salida de compilación

Las compilaciones de release producen la APK y el ZIP de la WebUI. Los artefactos de compilación no se
confirman. Consulta el readme para saber cómo compilar.

## Estado en tiempo de ejecución

En el dispositivo, el módulo WebUI guarda su estado bajo `/data/adb/vdgoogle/`:

- `.job-*`: el espacio de trabajo efímero de una lectura en segundo plano: su salida y las copias de una base de datos apartadas para que una consulta nunca toque el
  archivo en vivo. Cada lectura borra el suyo, y cualquier remanente de una ejecución
  interrumpida lo limpia una lectura posterior. Aquí no se conserva nada.
- `actions.jsonl`: el registro local de las acciones (el borrado de la caché de
  Google Wallet / Google Pay y cada exportación), una línea JSON cada una, limitado a las últimas 200 entradas. Nunca sale del
  dispositivo.
- `vdlu/`: los ajustes y el estado de la autoactualización, además de la herramienta de descarga si hubo que obtener una. Están fuera del módulo, así que reinstalarlo no los restablece.

La app guarda esas mismas copias efímeras de scratch en su propia caché privada en su lugar, y
escribe su registro de acciones dentro de su propio directorio de archivos privado.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
