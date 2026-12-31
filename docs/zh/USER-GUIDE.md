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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · 中文

---

# VD Google 用户指南

一份友好、完整的 VD Google 使用说明：它展示什么、每一行是什么意思，以及如何诚实地读懂你的设备。VD Google 读取 RCS、Google Wallet / Google Pay 以及各应用所请求的 Play Integrity 认证的状态，并用朴实的话解释每一项。它只在你的设备上读取，绝不会在你未要求的情况下更改任何东西。

## 目录

- [1. VD Google 是什么](#1-vd-google-是什么)
- [2. VD Google 不是什么](#2-vd-google-不是什么)
- [3. 要求](#3-要求)
- [4. App 还是 WebUI](#4-app-还是-webui)
- [5. 安装与首次运行](#5-安装与首次运行)
- [6. 各个标签页](#6-各个标签页)
  - [6.1 关于](#61-关于)
  - [6.2 RCS](#62-rcs)
  - [6.3 钱包](#63-钱包)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 认证](#65-认证)
  - [6.6 更新](#66-更新)
- [7. 导出你的报告](#7-导出你的报告)
- [8. 改变状态的操作](#8-改变状态的操作)
- [9. 语言与主题](#9-语言与主题)
- [10. 常见问题](#10-常见问题)

## 1. VD Google 是什么

VD Google 是一个读取器。它查看 Google 自家应用已经在你设备上存下的、关于三件事的内容，并逐一加以解释，让你真正看懂它：

- **RCS**：你的线路上现代聊天是否真的在工作、你能和谁聊天，以及 Google Messages 中的 Gemini 是否就绪。
- **Google Wallet / Google Pay**：你拥有哪个支付应用，以及你的设备是否已为非接触支付完成设置、通过认证并列入许可名单。
- **Play Integrity 认证**：哪些应用请求过 Android 证明你的设备是正品，以及 Google 当前是否认证它。

一切都在本地、通过 root 读取，并附带解释展示。不臆造任何数值：当设备中没有答案时，VD Google 会说 "未知"，而不是猜测。

## 2. VD Google 不是什么

**VD Google 不是完整性检查器（integrity checker）。** 它不运行也不报告任何 basic / device / strong 判定。那个结果只存在于应用发给其自有服务器的那个加密 token 内部，从不存储在设备上，因此没有任何诚实的读取器能够显示它。那些声称在本地显示你的"Play Integrity 判定"的工具，给你看的是一个缓存的猜测，或是它们自己发起的一次请求，而非真正的答案。

VD Google 同样不伪装、不隐藏、不伪造任何东西。它读取真相。如果某个数值在你看来有误，本指南的目标就是解释为什么真相看起来是那个样子。

## 3. 要求

- **Android 8.0（API 26）或更新版本。**
- **Root。** VD Google 读取的数据位于 Android 受保护的、仅限系统的区域，只有通过 root 才能触及。任何现代 root 方案都适用：KernelSU、KernelSU Next、APatch 或 Magisk。
- **零遥测。** 应用完全不声明任何权限，WebUI 仅为获取自己的已签名更新，以及在没有 `curl` 的设备上获取该工具的已签名副本，而访问网络，绝不发送你的数据。

## 4. App 还是 WebUI

VD Google 以两种方式发布，它们展示的信息完全相同：

- **应用（APK）。** 一个你照常安装并打开的普通 Android 应用。像任何 root 应用一样，首次使用时请求 root。
- **WebUI 模块（ZIP）。** 在你的 root 管理器（KernelSU、APatch 或 Magisk）中刷入它，并从那里打开。它不会作为应用被安装，它运行在你的 root 管理器的 WebUI 里。

挑你更喜欢的那种。两者之间的界面、措辞和导出报告完全相同。WebUI 模块多出一个应用并不需要的界面：一个**更新**标签页，用于让模块自身保持最新（应用则像任何已安装的应用那样更新）。参见 [6.6 更新](#66-更新)。

## 5. 安装与首次运行

**应用：** 安装 APK 并打开它。首次使用时，在你的 root 管理器询问时授予 root。如果你拒绝或忽略 root，VD Google 会显示一个界面，解释为什么需要 root，并提供再次尝试的选项。

**WebUI：** 把 ZIP 作为模块在你的 root 管理器中刷入，然后从管理器打开该模块的 WebUI。每个标签页会在你打开它时读取自己的数据。

在应用中，你可以在首次打开时选择语言，之后可以从顶部的齿轮图标更改它。WebUI 跟随你的系统语言，你可以在其"关于"标签页中更改。

## 6. 各个标签页

共有五个阅读标签页，在应用中位于底部，在 WebUI 中位于顶部：关于、DroidGuard、RCS、钱包和认证。"关于"会先打开。WebUI 模块会增加第六个标签页"更新"，用于其自身的自我更新。

### 6.1 关于

应用是什么、隐私承诺、版本，以及各个链接。请把隐私部分读一遍：它是这个应用的全部意义所在。

### 6.2 RCS

这是内容最丰富的标签页。时间戳始终按你设备所在的时区显示，并标注时区。

- **连接**：那唯一说真话的一行。它由真实的聊天配置和开通引擎计算得出，因此当 RCS 实际在你的线路上工作时它会显示已连接，即便在那些旧标志会说谎的较新 Android 上也是如此。**拿不准时，相信这一行。**
- **运营商**：你线路的移动运营商（名称和 MCC/MNC），在双卡手机上取自你的数据 SIM 卡。
- **可用性标志（缓存）**：消息应用为你自己的号码保存的一个缓存标志。它在 RCS 已经工作之后仍可能过时，所以这里的"否"并不意味着 RCS 已关闭。请相信上面的连接一行。
- **你的 RCS 号码**：为 RCS 注册的号码，默认被遮蔽。点一下眼睛图标（WebUI 中为**显示**）即可查看。
- **开通状态（缓存）** 和 **配置版本**：消息应用保存的内部数值。即便 RCS 正在工作，它们也可能显示 0。参见下方关于运营商与 Google 后端的说明。
- **支持 RCS 的联系人**：你的联系人中当前有多少位已知支持 RCS 聊天。
- **功能标志（缓存）**：消息应用是否已打开 RCS 功能。该标志是缓存的，因此可能滞后。
- **运营商授权**、**在线状态（UCE）**、**存在 IMS 服务**：这些描述的是*运营商的* RCS 路径（运营商的 IMS 网络）。当你的 RCS 通过 Google 自家后端而非你的运营商运行时，这里出现"否"是正常的。见下文。
- **Gemini**：Google Messages 中的 Gemini 是否就绪：**Magic Compose**（Gemini 的写作辅助）、**AICore**（运行 Gemini Nano 的设备端引擎），以及 **Gemini 聊天**，它通过 RCS 传递，因此需要 RCS 已连接。
- **时间戳**：开通、同步、最后一条消息、令牌到期等等。

**运营商 RCS 与 Google 后端。** RCS 抵达你手机有两种途径。一种是通过运营商 IMS 网络的*运营商的* RCS，另一种是 *Google 自家的后端*（Jibe），它以 over the top 的方式工作，独立于运营商。如果你的 RCS 通过 Google 后端运行（对大多数人而言正是如此），那么运营商侧的那些行（运营商授权、在线状态/UCE、IMS 服务、配置版本）确实是"否"或"0"，这是正确的，而非过期的缓存。你的 RCS 可能多年来一直是这样工作的。连接一行才是告诉你它在工作的那一行。

### 6.3 钱包

- **设备已认证**：Google 是否判定这台设备为正品且足够安全，可以保存支付卡。它是 Google 在这台设备上保存的最后一次结果，因此在 Google 重新检查之前，它可能滞后于钱包应用。如果保存的结果缺失，VD Google 会显示**未知**，而不是一个误导性的"否"。
- **上次检查**：那次安全检查最后一次完成的时间。
- **已安装 Google 钱包**、**已安装 Google Pay**：你拥有哪个支付应用。Google 按国家/地区在 Google Wallet 和 Google Pay 之间分配支付，因此你可能只有其中一个、另一个，或两者都有。
- **Google Pay 已封锁**: Google Pay 封锁此设备时保存的原因。`ROOTED_DEVICE` 表示它认为设备已 root。"-"
  表示没有保存任何封锁记录，并不表示设备已获批准。
- **Google Pay 封锁时间**: Google Pay 保存封锁记录的时间。它可能不重新检查就直接回到封锁界面，因此之后的修复可能不会体现出来。清除 Google Pay 的数据会让它重新检查，但会让你退出登录。这项检查与钱包的检查是分开的：设备可能已通过认证，却仍被封锁。
- **快速访问钱包**：Android 自带的钱包快捷入口，也就是锁屏上和电源菜单里的那个，是否存在。它与上面两个应用是分开的。
- **已列入支付许可名单**：Google 目前是否允许这台设备添加或使用支付卡，并附上有多少个发起请求的应用获得允许的计数。它源自 Google 在这台设备上缓存的各应用支付裁定，因此在有应用发起请求之前它为**未知**。
- **NFC 硬件**、**钱包服务**、**感应式支付**、**屏幕锁已接受**、**曾添加过卡片**：让非接触支付成为可能的各个要件。

### 6.4 DroidGuard

- **已获 Play Protect 认证**：Google Play 是否将你的设备识别为已认证（即 Play Store 中显示的那个认证）。
- **认证缓存**：你的设备已缓存的 Play Integrity 和 DroidGuard 认证，每一项都附带其到期时间。

### 6.5 认证

哪些应用在你的设备上请求过 Play Integrity 的历史记录：图标、名称、最后一次请求的时间，以及在当前时间窗内的请求数。这让你能够判断某个应用是否会检查完整性。用搜索框按应用名称或包名（package）筛选。

### 6.6 更新

*仅限 WebUI 模块。* VD Google 从其"更新"标签页让模块保持最新。它会检查是否有新的已签名版本，并就地、增量地应用它，只获取发生变化的文件，并显示你可以取消的进度。自动更新默认开启：模块会在设备启动时和你打开 WebUI 时检查更新，并应用找到的内容。你可以在此标签页中关闭其中任意一项。这是 VD Google 唯一使用网络的部分，而且它只接收自己的已签名更新（在没有 `curl` 的设备上，还包括该下载工具的已签名副本），绝不发送任何关于你的信息。应用（APK）没有这样的标签页，你像更新任何已安装的应用那样更新它。

## 7. 导出你的报告

导出会写出一份 **JSON** 报告，包含你的设备、RCS 和钱包状态，其中包括钱包的认证结果。认证标签页中的应用和 Play Protect 认证不在其中。在应用中，保存图标把它写入你选择的文件，分享图标把它发送给另一个应用。在 WebUI 中，导出图标把它保存到 `Download/VDGoogle/`。报告**不含电话号码、不含凭据，也不含个人内容**：它在写入之前已经过净化。它还包含一个**诊断**部分（schema 名称、计数、版本和 RCS 功能标志，绝不含你的数据），有助于排查特定设备的问题。应用和 WebUI 写出相同的报告。

## 8. 改变状态的操作

VD Google 基本上是只读的，但它可以执行一项**净化操作**：清除 Google Wallet / Google Pay 缓存的认证结果，使未来的重新检查从头开始。它运行时，Google Play 服务会短暂重启。每一项改变状态的操作都会先要求你确认，并被写入设备上的一份本地 JSON 日志。没有任何东西会离开你的手机。

## 9. 语言与主题

VD Google 会说 22 种语言。在应用中，在首次运行时选择你的语言，或随时从齿轮图标更改（在 root 被拒绝的界面上也可用）。在 WebUI 中，在"关于"标签页中更改，那里还有一个界面缩放滑块。亮度图标在浅色与深色之间切换，在 WebUI 中它还可以跟随系统。

## 10. 常见问题

**RCS 显示"已连接"，但有几行显示"否"或"0"。为什么？** 因为你的 RCS 是通过 Google 自家的后端运行的，而非你的运营商。运营商侧的那些行理应为否。参见 [6.2 RCS](#62-rcs)。

**"设备已认证"显示"未知"。** 你设备上缓存的钱包结果缺失了。这是诚实的。VD Google 不会显示一个它无法佐证的"否"。

**我的 Play Integrity 判定在哪里？** 它不在你的设备上。参见 [2. VD Google 不是什么](#2-vd-google-不是什么)。

**不用 root 能工作吗？** 不能。数据位于仅限系统的区域。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
