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
  <b>Ваші сервіси Google, прочитані на вашому пристрої. Ніщо з того, що ви бачите, ніколи його не залишає.</b><br>
  VD Google показує те, що сам Google записує на вашому телефоні про RCS, Гаманець та Play Integrity, і пояснює кожен пункт, нічого нікуди не надсилаючи.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-Home">Вікі</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-USER-GUIDE">Посібник користувача</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-ARCHITECTURE">Архітектура</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-PRIVACY">Приватність</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-BINARIES">Вбудовані бінарні файли</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/uk-FILE-STRUCTURE">Структура файлів</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · Українська · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/uk/about.png" height="420"/>
  <img src="docs/screenshots/uk/droidguard.png" height="420"/>
  <img src="docs/screenshots/uk/rcs.png" height="420"/>
  <img src="docs/screenshots/uk/wallet.png" height="420"/>
  <img src="docs/screenshots/uk/attestations.png" height="420"/>
</p>

---

## Додаток або WebUI

Кожен випуск доступний у двох варіантах, і обидва зчитують одне й те саме на вашому пристрої:

- **Додаток**: файл `.apk`, звичайний додаток Android.
- **WebUI**: файл `.zip`, модуль, який ви прошиваєте у своєму менеджері root-прав (KernelSU, APatch або Magisk) і відкриваєте звідти.

У будь-якому разі потрібні root-права.

## Що він показує

### RCS
Чи доступний RCS для вашого номера, ваш номер RCS, стан RCS, версія конфігурації, скільки ваших контактів підтримують RCS, дозвіл оператора, присутність (UCE), а також пов'язані позначки часу (підготовка, синхронізація, останнє повідомлення, завершення строку дії токена тощо). Також показує, чи готовий Gemini у Google Messages: Magic Compose (допомога Gemini в написанні), рушій ШІ на пристрої (AICore, на якому працює Gemini Nano) та чат Gemini, що доставляється через RCS.

### Google Wallet і Google Pay
Який платіжний додаток встановлено, Google Wallet чи Google Pay (Google розподіляє платежі між ними залежно від країни), чи пройшов ваш пристрій атестацію та чи внесено його до списку дозволених для платежів, чи є апаратний модуль NFC, стан платіжної служби та безконтактної оплати, чи прийнято блокування екрана і чи додавалася коли-небудь картка. Також показано причину, яку Google Pay зберіг, якщо він заблокував пристрій.

### DroidGuard
Чи визнає Google Play цей пристрій сертифікованим. Ідеться про сертифікацію Play Protect, відображену в Google Play. Атестації, кешовані на цьому пристрої для Play Integrity і DroidGuard. Для кожної атестації показано час завершення строку її дії.

### Атестації (Play Integrity)
Додатки, які нещодавно зверталися до Google Play Integrity, щоб підтвердити ваш пристрій, кожен зі своєю іконкою, назвою, повним часом останнього запиту та кількістю запитів у поточному вікні.

Кожен пункт супроводжується коротким поясненням простою мовою про те, що він насправді означає.

## Приватність: без телеметрії

Додаток VD Google не оголошує **жодного дозволу**, навіть доступу до інтернету, і ніщо з прочитаного ніколи не залишає ваш пристрій: жодної телеметрії, жодної аналітики. Ви можете переконатися в цьому в маніфесті та у вихідному коді. Модуль WebUI може завантажувати через мережу власні підписані оновлення, а на пристрої без `curl` ще й підписану копію цієї програми завантаження. Запити на ці файли: єдине, що він будь-коли надсилає.

## Вимоги

- Android 8.0 (API 26) або новіший.
- Працює на пристроях arm, arm64, x86 та x86_64: телефонах, планшетах, емуляторах і ChromeOS.
- **Потрібні root-права.** Наведена вище інформація зберігається в захищених системних розділах Android. VD Google зчитує її з правами суперкористувача і більше нічого з нею не робить. Без root-прав додаток лише показує екран із поясненням, навіщо потрібні root-права.

## Позначки часу

Усі значення часу показано в поточному часовому поясі вашого пристрою, і часовий пояс завжди позначено.

## Агенти ШІ

VD Google записує єдиний **експорт** JSON: структурований, машиночитний знімок того, що Google фіксує на вашому пристрої про RCS і Google Wallet / Google Pay, без жодних персональних даних. Агент, що перевіряє пристрій, читає один цей файл замість того, щоб вручну перебирати кілька додатків і баз даних Google. Додаток і WebUI створюють абсолютно однакову схему, і під час створення експорту мережа ніколи не використовується. Див. [docs/uk/AI-AGENTS.md](docs/uk/AI-AGENTS.md).

## Збирання

Завжди release, ніколи debug. Android-додаток збирається з `VDGoogle/` командою `./gradlew assembleRelease`, модуль WebUI пакується за допомогою `webui/package.sh`. Нативний бінарник `sqlite3` компілюється з амальгамації SQLite (суспільне надбання) за допомогою Android NDK і фіксується своїм SHA-256. Див. [Внесок](docs/uk/CONTRIBUTING.md), [Вбудовані бінарні файли](https://github.com/VD171/VD-Google/wiki/uk-BINARIES) і [вікі](https://github.com/VD171/VD-Google/wiki/uk-Home).

## Інкрементні оновлення (VDLU)

VD Google містить рушій **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (вендорено в `webui/vdlu/`): модуль WebUI оновлюється, завантажуючи лише змінені файли (контентно-адресовані блоби та підписаний `manifest.json`), замість повторного завантаження всього `.zip`. Профіль **hardened** робить підпис ed25519 обовʼязковим і блокує пониження, а повний `.zip` лишається чинним як запасний варіант. Додаток `.apk` це не зачіпає, і він зберігає читання на пристрої без жодних дозволів.

- **Наживо, без перепрошивання**: оновлення застосовується на місці, коли ви відкриваєте WebUI, або з вкладки «Оновлення», а `service.sh` ще й перевіряє оновлення у фоні під час завантаження. Якщо жоден фід недоступний, він нічого не робить.
- **Стан** живе в `/data/adb/vdgoogle/vdlu/`, поза модулем, тож переживає перепрошивку.
- **WebUI**: вкладка **Оновлення** з індикатором поступу та скасуванням, автооновлення ввімкнене за замовчуванням, і його можна там вимкнути.

## Документація

- **[Вікі](https://github.com/VD171/VD-Google/wiki/uk-Home)**: уся документація, доступна для перегляду онлайн.
- **[Посібник користувача](https://github.com/VD171/VD-Google/wiki/uk-USER-GUIDE)**: що зчитує кожен екран і що означає кожен результат.
- **[Архітектура](https://github.com/VD171/VD-Google/wiki/uk-ARCHITECTURE)** та **[Структура файлів](https://github.com/VD171/VD-Google/wiki/uk-FILE-STRUCTURE)**: як це працює і де все міститься.
- **[Приватність](https://github.com/VD171/VD-Google/wiki/uk-PRIVACY)**: кожне зчитування йде через root, жодної телеметрії, ніщо з того, що ви бачите, не залишає пристрій.
- **[Вбудовані бінарні файли](https://github.com/VD171/VD-Google/wiki/uk-BINARIES)**: походження та SHA-256 кожного вбудованого бінарного файлу, для повного аудиту.
- **[Участь у розробці](https://github.com/VD171/VD-Google/wiki/uk-CONTRIBUTING)** та **[Безпека](https://github.com/VD171/VD-Google/wiki/uk-SECURITY)**.
- **[Журнал змін](CHANGELOG.md)** та **[Кодекс поведінки](https://github.com/VD171/VD-Google/wiki/uk-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Дивіться також

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: глобальна підміна відбитка пристрою, для всього пристрою з охопленням за застосунками і з WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: повне резервне копіювання та відновлення застосунків і даних з root-правами, повністю кероване з WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: автономний демон SSH з root-правами (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: безпроблемний інсталятор з root-правами для окремих, пакетних і розділених APK в обхід магазину, з перемикачем перевірки Play Protect і підміною джерела встановлення.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: налагоджувач методів пристрою, який зчитує кожен елемент усіма методами, здатними його зчитати, і порівнює їх поряд.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: інкрементний рушій самооновлення без прошивки, вбудований у модулі KernelSU, APatch і Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: дім і каталог Android-екосистеми VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: набір даних відбитків `build.prop` пристроїв Pixel (форк [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: використовуйте Telegram як сховище об'єктів із крихітного Go CLI.

## Контакти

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

## Ліцензія

**GNU AGPL-3.0-or-later**: див. [LICENSE](LICENSE). Копілефт, зокрема мережева умова: кожен, хто запускає змінену версію (навіть як сервіс), зобов'язаний надати її вихідний код. Обрано свідомо, щоб форки залишалися відкритими.

## Торгові марки

VD Google є незалежним, неофіційним проєктом. Він не пов'язаний із Google LLC, не схвалений і не спонсорований нею. «Google», «Google Wallet», «Google Pay», «Google Play», «Play Integrity», «Android» та пов'язані назви й логотипи є торговими марками Google LLC. VD Google лише зчитує те, що вже є на вашому пристрої, і нічого нікуди не надсилає.

## Теги

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Приєднуйтесь до каналу для оновлень:** @Priv8_VD https://t.me/Priv8_VD
