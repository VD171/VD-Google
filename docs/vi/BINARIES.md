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

> **Languages:** [English](../BINARIES.md) · [العربية](../ar/BINARIES.md) · [Čeština](../cs/BINARIES.md) · [Deutsch](../de/BINARIES.md) · [Español](../es/BINARIES.md) · [فارسی](../fa/BINARIES.md) · [Français](../fr/BINARIES.md) · [हिन्दी](../hi/BINARIES.md) · [Bahasa Indonesia](../id/BINARIES.md) · [Italiano](../it/BINARIES.md) · [日本語](../ja/BINARIES.md) · [한국어](../ko/BINARIES.md) · [Nederlands](../nl/BINARIES.md) · [Polski](../pl/BINARIES.md) · [Português](../pt/BINARIES.md) · [Русский](../ru/BINARIES.md) · [Svenska](../sv/BINARIES.md) · [ไทย](../th/BINARIES.md) · [Türkçe](../tr/BINARIES.md) · [Українська](../uk/BINARIES.md) · Tiếng Việt · [中文](../zh/BINARIES.md)

---

# Tệp nhị phân đi kèm: nguồn gốc và kiểm toán

VD Google cam kết rằng không có gì mờ ám đi kèm bên trong nó. Nó chạy với quyền root và đọc
trạng thái riêng tư nhất của bạn, nên bạn phải có thể thấy chính xác nó mang theo những gì.
Trang này liệt kê mọi công cụ gốc mà ứng dụng và module đi kèm, mỗi công cụ đến từ đâu, và
cách xác minh nó.

## Nguyên tắc

VD Google đi kèm hai công cụ gốc, cả hai đều được biên dịch từ mã nguồn. Cả ứng dụng lẫn
module WebUI đều mang theo một lệnh `sqlite3`, điều này cần thiết vì SQLite của chính
framework Android thất bại khi mở cơ sở dữ liệu của ứng dụng khác trên một số ROM của nhà
sản xuất, điều này sẽ khiến VD Google không đọc được gì trên những thiết bị đó (xem
[Kiến trúc](ARCHITECTURE.md) để biết vì sao). Module WebUI còn mang theo `ed25519-mini`, một
trình xác minh chữ ký nhỏ xíu mà hệ thống con tự cập nhật chạy để kiểm tra rằng mọi bản cập
nhật nó lấy về đều được ký bằng khóa dự án trước khi được áp dụng.

- **Được biên dịch từ mã nguồn, không bao giờ từ một thiết bị.** Cả hai công cụ đều được
  dựng từ mã nguồn chính thức (phạm vi công cộng) của chúng bằng Android NDK, không bao giờ
  được sao chép ra từ một điện thoại và không bao giờ được đi kèm dưới dạng một gói dựng
  sẵn. `sqlite3` chỉ được liên kết với thư viện C của chính Android, nên nó không mang theo
  thư viện đi kèm nào của riêng mình.
- **Cùng những byte ở mọi nơi.** `sqlite3` giống hệt nhau đi kèm trong ứng dụng (dưới
  `assets/bin/`) và trong module WebUI (dưới `bin/`), nên cả hai đều đọc qua một engine và
  nhất trí.
- **Tổng kiểm chính là danh tính.** Dù một bản sao nằm ở đường dẫn nào, nó chỉ là công cụ
  thật nếu SHA-256 của nó khớp với giá trị được ghi lại.
- **Một dấu vết kiểm toán được ghi lại.** Mỗi thư mục ABI mang theo một `PROVENANCE.json`
  ghi lại nguồn (phiên bản, URL, SHA-256), các cờ biên dịch, chuỗi công cụ, và SHA-256 của
  tệp nhị phân được đi kèm. Không có gì được đi kèm mà không có một mục bạn có thể kiểm tra.

## Nguồn gốc

`.github/scripts/build_bin.sh` dựng `sqlite3` qua ba bước:

1. Nó tải về **bản amalgamation SQLite** chính thức từ `sqlite.org`, một tệp `sqlite3.c` duy nhất thuộc phạm vi công cộng, được ghim và xác minh với một SHA-256 đã ghi lại.
2. Nó biên dịch tệp đó cho từng ABI bằng Android NDK (`clang`, API 26) thành shell dòng lệnh `sqlite3`, bỏ ra ngoài các tính năng shell tương tác (`readline`, `ncurses`), vì VD Google luôn chỉ chạy nó theo kiểu không tương tác.
3. Nó strip từng tệp nhị phân và ghi `PROVENANCE.json` của tệp đó.

Vì nó được dựng với thư viện C của chính Android (`bionic`) và không gì khác, tệp nhị phân là
tự chứa: không có bao đóng thư viện chia sẻ nào để đi kèm và không có `LD_LIBRARY_PATH` nào
để đặt. Các tính năng duy nhất được biên dịch vào là engine truy vấn tiêu chuẩn, cùng FTS5,
R*Tree, các hàm toán học và bảng `dbstat`. Việc nạp phần mở rộng bên ngoài bị vô hiệu hóa.

## Các tệp

Shell dòng lệnh **SQLite** từ thượng nguồn, được dựng từ **bản amalgamation SQLite 3.55.0**.
Một tệp nhị phân tự chứa cho mỗi ABI, không có thư viện đi kèm. Mỗi tệp nhị phân, cùng
SHA-256 và kích thước của nó:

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

Cùng những tổng kiểm đó được ghi lại trong mỗi `bin/<abi>/PROVENANCE.json`, được đi kèm ngay
cạnh tệp nhị phân.

## Trình xác minh cập nhật

Module WebUI cũng đi kèm `ed25519-mini`, một tệp nhị phân nhỏ cho mỗi ABI, dưới
`webui/vdlu/verify/<abi>/`. Đây là trình xác minh mà hệ thống con tự cập nhật chạy để kiểm
tra chữ ký Ed25519 trên mọi bản cập nhật trước khi áp dụng nó. Không có gì được cài đặt mà
khóa dự án không ký. Giống như `sqlite3`, nó được dựng từ mã nguồn (TweetNaCl 20140427,
phạm vi công cộng) bằng Android NDK, và mỗi thư mục ABI mang theo `PROVENANCE.json` riêng
của nó (URL nguồn, phiên bản, cờ dựng, chuỗi công cụ, SHA-256). Mã nguồn và tập lệnh dựng của nó nằm trong kho [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate).

Mọi trình xác minh được đi kèm, cùng SHA-256 và kích thước của nó:

```
e1162dab26b6cfb6dfe5dd144ef7d03c767c22b9ed97bbaedcf502bdb9e0cf30  arm64-v8a/ed25519-mini  (18120 bytes)
0ad2c891553f9e340544a4a16dd44af8b67dde02c030a29c457708c75d44a608  armeabi-v7a/ed25519-mini  (25304 bytes)
4d7a1455c8b3380283dd19e627c3480dca195a5be94b3899b50bf1d4fb9f47bb  x86/ed25519-mini  (25832 bytes)
b6e0cc5cdc3ba1b696721715470a3a7b49fcc9af897a679df891a288d745a42d  x86_64/ed25519-mini  (25232 bytes)
```

## Tự xác minh

Từ một bản checkout của mã nguồn, hãy xác nhận mọi tệp được đi kèm:

```sh
sha256sum VDGoogle/app/src/main/assets/bin/*/sqlite3 VDGoogle/webui/bin/*/sqlite3 \
          VDGoogle/webui/vdlu/verify/*/ed25519-mini
```

Mỗi mã băm phải khớp với danh sách ở trên, và các bản sao `sqlite3` của ứng dụng và WebUI
phải khớp với nhau. Để kiểm toán một công cụ từ đầu đến cuối, hãy lấy lại nguồn đã được ghim
được liệt kê trong `PROVENANCE.json` của nó, xác minh SHA-256 của nó, biên dịch lại nó với
các cờ và chuỗi công cụ đã ghi lại, và so sánh kết quả với tệp nhị phân được đi kèm. Bản dựng `sqlite3` có thể tái tạo: cùng mã nguồn, cùng cờ và cùng bản sửa đổi NDK cho ra cùng các byte, dù dựng trong thư mục nào.

## Tính toàn vẹn khi nạp (flash)

Module WebUI tự kiểm tra chính nó trong khi cài đặt. Mỗi tệp đi kèm đều có một tệp `.sha256`
đồng hành bên cạnh, và `customize.sh` xác minh từng tệp trước khi chạm vào hệ thống. Nếu một tệp bị hỏng hoặc `.zip` bị cắt cụt trong khi truyền, việc nạp sẽ bị hủy kèm một thông báo rõ
ràng thay vì cài đặt một phần tải bị hỏng. Nếu `sha256sum` của thiết bị không
hiểu `-c`, bước kiểm tra này được bỏ qua kèm một thông báo, và `sqlite3` đi kèm vẫn được đối chiếu với SHA-256 đã ghi lại của nó.

## Nó được dùng để làm gì

`sqlite3` được chạy với quyền root, trên một bản sao của cơ sở dữ liệu được tách riêng, hoàn
toàn chỉ để **đọc**. Nó không bao giờ được dùng để ghi vào bất kỳ cơ sở dữ liệu nào của
Google. Công việc duy nhất của nó là để VD Google đọc cùng những giá trị trên mọi thiết bị.
Tệp nhị phân đi kèm duy nhất còn lại là trình xác minh `ed25519-mini` được mô tả ở trên.
Module WebUI còn mang theo `etc/vdgoogle_helper.dex`, một trình trợ giúp nhỏ được biên dịch từ `VDGoogle/dex/` trong kho này khi bản phát hành được dựng, chỉ dùng để hiển thị tên và biểu tượng ứng dụng trong danh sách Chứng thực. Ứng dụng còn mang theo hai thư viện nhỏ được thêm vào khi dựng APK: `libksusu.so`, biên dịch từ `ksusu.c` trong kho này, và `libandroidx.graphics.path.so`, một phần của AndroidX của Google.

Trên thiết bị không có `curl`, module WebUI tải công cụ này từ cùng nguồn gốc cập nhật vào lần đầu tiên nó kiểm tra bản cập nhật. Manifest đã ký và SHA-256 của công cụ được xác minh trước khi sử dụng, và công cụ được giữ trong `/data/adb/vdgoogle/vdlu/tools/`.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
