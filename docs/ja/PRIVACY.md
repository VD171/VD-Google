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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · 日本語 · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Tiếng Việt](../vi/PRIVACY.md) · [中文](../zh/PRIVACY.md)

---

# プライバシー

プライバシーは VD Google の機能のひとつではなく、それこそが全目的です。このページは、アプリがあなたのデータに対して何をし、何をしないかを、あなたが検証できる平易な言葉で正確に述べます。

## 約束

- **インターネット権限は付与されない。** アプリのマニフェストは一切の権限を宣言しません。インターネットも、ストレージも、連絡先も、何も。許可するものは何もありません。
- あなたが読む内容は、デバイスの外へ**保存も送信も伝送もされません**。WebUI モジュールは自身の署名済みアップデートを取得でき、`curl` のないデバイスではそのダウンロードツールの署名済みコピーも取得できますが、あなたに関する情報は一切送信しません。
- すべての読み取りは **root を通じてローカルで**行われ、デバイス上にとどまります。

## なぜ権限ではなく root が必要なのか

VD Google が説明する RCS、Wallet、アテステーションの状態は、通常のアプリからは見えない、システム専用の保護された領域にあります。VD Google は、あなたに広範な権限を求めるのではなく、root でそれらを読みます。root は狭く監査可能な入口であり、ランタイム権限の山は広く漏れやすい道です。アプリは狭いほうを選びます。

## エクスポートはサニタイズされる

レポートをエクスポートするとき、VD Google は書き込む前にサニタイズします:

- **決して含まれない:** あなたの電話番号、いかなる資格情報・クッキー・トークン、メッセージの内容、連絡先の名前、生のケイパビリティ blob。
- **除外または伏せ字にされる:** 秘密のように見えるキーと値は除外され、長い数字の連なりはプレースホルダーに置き換えられます。
- **診断**は構造のみ（スキーマ名、カウント、サイズ、バージョン、RCS の機能フラグ）を運びます。名前の中にたまたま現れる個別の識別指紋はすべて畳み込まれて消されます。

レポートはあなたのものです。アプリはあなたが選んだ場所に書き込み、WebUI はあなたの Downloads フォルダに書き込みます。あなたが共有したときにのみ共有され、あなたを特定するものは何も含みません。

## アクションは明示的で記録される

VD Google は、将来の再チェックがまっさらな状態から始まるよう、Google Wallet / Google Pay のキャッシュされたアテステーション結果を消去できます。このとき Google Play サービスが一時的に再起動します。状態を変更するいかなるアクションも:

1. まずあなたに確認を求め、
2. デバイス上のローカルな JSON ログに書き込まれます。

そのようなアクションがネットワークに到達することはなく、それが行うことは何もあなたの電話から出ていきません。

## 自分で検証する

これらすべてを鵜呑みにする必要はありません:

- ソースは公開されています: <https://github.com/VD171/VD-Google>。
- マニフェストはソースの中にあります。権限を一切宣言していないことを確認してください。
- WebUI の Content-Security-Policy はソースの中にあります。更新フィードの配信元のみを許可し、他のすべてをブロックすることを確認してください。
- 同梱バイナリはチェックサム付きで[同梱バイナリ](BINARIES.md)に記載されています。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
