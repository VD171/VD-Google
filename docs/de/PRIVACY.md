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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · Deutsch · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privatsphäre

Privatsphäre ist kein Feature von VD Google: Sie ist der ganze Sinn. Diese Seite erklärt genau, was
die App mit deinen Daten tut und was nicht, in klaren Worten, die du überprüfen kannst.

## Das Versprechen

- **Keine Internetberechtigung wird erteilt.** Das Manifest der App deklariert überhaupt keine
  Berechtigungen: kein Internet, keinen Speicher, keine Kontakte, nichts. Es gibt nichts zu
  erlauben.
- **Nichts, was du liest, wird gespeichert, gesendet oder übertragen** außerhalb deines Geräts. Das WebUI-Modul kann seine eigenen signierten Updates abrufen und auf einem Gerät ohne `curl` auch eine signierte Kopie dieses Download-Werkzeugs, sendet aber nichts über dich.
- Jeder Lesevorgang geschieht **lokal, über Root**, und bleibt auf dem Gerät.

## Warum es Root statt Berechtigungen braucht

Der RCS-, Wallet- und Attestierungszustand, den VD Google erklärt, lebt in geschützten,
systemeigenen Bereichen von Android, die normale Apps nicht sehen können. VD Google liest sie mit
Root, statt dich um weitreichende Berechtigungen zu bitten. Root ist der enge, prüfbare Zugang, ein
Haufen Laufzeitberechtigungen wäre der breite, undichte Weg. Die App wählt den engen.

## Der Export ist bereinigt

Wenn du einen Bericht exportierst, bereinigt VD Google ihn, bevor es schreibt:

- **Niemals enthalten:** deine Telefonnummer, irgendwelche Anmeldedaten, Cookies oder Tokens,
  Nachrichteninhalte, Kontaktnamen oder rohe Capability-Blobs.
- **Weggelassen oder geschwärzt:** Schlüssel und Werte, die wie Geheimnisse aussehen, werden weggelassen, und lange Ziffernfolgen werden durch einen
  Platzhalter ersetzt.
- **Diagnose** trägt nur Struktur (Schemanamen, Zählwerte, Größen, Versionen, RCS-Feature-Flags). Jeder
  pro-Identität-Fingerabdruck, der zufällig in einem Namen auftaucht, wird zusammengefaltet und
  entfernt.

Der Bericht gehört dir. Die App schreibt ihn an den Ort deiner Wahl, die WebUI schreibt ihn in deinen Downloads-Ordner, er wird nur geteilt, wenn du ihn
teilst, und er enthält nichts, was dich identifiziert.

## Aktionen sind ausdrücklich und protokolliert

VD Google kann das zwischengespeicherte Attestierungsergebnis von Google Wallet / Google Pay löschen, sodass eine
künftige Neuprüfung frisch beginnt, was die Google-Play-Dienste kurz neu startet. Jede Aktion, die den Zustand ändert:

1. bittet dich zuerst um Bestätigung, und
2. wird in ein lokales JSON-Protokoll auf dem Gerät geschrieben.

Keine dieser Aktionen erreicht jemals das Netzwerk, und nichts, was sie tut, verlässt dein Telefon.

## Verifiziere es selbst

Du musst nichts davon auf Vertrauen hinnehmen:

- Der Quellcode ist öffentlich: <https://github.com/VD171/VD-Google>.
- Das Manifest ist im Quellcode, bestätige, dass es keine Berechtigungen deklariert.
- Die Content-Security-Policy der WebUI ist im Quellcode, bestätige, dass sie nur die Herkunft des Update-Feeds erlaubt und alle anderen blockiert.
- Die mitgelieferten Binärdateien sind mit Prüfsummen in [Mitgelieferte Binärdateien](BINARIES.md)
  dokumentiert.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
