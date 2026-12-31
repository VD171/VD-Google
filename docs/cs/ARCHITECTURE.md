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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · Čeština · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Architektura

Jak je VD Google postaven a proč. Tato stránka vysvětluje návrh a jeho principy.
Neuvádí přesné soubory, tabulky ani dotazy, které používá každá čtečka: to zůstává
záměrně pouze ve zdrojovém kódu, aby se aplikace ani dokumentace nikdy nezvrhly v návod
pro někoho, kdo chce stejné hodnoty zfalšovat.

## Cíle návrhu

1. **Číst pravdu.** Ukázat to, co si samy aplikace Google už zaznamenaly, vysvětlit to a
   nikdy žádnou hodnotu nevymýšlet. Když zařízení odpověď nemá, řekni Neznámé.
2. **Nulová telemetrie.** Aplikace nedeklaruje vůbec žádná oprávnění a nic z toho, co čtete, se nikdy nikam neodesílá. Modul WebUI přistupuje k síti jen pro stažení vlastních podepsaných aktualizací a na zařízení bez `curl` také podepsané kopie tohoto nástroje. Jeho Content-Security-Policy povoluje jen tento původ a blokuje všechny ostatní.
3. **Jedno chování, dvě tváře.** Aplikace a modul WebUI jsou udržovány ve vzájemném
   souladu: stejné signály, stejné znění, stejný exportovaný report.
4. **Raději upřímné než lichotivé.** Skutečné záporné zjištění je zobrazeno jako záporné,
   zastaralá mezipaměť je označena jako uložená v mezipaměti, chybějící hodnota je
   Neznámé. Detekce se nikdy nezměkčuje, aby vypadala hezčeji.

## Dvě tváře

- **Aplikace** je napsaná v Kotlinu s Jetpack Compose (Material 3). Root získává přes
  `RootService` z libsu, kterou spouští malý nativní pomocník, jenž se ptá přímo KernelSU a jinak použije `su` vašeho správce root, a čte uvnitř této privilegované
  služby.
- **Modul WebUI** je malý webový root v HTML/JS, obsluhovaný vaším správcem root
  (KernelSU, APatch nebo Magisk). Provádí stejná čtení přes rootovací most správce. Přísná
  Content-Security-Policy povoluje jen původ aktualizačního kanálu a blokuje všechny ostatní, takže stránka nemůže odeslat vaše data ven.

Obě obsahují stejné řetězce ve 22 jazycích, zrcadlené mezi aplikací a WebUI, takže popisek zní v obou tvářích stejně.

## Čtení databází: přibalený sqlite3

Část stavu, který VD Google čte, se nachází v databázích SQLite patřících aplikacím
Google. Android dodává vlastní SQLite, ale frameworkové SQLite není spolehlivé pro
otevírání databáze jiné aplikace zkopírované stranou: na některých výrobcovských ROM
selhává u *každé* databáze a nevrací nic. Aby VD Google četl na každém zařízení stejně,
přibaluje si vlastní binárku `sqlite3` (arm64, arm32, x86_64 a x86) a spouští přes ni dotazy jako root.
Aplikace a WebUI používají identickou binárku, takže čtou vždy stejným enginem a dostanou
stejný výsledek. Původ a kontrolní součty této binárky jsou zdokumentovány v
[Přibalené binárky](BINARIES.md).

Čtení kopíruje databázi stranou, než ji otevře, nikdy se nedotýká živého souboru a nikdy
nekopíruje index sdílené paměti, který může běžící databáze hlásit jako poškozený.

## Signál RCS

Nejtěžší na upřímném čtení RCS je, že zjevné příznaky lžou. Jednoduchý příznak
"dostupné", příznaky funkcí i stav provisioningu mohou všechny vyjít záporně na lince, kde
RCS funguje dokonale, protože jde o mezipaměti nebo protože linka běží přes vlastní backend
Google (Jibe) místo přes síť IMS operátora. VD Google počítá jediný verdikt **Připojení**
ze skutečné konfigurace chatu a z provisioningového enginu, který zůstává správný napříč
verzemi Androidu i Google Messages, a lživé příznaky zobrazuje jasně označené jako uložené
v mezipaměti, aby informovaly, ale nematly. Co která linka znamená, najdete v
[uživatelské příručce](USER-GUIDE.md).

## Export

Export je očištěný snímek JSON. Před čímkoli zapsaným se spustí čistič: zahodí klíče a
hodnoty, které vypadají jako přihlašovací údaje, zredukuje dlouhé posloupnosti číslic a
nikdy nevydá vaše telefonní číslo, obsah zpráv, jména kontaktů ani surové bloby
schopností. Diagnostická sekce nese jen názvy schémat, počty, velikosti, verze a příznaky funkcí RCS,
a i tam se jakýkoli otisk vázaný na konkrétní identitu, vložený do nějakého názvu,
sbalí pryč. Aplikace i WebUI produkují stejné schéma.

## Co VD Google nikdy nedělá

- Aplikace nikdy nedeklaruje síťové oprávnění. WebUI kontaktuje síť jen pro stažení vlastních podepsaných aktualizací a na zařízení bez `curl` také podepsané kopie tohoto nástroje, nikdy pro odeslání vašich dat.
- Nikdy nevymýšlí, nefalšuje ani neskrývá žádnou hodnotu.
- Nikdy nehlásí verdikt Play Integrity, protože ten verdikt na zařízení není.
- Stav mění pouze výslovnou, potvrzenou a lokálně zalogovanou akcí.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
