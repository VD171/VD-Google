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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · 日本語 · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# アーキテクチャ

VD Google がどのように作られ、なぜそうなっているか。このページでは設計と原則を説明します。
各リーダーが使う正確なファイル、テーブル、クエリは列挙しません。それは設計上、ソースコードの
中だけに存在します。アプリとドキュメントが、同じ値を偽装したい人のための手引きへと決して
逸脱しないようにするためです。

## 設計目標

1. **真実を読む。** Google 自身のアプリがすでに記録したものを示し、それを説明し、決して値を
   でっち上げない。デバイスに答えがないときは、不明と言う。
2. **テレメトリはゼロ。** アプリは一切の権限を宣言せず、あなたが読む内容はどこにも送信されません。WebUI は自身の署名済みアップデートを取得するためだけにネットワークへアクセスします。その Content-Security-Policy はその配信元のみを許可し、他のすべてをブロックします。
3. **ひとつの挙動、ふたつの顔。** アプリと WebUI モジュールは完全に同一に保たれる。同じ
   シグナル、同じ文言、同じエクスポートレポート。
4. **お世辞より誠実さ。** 本当の否定は否定として示し、古いキャッシュはキャッシュと表示し、
   欠けている値は不明とする。検出が見栄えのために和らげられることは決してない。

## ふたつの顔

- **アプリ**は Jetpack Compose（Material 3）を用いた Kotlin 製です。`su` を直接シェルで
  呼び出すのではなく、libsu の `RootService` を通じて root を取得し、その特権サービスの
  中で読み取ります。
- **WebUI モジュール**は、あなたの root マネージャー（KernelSU、APatch、Magisk）が提供する
  小さな HTML/JS の web root です。マネージャーの root ブリッジを通じて同じ読み取りを
  行います。厳格な Content-Security-Policy は更新フィードの配信元のみを許可し、他のすべてをブロックするため、ページがあなたのデータを外部へ送ることはできません。

どちらも 21 言語の共有された単一の文字列セットから生成されるため、ラベルが二度翻訳される
ことは決してありません。

## データベースを読む: 同梱の sqlite3

VD Google が読む状態の一部は、Google のアプリに属する SQLite データベースの中にあります。
Android は独自の SQLite を同梱していますが、フレームワークの SQLite は、脇にコピーした別の
アプリのデータベースを開く際に信頼できません。一部のメーカー ROM では*すべての*データベースで
失敗し、何も返しません。あらゆるデバイスで同じように読むため、VD Google は独自の `sqlite3`
バイナリ（arm64 と arm32）を同梱し、root としてそれを通じてクエリを実行します。アプリと
WebUI は同一のバイナリを使うため、常に同じエンジンと同じ結果を読み取ります。そのバイナリの
由来とチェックサムは[同梱バイナリ](BINARIES.md)に記載されています。

読み取りは、開く前にデータベースを脇にコピーし、生きたファイルには決して触れず、実行中の
データベースが不正と報告しうる共有メモリインデックスも決してコピーしません。

## RCS シグナル

RCS を誠実に読むうえで最も難しいのは、分かりやすいフラグが嘘をつくことです。単純な「利用可能」
フラグ、機能フラグ、プロビジョニング状態は、RCS が完璧に機能している回線でもすべて否定を
示すことがあります。それらがキャッシュであるか、あるいは回線がキャリアの IMS ネットワークでは
なく Google 自身のバックエンド（Jibe）で動いているためです。VD Google は、実際のチャット
設定とプロビジョニングエンジンから単一の**接続**判定を算出します。これは Android や Google
Messages のバージョンをまたいで正しいままであり、嘘をつくフラグはキャッシュと明示してラベル
付けすることで、誤解を招かずに情報を提供します。各行の意味については[ユーザーガイド](USER-GUIDE.md)
を参照してください。

## エクスポート

エクスポートはサニタイズされた JSON のスナップショットです。何かが書き込まれる前にサニタイザー
が実行されます。資格情報のように見えるキーと値を落とし、長い数字の連なりを伏せ字にし、
あなたの電話番号、メッセージの内容、連絡先の名前、生のケイパビリティ blob を決して出力しません。
任意の診断セクションはスキーマ名、カウント、サイズ、バージョンのみを運びます。そこでさえ、
名前に埋め込まれた個別の識別指紋はすべて畳み込まれて消されます。アプリと WebUI は同じスキーマ
を生成します。

## VD Google が決してしないこと

- アプリはネットワーク権限を決して宣言しません。WebUI は自身の署名済みアップデートを取得するためだけにネットワークへ接続し、あなたのデータを送信することは決してありません。
- 値を決して捏造、偽装、隠蔽しない。
- Play Integrity の判定を決して報告しない。その判定はデバイス上に存在しないからである。
- 状態を変更するのは、明示的で、確認済みで、ローカルに記録されたアクションを通じてのみである。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
