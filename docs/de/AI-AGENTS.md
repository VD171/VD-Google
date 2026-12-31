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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · Deutsch · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# KI-Agenten

VD Google macht Googles eigene Aufzeichnungen auf dem Gerät zu etwas, das ein **KI-Agent in einem einzigen Schritt lesen kann**. Statt mehrere Google-Apps und Datenbanken zu öffnen und ihre Bedeutung zu erraten, liest ein Agent einen einzigen strukturierten **Export** und weiß genau, was das Gerät über RCS und Google Wallet / Google Pay meldet.

Diese Seite vertieft die im README vorgestellte Idee.

## Der Export

Sowohl die App als auch die WebUI erzeugen denselben JSON-Export:

- **App**: die Aktion **Exportieren** teilt oder speichert den Bericht.
- **WebUI**: die Aktion **Exportieren** schreibt ihn nach `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`.

Beide haben dasselbe Schema, weil App und WebUI identisch gehalten werden. Es wird nichts irgendwohin gesendet: der Export wird auf dem Gerät geschrieben und bleibt dort.

## Was darin steht

Der Export ist ein einziges JSON-Objekt mit diesen Schlüsseln auf oberster Ebene:

- `app`, `surface`, `schemaVersion`, `version`, `exportedAt`, `timezone`: was den Bericht erzeugt hat, von welcher Oberfläche (App oder WebUI), die Schemaversion und wann, in der gekennzeichneten Zeitzone des Geräts.
- `rcsConnected`, `walletAttested`, `paymentAllowlisted`: die Hauptergebnisse als einfaches true oder false, oder null, wenn das Gerät keine Antwort gibt, sodass ein Agent die Antwort liest, ohne sie aus den Details darunter abzuleiten.
- `device`: Hersteller, Modell, Android-Version und SDK-Level.
- `rcs`: Verfügbarkeit, Status, Konfigurationsversion, fähige Kontakte, Netzbetreiber-Freischaltung, Präsenz (UCE) und die zugehörigen Zeitstempel.
- `wallet`: welche Zahlungs-App installiert ist (Google Wallet und Google Pay), die Zahlungsattestierung, die Zusammenfassung der Zahlungs-Zulassungsliste (wie viele Apps, die Google um ein Zahlungsurteil auf diesem Gerät baten, zugelassen wurden), NFC-Hardware, der Tap-to-Pay-Status, Akzeptanz der Bildschirmsperre und ob je eine Karte hinzugefügt wurde. Außerdem wird der Grund angezeigt, den Google Pay gespeichert hat, falls es das Gerät blockiert hat.
- `diagnostics`: ein Selbsttestabschnitt, für Fehlerberichte gedacht.

Der Export enthält **keine personenbezogenen Daten**: keine Telefonnummer, keine Zugangsdaten, keinen Nachrichteninhalt, keinen Kontaktnamen. Jeder Wert ist die ehrliche Messung: Ein echtes Nein bleibt `false`, und ein fehlender Wert ist `null`. `available`, `state` und `featureEnabled` sind Flags, die Google zwischenspeichert und die hinterherhinken können, vertraue also `rcsConnected`.

## Nur lesend, mit einer protokollierten Aktion

VD Google liest. Die einzige Ausnahme ist eine Bereinigungsaktion (Löschen des zwischengespeicherten Attestierungsergebnisses von Google Wallet / Google Pay, um eine erneute Prüfung zu erzwingen). Jede zustandsändernde Aktion verlangt eine Bestätigung auf dem Gerät und wird in ein lokales JSON-Aktionsprotokoll geschrieben. Ein Agent, der die WebUI steuert, sieht dieselbe Bestätigung und dasselbe Protokoll, es gibt keinen versteckten, nicht protokollierten Weg.

## Eine Datei, kein Netzwerkdienst

VD Google stellt keine Netzwerk-API und keinen Socket für deine Daten bereit: die App deklariert überhaupt keine Berechtigungen, und die WebUI greift nur für ihre eigenen signierten Updates und auf einem Gerät ohne `curl` auch eine signierte Kopie dieses Download-Werkzeugs auf das Netzwerk zu. Ein Agent nutzt die **Exportdatei**, er ruft keinen Dienst auf. Das ist die Datenschutzgarantie, selbst bei Automatisierung.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
