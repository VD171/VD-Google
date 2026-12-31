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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · 中文

---

# 文件结构

VD Google 代码仓库的布局方式，便于你在源代码中找到方向。

```
VD-Google/
├── README.md, README.<lang>.md       # readme，22 种语言
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # 面向用户的发布说明
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # 治理 (以英文为准)
├── images/                           # 徽标与宣传图片
├── docs/                             # 本文档 (wiki 的来源)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # 应用截图，按语言分类
│   └── <lang>/                       # 每种语言中相同的文档
├── tools/                            # gen-update-json.sh，用于写出 update.json
├── .github/                          # CI、发布与 wiki-sync 工作流
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh、build_bin.sh、provenance 校验
└── VDGoogle/                         # Gradle 项目
    ├── app/                          # Android 应用
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # 各读取器及其数据模型
    │       │   ├── ui/               # Compose 界面与视图模型
    │       │   ├── root/             # libsu RootService 桥接
    │       │   └── util/             # 导出、格式化、操作日志
    │       ├── cpp/                  # ksusu.c，root-exec 辅助程序 (编译为 .so)
    │       ├── aidl/                 # RootService IPC 接口
    │       ├── res/                  # 图标、主题与 22 种语言的字符串
    │       └── assets/bin/           # 随附的 sqlite3 (参见 BINARIES.md)
    ├── dex/                          # WebUI 辅助 dex 的源码
    └── webui/                        # WebUI 模块
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # 随附的 sqlite3，按 ABI
        ├── etc/                      # vdgoogle_helper.dex，设备端辅助程序 (由 dex/ 构建)
        ├── vdlu/                     # 带签名的自更新子系统
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # 项目公钥
        │   └── verify/<abi>/         # ed25519-mini 校验器 (参见 BINARIES.md)
        └── webroot/                  # HTML/JS/CSS 的 WebUI
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # WebUI 的 22 种语言字符串
```

## 各部分位于何处

- **各个读取器（reader）**：VD Google 读取什么、如何读取，仅位于 `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/`（应用）和 `VDGoogle/webui/webroot/scripts.js`（WebUI）。两者彼此精确镜像。
- **各个字符串** 以 22 种语言保存每一个标签，分为互为镜像的两套：应用位于 `res/values*/strings.xml` 之下，WebUI 位于 `webroot/lang/` 之下。在其中一套里改动的标签，在另一套里也要改动。
- **文档** 位于 `docs/`。它是项目 wiki 的真相来源，wiki 由它生成（参见 `.github/scripts/gen_wiki.sh`）。
- **内置工具**（`sqlite3`）在应用中位于 `assets/bin/`，在模块中位于 `bin/`，其说明见[内置二进制文件](BINARIES.md)。

## 构建产物

release 构建会产生 APK 和 WebUI 的 ZIP。构建产物不会被提交。构建方法请参阅 readme。

## 运行时状态

在设备上，WebUI 模块将其状态保存在 `/data/adb/vdgoogle/` 之下：

- `.job-*`：一次后台读取的短暂存活 scratch 数据：它的输出，以及旁置的数据库副本，这样查询就永远不会触碰正在使用的文件。每次读取都会删除它自己的那一份，而任何来自被中断运行的残留，都会被之后的某次读取清除。这里不保留任何东西。
- `actions.jsonl`：各项操作（清除 Google Wallet / Google Pay 缓存以及每次导出）的本地日志，每项一行 JSON，上限为最近 200 条。它绝不会离开设备。
- `vdlu/`：自更新的设置和状态，以及在需要时获取的下载工具。它们位于模块之外，因此重新安装模块不会重置它们。

应用则改为把同样的短暂存活 scratch 副本保存在它自己的私有缓存中，并把它的操作日志写入它自己的私有文件目录内。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
