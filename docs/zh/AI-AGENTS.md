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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · 中文

---

# AI 代理

VD Google 把 Google 在设备上自己的记录，变成**AI 代理一步就能读取**的东西。代理无需打开多个 Google 应用和数据库再去猜测其含义，只需读取单个结构化的**导出**，就能确切知道设备对 RCS 和 Google Wallet / Google Pay 的报告内容。

本页对 README 中提出的想法做进一步展开。

## 导出

应用和 WebUI 都会生成相同的 JSON 导出：

- **应用**：**导出**操作会分享或保存报告。
- **WebUI**：**导出**操作会将其写入 `/sdcard/Download/VDGoogle/vdgoogle-<timestamp>.json`。

两者的结构完全相同，因为应用和 WebUI 保持一致。不会向任何地方发送任何内容：导出写在设备上，并留在设备上。

## 里面有什么

导出是一个 JSON 对象，包含以下顶层键：

- `app`、`surface`、`schemaVersion`、`version`、`exportedAt`、`timezone`：由什么生成报告、来自哪个界面（应用或 WebUI）、结构版本以及何时生成，使用设备带标注的时区。
- `rcsConnected`、`walletAttested`、`paymentAllowlisted`：以简单的 true 或 false 给出的总体判定，设备无法给出答案时则为 null，让代理直接读取答案，而无需从下面的细节中推导。
- `device`：制造商、型号、Android 版本和 SDK 级别。
- `rcs`：可用性、状态、配置版本、支持的联系人、运营商授权、在线状态（UCE）以及相关时间戳。
- `wallet`：安装的是哪个支付应用（Google Wallet 和 Google Pay）、支付认证、支付许可名单摘要（在这台设备上有多少个向 Google 请求支付裁定的应用获得允许）、NFC 硬件、感应式支付状态、屏幕锁是否被接受，以及是否曾添加过卡片。如果 Google Pay 封锁了设备，还会显示它保存的原因。
- `diagnostics`：为错误报告准备的自检部分。

导出**不包含任何个人数据**：没有电话号码、没有凭据、没有消息内容、没有联系人姓名。每个值都是诚实的读取结果：真正的否仍然是 `false`，缺失的值是 `null`。`available`、`state` 和 `featureEnabled` 是 Google 缓存的标志，可能滞后，因此请以 `rcsConnected` 为准。

## 只读，含一个会被记录的操作

VD Google 只读取。唯一的例外是一个清理操作（清除 Google Wallet / Google Pay 缓存的认证结果，以强制重新评估）。每个更改状态的操作都会在设备上请求确认，并写入本地的 JSON 操作日志。驱动 WebUI 的代理会看到相同的确认和相同的日志，不存在任何隐藏的、未记录的路径。

## 文件，而非网络服务

VD Google 不为你的数据暴露任何网络 API，也没有套接字：应用完全不声明任何权限，WebUI 仅为自己的已签名更新，以及在没有 `curl` 的设备上为该工具的已签名副本，而访问网络。代理使用的是**导出文件**，而不是调用某个服务。这就是隐私保证，即使在自动化中也得以保持。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
