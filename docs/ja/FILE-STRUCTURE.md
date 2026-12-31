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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · 日本語 · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# ファイル構成

VD Google リポジトリがどのように配置されているか。ソースの中で迷わないようにするためのものです。

```
VD-Google/
├── README.md, README.<lang>.md       # readme、22 言語で
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # ユーザー向けリリースノート
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # ガバナンス (英語が正本)
├── images/                           # ロゴと宣伝用画像
├── docs/                             # このドキュメント (wiki の元)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # アプリのスクリーンショット、言語別
│   └── <lang>/                       # 各言語における同じドキュメント
├── tools/                            # gen-update-json.sh、update.json を書き出す
├── .github/                          # CI、リリース、wiki-sync のワークフロー
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh、build_bin.sh、provenance チェック
└── VDGoogle/                         # Gradle プロジェクト
    ├── app/                          # Android アプリ
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # リーダーとそのデータモデル
    │       │   ├── ui/               # Compose の画面とビューモデル
    │       │   ├── root/             # libsu RootService ブリッジ
    │       │   └── util/             # エクスポート、整形、操作ログ
    │       ├── cpp/                  # ksusu.c、root-exec ヘルパー (.so にビルド)
    │       ├── aidl/                 # RootService IPC インターフェース
    │       ├── res/                  # アイコン、テーマ、22 言語の文字列
    │       └── assets/bin/           # 同梱の sqlite3 (BINARIES.md を参照)
    ├── dex/                          # WebUI ヘルパー dex のソース
    └── webui/                        # WebUI モジュール
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # 同梱の sqlite3、ABI ごと
        ├── etc/                      # vdgoogle_helper.dex、端末上のヘルパー (dex/ からビルド)
        ├── vdlu/                     # 署名付き自己更新サブシステム
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # プロジェクトの公開鍵
        │   └── verify/<abi>/         # ed25519-mini 検証器 (BINARIES.md を参照)
        └── webroot/                  # HTML/JS/CSS の WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # WebUI 用の 22 言語の文字列
```

## 何がどこにあるか

- **リーダー**: VD Google が何を読み、どう読むかは、`VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/`（アプリ）と `VDGoogle/webui/webroot/scripts.js`（WebUI）の中にだけ存在します。両者は互いを正確に鏡写しにしています。
- **文字列**は、すべてのラベルを 22 言語で、互いにミラーリングされた 2 つのセットとして保持します。アプリは `res/values*/strings.xml` 以下、WebUI は `webroot/lang/` 以下。一方で変更したラベルは、もう一方でも変更します。
- **ドキュメント**は `docs/` の中にあります。これはプロジェクトの wiki にとっての信頼できる源であり、wiki はそこから生成されます（`.github/scripts/gen_wiki.sh` を参照）。
- **同梱ツール**（`sqlite3`）は、アプリでは `assets/bin/`、モジュールでは `bin/` の中にあり、[同梱バイナリ](BINARIES.md)に記載されています。

## ビルド出力

release ビルドは APK と WebUI の ZIP を生成します。ビルド成果物はコミットされません。ビルド方法については readme を参照してください。

## ランタイムの状態

デバイス上では、WebUI モジュールはその状態を `/data/adb/vdgoogle/` 以下に保持します:

- `.job-*`: 1 回のバックグラウンド読み取りのための短命な作業領域。その出力と、クエリが生きたファイルに決して触れないよう脇に取られたデータベースのコピーが入ります。各読み取りは自分の分を削除し、中断された実行による残留物は後の読み取りがクリアします。ここには何も保持されません。
- `actions.jsonl`: アクション（Google Wallet / Google Pay のキャッシュ消去と各エクスポート）のローカルログ。それぞれ 1 行の JSON で、最新の 200 エントリに制限されます。決してデバイスから出ていきません。
- `vdlu/`: 自己更新の設定と状態、および取得が必要だった場合のダウンロードツール。モジュールの外に置かれるため、モジュールを再インストールしてもリセットされません。

アプリは代わりに、同じ短命な scratch のコピーを自身のプライベートキャッシュに保持し、そのアクションログを自身のプライベートなファイルディレクトリの中に書き込みます。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
