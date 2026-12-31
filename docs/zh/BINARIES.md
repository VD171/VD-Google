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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · [Tiếng Việt](../vi/BINARIES.md) · 中文

---

# 内置二进制文件：来源与审计

VD Google 承诺其内部不夹带任何不透明的东西。它以 root 身份运行并读取你最私密的状态，因此你必须能够确切看到它携带了什么。本页列出应用和模块内置的每一个原生工具、各自来自何处，以及如何验证它。

## 原则

VD Google 内置两个原生工具，两者都从源代码编译而来。应用和 WebUI 模块都带有一个 `sqlite3` 命令，之所以需要它，是因为 Android 自家框架的 SQLite 在某些厂商 ROM 上无法打开其他应用的数据库，这会使 VD Google 在那些设备上什么也读不到（原因详见[架构](ARCHITECTURE.md)）。WebUI 模块还额外带有 `ed25519-mini`，一个微小的签名验证器，自更新子系统会运行它，以在应用之前检查它获取的每个更新都由项目密钥签名。

- **从源代码编译，绝不取自设备。** 两个工具都用 Android NDK 从各自官方的公有领域源代码构建而来，绝不从手机上复制，也绝不以预构建软件包的形式发布。`sqlite3` 只与 Android 自家的 C 库链接，因此不携带任何自带的库。
- **处处是相同的字节。** 完全相同的 `sqlite3` 既随应用发布（位于 `assets/bin/`），也随 WebUI 模块发布（位于 `bin/`），因此两者通过同一个引擎读取并保持一致。
- **校验和即身份。** 无论一份副本放在哪个路径，只有当它的 SHA-256 与记录的值相符时，它才是真正的工具。
- **一份有记录的审计轨迹。** 每个 ABI 目录都带有一个 `PROVENANCE.json`，记录来源（版本、URL、SHA-256）、编译标志、工具链以及随附二进制文件的 SHA-256。没有任何东西在缺少一个你可以核查的条目的情况下被内置。

## 来源

`.github/scripts/build_bin.sh` 分三步构建 `sqlite3`：

1. 它从 `sqlite.org` 下载官方的 **SQLite amalgamation（合并源码）**，一个公有领域的单一 `sqlite3.c`，已固定（pinned）并对照记录的 SHA-256 加以校验。
2. 它用 Android NDK（`clang`、API 26）为每个 ABI 把它编译为 `sqlite3` 命令行 shell，并略去交互式 shell 功能（`readline`、`ncurses`），因为 VD Google 始终只以非交互方式运行它。
3. 它 strip 每个二进制文件并写出其 `PROVENANCE.json`。

由于它仅与 Android 自家的 C 库（`bionic`）链接而别无其他，这个二进制文件是自包含的：没有要发布的共享库闭包，也没有要设置的 `LD_LIBRARY_PATH`。编译进去的功能只有标准查询引擎，外加 FTS5、R*Tree、数学函数和 `dbstat` 表。加载外部扩展已被禁用。

## 这些文件

上游 **SQLite** 命令行 shell，从 **SQLite amalgamation 3.55.0（合并源码）** 构建而来。每个 ABI 一个自包含的二进制文件，不带任何自带的库。每个二进制文件，连同它的 SHA-256 和大小：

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

相同的校验和记录在每个 `bin/<abi>/PROVENANCE.json` 中，它随二进制文件一同发布于其旁边。

## 更新验证器

WebUI 模块还发布 `ed25519-mini`，每个 ABI 一个小型二进制文件，位于 `webui/vdlu/verify/<abi>/`。它就是自更新子系统运行的验证器，用于在应用每个更新之前检查其上的 Ed25519 签名。凡是项目密钥未签名的东西都不会被安装。与 `sqlite3` 一样，它是用 Android NDK 从源代码（TweetNaCl 20140427，公有领域）构建的，且每个 ABI 目录都带有自己的 `PROVENANCE.json`（源 URL、版本、构建标志、工具链、SHA-256）。它的源代码和构建脚本位于 [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) 仓库中。

每个随附的验证器，连同它的 SHA-256 和大小：

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## 自行验证

从源代码的检出目录中，确认每一个随附文件：

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

每个哈希都必须与上面的清单相符，而且应用与 WebUI 的 `sqlite3` 副本必须彼此相符。若要端到端地审计某个工具，请重新获取其 `PROVENANCE.json` 中列出的、已固定（pinned）的源码，校验它的 SHA-256，用记录的标志和工具链重新编译它，并将结果与发布的二进制文件相比对。`sqlite3` 的构建是可复现的：相同的源代码、标志和 NDK 修订版会得到相同的字节，无论在哪个目录中构建。

## 刷入时的完整性

WebUI 模块在安装时会自我校验。每个随附文件都附带一个 `.sha256` 伴随文件，`customize.sh` 会在触及系统之前逐一校验它们。如果某个文件已损坏，或 `.zip` 在传输途中被截断，刷入会以清晰的提示中止，而不会安装受损的有效载荷。如果设备的 `sha256sum` 不支持 `-c`，该校验会在给出提示后跳过，而随附的 `sqlite3` 仍会与其记录的 SHA-256 进行比对。

## 它用来做什么

`sqlite3` 以 root 身份运行，针对旁置的数据库副本，纯粹用于**读取**。它绝不会被用于写入 Google 的任何数据库。它唯一的职责是让 VD Google 在每台设备上读取相同的数值。唯一另外内置的二进制文件是上文所述的 `ed25519-mini` 验证器。WebUI 模块还带有 `etc/vdgoogle_helper.dex`，一个在构建发布版本时由本仓库中的 `VDGoogle/dex/` 编译而成的小型辅助程序，仅用于在认证列表中显示应用名称和图标。应用还包含两个在构建 APK 时加入的小型库：由本仓库中的 `ksusu.c` 编译而成的 `libksusu.so`，以及属于 Google AndroidX 的 `libandroidx.graphics.path.so`。

在没有 `curl` 的设备上，WebUI 模块会在首次检查更新时从同一更新来源下载一个。使用之前会验证其已签名的清单和 SHA-256，并将其保存在 `/data/adb/vdgoogle/vdlu/tools/` 中。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
