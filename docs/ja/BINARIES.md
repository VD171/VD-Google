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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · 日本語 · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · [中文](../zh/BINARIES.md)

---

# 同梱バイナリ: 由来と監査

VD Google は、内部に不透明なものを一切同梱しないと約束します。root として動作し、あなたの最もプライベートな状態を読むため、何を携えているかを正確に見られる必要があります。このページでは、アプリとモジュールが同梱するすべてのネイティブツール、それぞれがどこから来るか、そしてそれをどう検証するかを列挙します。

## 原則

VD Google は 2 つのネイティブツールを同梱し、どちらもソースからコンパイルされます。アプリと WebUI モジュールはどちらも `sqlite3` コマンドを携えており、これが必要なのは、Android 自身のフレームワークの SQLite が一部のメーカー ROM で他のアプリのデータベースを開けず、それらのデバイスで VD Google が何も読めなくなるためです（理由については[アーキテクチャ](ARCHITECTURE.md)を参照してください）。WebUI モジュールはさらに `ed25519-mini` を携えます。これは、セルフアップデートサブシステムが、取得するすべての更新がプロジェクトキーによって署名されていることを適用前に確認するために実行する、小さな署名検証ツールです。

- **ソースからコンパイルし、決してデバイスからは取らない。** 両ツールとも、公式のパブリックドメインのソースから Android NDK でビルドされ、電話からコピーしたものでも、プリビルドのパッケージとして同梱したものでもありません。`sqlite3` は Android 自身の C ライブラリにのみリンクされているため、自前の同梱ライブラリを一切携えません。
- **どこでも同じバイト。** 同一の `sqlite3` がアプリ（`assets/bin/` 以下）と WebUI モジュール（`bin/` 以下）に同梱されるため、両者はひとつのエンジンを通じて読み、一致します。
- **チェックサムが同一性である。** コピーがどのパスにあろうと、その SHA-256 が記録された値と一致する場合のみ、本物のツールです。
- **記録された監査証跡。** すべての ABI ディレクトリは `PROVENANCE.json` を持ち、ソース（バージョン、URL、SHA-256）、コンパイルフラグ、ツールチェーン、そして同梱されるバイナリの SHA-256 を記録します。あなたが確認できるエントリなしに同梱されるものは何もありません。

## 由来

`.github/scripts/build_bin.sh` が `sqlite3` を 3 つのステップでビルドします:

1. `sqlite.org` から公式の **SQLite アマルガメーション**、すなわち単一のパブリックドメインの `sqlite3.c` をダウンロードし、バージョンを固定したうえで、記録された SHA-256 と照合して検証します。
2. VD Google は常に非対話的にのみ実行するため、対話シェルの機能（`readline`、`ncurses`）は省いたうえで、それを ABI ごとに Android NDK（`clang`、API 26）で `sqlite3` コマンドラインシェルにコンパイルします。
3. 各バイナリを strip し、その `PROVENANCE.json` を書き出します。

Android 自身の C ライブラリ（`bionic`）だけに対してビルドされ、それ以外には何も使わないため、バイナリは自己完結しています。同梱すべき共有ライブラリのクロージャもなく、設定すべき `LD_LIBRARY_PATH` もありません。コンパイルされる機能は標準のクエリエンジンと、FTS5、R*Tree、数学関数、`dbstat` テーブルだけです。外部拡張の読み込みは無効化されています。

## ファイル

アップストリームの **SQLite** コマンドラインシェル、**SQLite アマルガメーション 3.55.0** からビルド。ABI ごとに自己完結したバイナリ 1 つで、同梱ライブラリはありません。各バイナリと、その SHA-256 およびサイズ:

`arm64-v8a`:

```
d6b3c6b3078bb272ea669a7392830c014ea70292428a5ecda0fe92e51e19f851  sqlite3  (1817320 bytes)
```

`armeabi-v7a`:

```
9f0b72b528f4da92a25dd4a8509b061837fdc6f6813b528ac5eaf00fdb639e60  sqlite3  (1852416 bytes)
```

`x86`:

```
b743ecf324a24a2c5efc1cdcbf1ffbbde880a585f108b50009efb0ef15e2c43a  sqlite3  (1843144 bytes)
```

`x86_64`:

```
42681d444695222dbcac4ae66b067ae82fd3c83392e4c066b3cf167a3ea63186  sqlite3  (1863496 bytes)
```

同じチェックサムは、バイナリの隣に同梱される各 `bin/<abi>/PROVENANCE.json` に記録されています。

## 更新検証ツール

WebUI モジュールは `ed25519-mini` も同梱します。ABI ごとに 1 つの小さなバイナリで、`webui/vdlu/verify/<abi>/` 以下に置かれます。これは、セルフアップデートサブシステムが、適用前にすべての更新の Ed25519 署名を確認するために実行する検証ツールです。プロジェクトキーが署名していないものは一切インストールされません。`sqlite3` と同様に、これはソース（TweetNaCl 20140427、パブリックドメイン）から Android NDK でビルドされ、各 ABI ディレクトリは自身の `PROVENANCE.json`（ソース URL、バージョン、ビルドフラグ、ツールチェーン、SHA-256）を持ちます。ソースコードとビルドスクリプトは [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) リポジトリにあります。

同梱されるすべての検証ツールと、その SHA-256 およびサイズ:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## 自分で検証する

ソースのチェックアウトから、同梱されるすべてのファイルを確認します:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

各ハッシュは上の一覧と一致しなければならず、アプリと WebUI の `sqlite3` のコピーは互いに一致しなければなりません。ツールを端から端まで監査するには、その `PROVENANCE.json` に列挙された固定されたソースを再取得し、その SHA-256 を検証し、記録されたフラグとツールチェーンで再コンパイルし、同梱されるバイナリと結果を比較してください。`sqlite3` のビルドは再現可能です。同じソース、フラグ、NDK リビジョンであれば、どのディレクトリでビルドしても同じバイト列になります。

## 書き込み時の整合性

WebUI モジュールは、インストール中に自分自身を検査します。同梱されるすべてのファイルは `.sha256` の相棒とともに配置され、`customize.sh` がシステムに触れる前にそれぞれを検証します。ファイルが破損していたり、転送中に `.zip` が途中で切れていたりした場合、破損したペイロードをインストールする代わりに、明確なメッセージとともに書き込みが中止されます。デバイスの `sha256sum` が `-c` を理解しない場合、この検査は通知を出したうえでスキップされますが、同梱の `sqlite3` は記録済みの SHA-256 と引き続き照合されます。

## 何に使われるか

`sqlite3` は root として、脇に取ったデータベースのコピーに対して、純粋に**読み取り**のために実行されます。Google のいかなるデータベースへの書き込みにも決して使われません。その唯一の役割は、VD Google があらゆるデバイスで同じ値を読めるようにすることです。同梱される他の唯一のバイナリは、上で説明した `ed25519-mini` 検証ツールです。WebUI モジュールには `etc/vdgoogle_helper.dex` も含まれます。これはリリースのビルド時にこのリポジトリの `VDGoogle/dex/` からコンパイルされる小さなヘルパーで、認証の一覧にアプリ名とアイコンを表示するためだけに使われます。アプリには、APK のビルド時に組み込まれる小さなライブラリも 2 つ含まれます。このリポジトリの `ksusu.c` からコンパイルされる `libksusu.so` と、Google の AndroidX の一部である `libandroidx.graphics.path.so` です。

`curl` のないデバイスでは、WebUI モジュールが初めて更新を確認するときに、同じ更新の配信元からこのツールをダウンロードします。使用する前に署名済みマニフェストと SHA-256 が検証され、`/data/adb/vdgoogle/vdlu/tools/` に保存されます。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
