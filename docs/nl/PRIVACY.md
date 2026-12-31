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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · Nederlands · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# Privacy

Privacy is geen functie van VD Google: het is het hele punt. Deze pagina stelt precies
vast wat de app wel en niet met je gegevens doet, in duidelijke bewoordingen die je kunt
verifiëren.

## De belofte

- **Er wordt geen internetpermissie gegeven.** Het manifest van de app declareert helemaal
  geen permissies: geen internet, geen opslag, geen contacten, niets. Er valt niets toe te
  staan.
- **Niets van wat je leest wordt opgeslagen, verzonden of overgedragen** buiten je toestel. De WebUI-module kan zijn eigen ondertekende updates ophalen en, op een toestel zonder `curl`, een ondertekende kopie van dat downloadprogramma, maar verstuurt niets over jou.
- Elke aflezing gebeurt **lokaal, via root**, en blijft op het toestel.

## Waarom het root nodig heeft in plaats van permissies

De RCS-, Wallet- en attestatiestatus die VD Google uitlegt, leeft in beschermde,
systeem-only delen van Android die gewone apps niet kunnen zien. VD Google leest ze met root
in plaats van je om brede permissies te vragen. Root is de smalle, controleerbare toegang,
een stapel runtime-permissies zou de brede, lekkende weg zijn. De app kiest de smalle.

## De export is opgeschoond

Wanneer je een rapport exporteert, schoont VD Google het op voordat het wordt weggeschreven:

- **Nooit opgenomen:** je telefoonnummer, enige inloggegevens, cookie of token,
  berichtinhoud, contactnamen, of ruwe capability-blobs.
- **Weggelaten of gemaskeerd:** sleutels en waarden die op geheimen lijken, worden weggelaten, en lange cijferreeksen worden vervangen
  door een tijdelijke aanduiding.
- **Diagnostiek** bevat alleen structuur (schemanamen, aantallen, groottes, versies, RCS-featureflags). Elke
  per-identiteit-vingerafdruk die toevallig binnen een naam voorkomt, wordt weggevouwen.

Het rapport is van jou. De app schrijft het naar de plek die jij kiest, de WebUI schrijft het naar je map Downloads, het wordt alleen gedeeld als
jij het deelt, en het bevat niets dat jou identificeert.

## Acties zijn expliciet en gelogd

VD Google kan het gecachete attestatieresultaat van Google Wallet / Google Pay wissen, zodat een
toekomstige hercontrole opnieuw begint, waardoor Google Play-services kort opnieuw opstarten. Elke actie die de status wijzigt:

1. vraagt je eerst om bevestiging, en
2. wordt naar een lokaal JSON-log op het toestel geschreven.

Geen van die acties bereikt ooit het netwerk, en niets van wat het doet verlaat je telefoon.

## Verifieer het zelf

Je hoeft niets hiervan op vertrouwen aan te nemen:

- De broncode is openbaar: <https://github.com/VD171/VD-Google>.
- Het manifest staat in de broncode, bevestig dat het geen permissies declareert.
- Het Content-Security-Policy van de WebUI staat in de broncode, bevestig dat het alleen de oorsprong van de update-feed toestaat en alle andere blokkeert.
- De meegeleverde binaries zijn met checksums gedocumenteerd in
  [Meegeleverde binaries](BINARIES.md).

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
