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

# VD Google

<p align="center">
  <img src="images/logo-wordmark.png" alt="VD Google" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/VD-Google?label=release&color=0969da" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/VD-Google/releases"><img src="https://img.shields.io/github/downloads/VD171/VD-Google/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/VD-Google/stargazers"><img src="https://img.shields.io/github/stars/VD171/VD-Google?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>Dịch vụ Google của bạn, đọc trên máy. Không gì bạn thấy rời khỏi nó.</b><br>
  VD Google cho bạn thấy những gì chính Google ghi lại trên điện thoại của bạn về RCS, Ví và Play Integrity, và giải thích từng mục, mà không gửi bất cứ thứ gì đi đâu.
</p>

<p align="center">
  <a href="https://github.com/VD171/VD-Google/releases">Releases</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-Home">Wiki</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-USER-GUIDE">Hướng dẫn sử dụng</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-ARCHITECTURE">Kiến trúc</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-PRIVACY">Quyền riêng tư</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-BINARIES">Các tệp nhị phân đi kèm</a> ·
  <a href="https://github.com/VD171/VD-Google/wiki/vi-FILE-STRUCTURE">Cấu trúc tệp</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://xdaforums.com/t/VD-Google.4803837/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · Tiếng Việt · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/vi/about.png" height="420"/>
  <img src="docs/screenshots/vi/droidguard.png" height="420"/>
  <img src="docs/screenshots/vi/rcs.png" height="420"/>
  <img src="docs/screenshots/vi/wallet.png" height="420"/>
  <img src="docs/screenshots/vi/attestations.png" height="420"/>
</p>

---

## Ứng dụng hoặc WebUI

Mỗi bản phát hành có hai dạng, và cả hai đều đọc cùng những thông tin trên thiết bị của bạn:

- **App**: tệp `.apk`, một ứng dụng Android thông thường.
- **WebUI**: tệp `.zip`, một mô-đun bạn cài trong trình quản lý root (KernelSU, APatch hoặc Magisk) và mở từ đó.

Dù bằng cách nào, vẫn cần quyền root.

## Những gì ứng dụng hiển thị

### RCS
RCS có khả dụng cho số máy của bạn hay không, số RCS của bạn, trạng thái RCS, phiên bản cấu hình, bao nhiêu liên hệ của bạn hỗ trợ RCS, quyền của nhà mạng, hiện diện (UCE) và các dấu thời gian liên quan (cấp phép, đồng bộ, tin nhắn gần nhất, hết hạn token và hơn thế). Cũng cho biết Gemini trong Google Messages đã sẵn sàng hay chưa: Magic Compose (trợ giúp viết của Gemini), công cụ AI trên thiết bị (AICore, chạy Gemini Nano) và trò chuyện Gemini, được cung cấp qua RCS.

### Google Wallet và Google Pay
Ứng dụng thanh toán nào được cài đặt, Google Wallet hay Google Pay (Google phân chia thanh toán giữa hai ứng dụng này theo quốc gia), thiết bị của bạn có được chứng thực và có nằm trong danh sách cho phép thanh toán hay không, có phần cứng NFC hay không, trạng thái dịch vụ thanh toán và chạm để thanh toán, khóa màn hình của bạn có được chấp nhận hay không, và đã từng thêm thẻ nào chưa. Lý do Google Pay đã lưu nếu chặn thiết bị cũng được hiển thị.

### DroidGuard
Liệu Google Play có công nhận thiết bị này là đã chứng nhận hay không. Đây là chứng nhận Play Protect hiển thị trong Cửa hàng Play. Các chứng thực mà thiết bị này đã lưu vào bộ nhớ đệm cho Play Integrity và DroidGuard. Thời gian hiển thị là khi mỗi chứng thực hết hạn.

### Chứng thực (Play Integrity)
Các ứng dụng gần đây đã yêu cầu Google Play Integrity bảo đảm cho thiết bị của bạn, mỗi ứng dụng kèm biểu tượng, tên, thời gian đầy đủ của yêu cầu gần nhất và số yêu cầu đã thực hiện trong cửa sổ hiện tại.

Mỗi mục đều kèm một lời giải thích ngắn gọn, bằng ngôn ngữ dễ hiểu, về ý nghĩa thực sự của nó.

## Quyền riêng tư: không thu thập dữ liệu sử dụng

Ứng dụng VD Google không khai báo **bất kỳ quyền nào**, kể cả quyền truy cập internet, và không điều gì nó đọc được rời khỏi thiết bị của bạn: không thu thập dữ liệu sử dụng, không phân tích. Bạn có thể xác nhận điều này trong manifest và trong mã nguồn. Mô-đun WebUI có thể tải các bản cập nhật đã ký của chính nó qua mạng và, trên thiết bị không có `curl`, một bản sao đã ký của công cụ tải xuống đó. Yêu cầu tải các tệp này là thứ duy nhất nó gửi đi.

## Yêu cầu

- Android 8.0 (API 26) trở lên.
- Chạy trên các thiết bị arm, arm64, x86 và x86_64: điện thoại, máy tính bảng, trình giả lập và ChromeOS.
- **Cần quyền root.** Những thông tin trên nằm trong các vùng được bảo vệ của Android, chỉ hệ thống mới truy cập được. VD Google đọc chúng bằng quyền siêu người dùng và không làm gì khác với chúng. Không có root, ứng dụng chỉ hiển thị một màn hình giải thích vì sao cần root.

## Dấu thời gian

Mọi thời gian được hiển thị theo múi giờ hiện tại của thiết bị, và múi giờ luôn được ghi rõ.

## Tác nhân AI

VD Google ghi một **bản xuất** JSON duy nhất: một ảnh chụp có cấu trúc, máy đọc được về những gì Google ghi lại trên thiết bị của bạn về RCS và Google Wallet / Google Pay, không có dữ liệu cá nhân nào trong đó. Một tác nhân kiểm tra thiết bị đọc một tệp duy nhất đó thay vì phải thu thập thủ công từ nhiều ứng dụng và cơ sở dữ liệu của Google. Ứng dụng và WebUI tạo ra cùng một lược đồ y hệt, và việc tạo bản xuất không bao giờ chạm tới mạng. Xem [docs/vi/AI-AGENTS.md](docs/vi/AI-AGENTS.md).

## Xây dựng

Luôn release, không bao giờ debug. Ứng dụng Android được build từ `VDGoogle/` bằng `./gradlew assembleRelease`, mô-đun WebUI được đóng gói bằng `webui/package.sh`. Tệp nhị phân gốc `sqlite3` được biên dịch từ amalgamation SQLite thuộc phạm vi công cộng bằng Android NDK và được ghi lại bằng SHA-256. Xem [Đóng góp](docs/vi/CONTRIBUTING.md), [Tệp nhị phân đi kèm](https://github.com/VD171/VD-Google/wiki/vi-BINARIES) và [wiki](https://github.com/VD171/VD-Google/wiki/vi-Home).

## Cập nhật tăng dần (VDLU)

VD Google đi kèm engine **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (nhúng trong `webui/vdlu/`): mô-đun WebUI tự cập nhật bằng cách chỉ tải các tệp đã thay đổi (blob định địa chỉ theo nội dung và một `manifest.json` đã ký), thay vì tải lại toàn bộ `.zip`. Hồ sơ **hardened** bắt buộc chữ ký ed25519 và chặn hạ cấp, còn `.zip` đầy đủ vẫn hợp lệ như phương án dự phòng. Ứng dụng `.apk` không bị ảnh hưởng và vẫn đọc trên thiết bị mà không cần bất kỳ quyền nào.

- **Trực tiếp, không cần nạp lại**: bản cập nhật được áp dụng tại chỗ khi bạn mở WebUI hoặc từ tab Cập nhật, và `service.sh` cũng kiểm tra trong nền khi khởi động. Khi không có feed nào truy cập được, nó không làm gì cả.
- **Trạng thái** nằm ở `/data/adb/vdgoogle/vdlu/`, ngoài mô-đun, nên sống sót qua một lần nạp lại.
- **WebUI**: một tab **Cập nhật** với thông báo tiến trình và nút hủy, tự động cập nhật được bật theo mặc định và có thể tắt ở đó.

## Tài liệu

- **[Wiki](https://github.com/VD171/VD-Google/wiki/vi-Home)**: toàn bộ tài liệu, xem được trực tuyến.
- **[Hướng dẫn sử dụng](https://github.com/VD171/VD-Google/wiki/vi-USER-GUIDE)**: mỗi màn hình đọc những gì và mỗi kết quả có ý nghĩa gì.
- **[Kiến trúc](https://github.com/VD171/VD-Google/wiki/vi-ARCHITECTURE)** và **[Cấu trúc tệp](https://github.com/VD171/VD-Google/wiki/vi-FILE-STRUCTURE)**: cách hoạt động và mọi thứ nằm ở đâu.
- **[Quyền riêng tư](https://github.com/VD171/VD-Google/wiki/vi-PRIVACY)**: mọi lần đọc đều qua root, không thu thập dữ liệu sử dụng, không gì bạn thấy rời khỏi thiết bị.
- **[Các tệp nhị phân đi kèm](https://github.com/VD171/VD-Google/wiki/vi-BINARIES)**: nguồn gốc và SHA-256 của mọi tệp nhị phân đi kèm, để kiểm tra đầy đủ.
- **[Đóng góp](https://github.com/VD171/VD-Google/wiki/vi-CONTRIBUTING)** và **[Bảo mật](https://github.com/VD171/VD-Google/wiki/vi-SECURITY)**.
- **[Nhật ký thay đổi](CHANGELOG.md)** và **[Quy tắc ứng xử](https://github.com/VD171/VD-Google/wiki/vi-CODE_OF_CONDUCT)**.

<!-- /vd-docs -->

## Xem thêm

- **[COPG-VD](https://github.com/VD171/COPG-VD)**: giả mạo dấu vân tay thiết bị toàn cục, trên toàn thiết bị với phạm vi theo từng ứng dụng và một WebUI.
- **[VDBackup](https://github.com/VD171/VD-Backup)**: sao lưu và khôi phục toàn bộ ứng dụng và dữ liệu bằng quyền root, điều khiển hoàn toàn từ một WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: một daemon SSH chạy bằng quyền root độc lập (Dropbear).
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: một trình cài đặt sideload bằng quyền root mượt mà cho APK đơn, hàng loạt và tách, kèm nút bật/tắt trình xác minh Play Protect và giả mạo nguồn cài đặt.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: trình gỡ lỗi phương thức trên thiết bị, đọc mỗi mục bằng mọi phương thức có thể đọc nó rồi so sánh cạnh nhau.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: một engine tự cập nhật tăng dần, không cần flash, được nhúng vào các mô-đun KernelSU, APatch và Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: ngôi nhà và danh mục của hệ sinh thái Android của VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: một tập dữ liệu dấu vân tay `build.prop` của Pixel (fork của [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: dùng Telegram như một kho lưu trữ đối tượng từ một Go CLI nhỏ gọn.

## Liên hệ

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/VD-Google.4803837/
- **GitHub:** @VD171 https://github.com/VD171

## Giấy phép

**GNU AGPL-3.0-or-later**: xem [LICENSE](LICENSE). Copyleft, bao gồm điều khoản mạng: bất kỳ ai chạy phiên bản đã sửa đổi (kể cả dưới dạng dịch vụ) đều phải cung cấp mã nguồn của nó. Được chọn có chủ đích để giữ cho các fork luôn mở.

## Thương hiệu

VD Google là một dự án độc lập, không chính thức. Dự án không liên kết, không được chứng thực hay tài trợ bởi Google LLC. "Google", "Google Wallet", "Google Pay", "Google Play", "Play Integrity", "Android" và các tên cùng logo liên quan là thương hiệu của Google LLC. VD Google chỉ đọc những gì đã có sẵn trên thiết bị của bạn và không gửi bất cứ thứ gì đi đâu.

## Thẻ

`android` `privacy` `security` `rcs` `google-wallet` `play-integrity` `attestation` `nfc` `tap-to-pay` `no-telemetry` `root` `kernelsu` `apatch` `magisk` `on-device` `kotlin` `jetpack-compose` `material3` `vdgoogle`

---

📣 **Tham gia kênh để nhận cập nhật:** @Priv8_VD https://t.me/Priv8_VD
