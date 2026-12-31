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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · Deutsch · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Tiếng Việt](../vi/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)

---

# Mitwirken

Danke für dein Interesse an VD Google. Beiträge sind willkommen: Übersetzungen, Fehlermeldungen,
Dokumentation und Code.

## Grundregeln

- **VD Google liest die Wahrheit und fälscht niemals etwas.** Beiträge müssen das so bewahren. Ein
  echtes Negativ bleibt negativ, ein veralteter Cache wird als zwischengespeichert gekennzeichnet,
  ein fehlender Wert ist Unbekannt. Schwäche einen angezeigten Wert nicht ab, damit er schöner aussieht.
- **Privatsphäre ist absolut.** Die App deklariert keine Berechtigungen und liest nur auf dem Gerät.
  Die WebUI greift für genau eine Sache auf das Netzwerk zu, um ihre eigenen signierten
  Aktualisierungen und auf einem Gerät ohne `curl` auch eine signierte Kopie dieses Download-Werkzeugs abzurufen. Bewahre das so: Füge der App
  niemals eine Berechtigung hinzu, füge niemals Telemetrie hinzu und sende niemals irgendetwas über
  den Benutzer vom Gerät fort.
- **Die App und die WebUI sind identisch.** Jede Änderung an dem, was angezeigt wird, oder am
  exportierten Bericht muss in beiden landen, mit demselben Wortlaut. Sie dürfen niemals
  auseinanderdriften.
- **Beschriftungen leben in beiden, in 22 Sprachen.** Jede für den Benutzer sichtbare Zeichenkette ist
  für die App (`res/values*/strings.xml`) und die WebUI (`webroot/lang/`) definiert. Wenn du eine
  Beschriftung hinzufügst oder änderst, aktualisiere alle Sprachen.

## Übersetzungen

Übersetzungen sind der einfachste und wertvollste Beitrag. Die Readme wird je Sprache übersetzt
(`README.<lang>.md`), die App- und WebUI-Zeichenketten je Sprache und diese Dokumentation unter
`docs/<lang>/`. Halte die Terminologie innerhalb einer Sprache konsistent, triff den bestehenden Ton
und übersetze niemals maschinell einen technischen Begriff, bei dem du dir unsicher bist.

## Einen Fehler melden

Eröffne ein Issue mit deinem Gerätemodell, deiner Android-Version und, wenn es um einen angezeigten Wert geht,
einem **Export** (er enthält keine persönlichen Daten). Der Diagnoseabschnitt des Exports ist genau
dafür gebaut.

## Code

- Baue Release, niemals Debug. Teste auf einem echten, gerooteten Gerät.
- Halte Kommentare aus dem Code heraus, Namen erklären die Absicht. Der einzige Header ist das
  Lizenz-Banner am Anfang jeder Quelldatei.
- Triff den bestehenden Stil und halte Änderungen fokussiert.

## Lizenz

Durch deinen Beitrag stimmst du zu, dass dein Beitrag unter der **GNU AGPL-3.0-or-later** des
Projekts lizenziert ist.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
