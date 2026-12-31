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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · Tiếng Việt · [中文](../zh/ARCHITECTURE.md)

---

# Kiến trúc

VD Google được xây dựng như thế nào và vì sao. Trang này giải thích thiết kế và các nguyên
tắc. Nó không liệt kê chính xác những tập tin, bảng hay truy vấn mà mỗi phần đọc sử dụng.
Điều đó chỉ tồn tại trong mã nguồn, một cách có chủ đích, để ứng dụng và tài liệu không bao
giờ trôi dạt thành một hướng dẫn cho người muốn giả mạo chính những giá trị đó.

## Mục tiêu thiết kế

1. **Đọc sự thật.** Hiển thị những gì chính các ứng dụng của Google đã ghi lại, giải thích
   nó, và không bao giờ bịa ra một giá trị. Khi thiết bị không giữ câu trả lời, hãy nói
   Không rõ.
2. **Không thu thập dữ liệu.** Ứng dụng không khai báo bất kỳ quyền nào, và không gì bạn đọc từng được gửi đi đâu cả. Mô-đun WebUI chỉ truy cập mạng để tải về các bản cập nhật có chữ ký của chính nó và, trên thiết bị không có `curl`, một bản sao có chữ ký của công cụ đó. Content-Security-Policy của nó chỉ cho phép nguồn gốc đó và chặn mọi nguồn khác.
3. **Một hành vi, hai bộ mặt.** Ứng dụng và module WebUI được giữ đồng bộ với nhau:
   cùng tín hiệu, cùng cách diễn đạt, cùng báo cáo xuất ra.
4. **Trung thực hơn là tâng bốc.** Một kết quả âm thật sự được hiển thị là âm, một bộ nhớ
   đệm cũ được ghi nhãn là đã lưu đệm, một giá trị thiếu là Không rõ. Việc phát hiện không
   bao giờ bị làm dịu đi để trông đẹp hơn.

## Hai bộ mặt

- **Ứng dụng** được viết bằng Kotlin với Jetpack Compose (Material 3). Nó lấy quyền root qua `RootService` của libsu, được khởi chạy bởi một trình trợ giúp native nhỏ, trình này hỏi thẳng KernelSU và nếu không được thì dùng `su` của trình quản lý root của bạn, và ứng dụng đọc bên trong dịch vụ đặc quyền đó.
- **Module WebUI** là một web root HTML/JS nhỏ được trình quản lý root của bạn (KernelSU,
  APatch hoặc Magisk) phục vụ. Nó thực hiện cùng những thao tác đọc thông qua cầu nối root
  của trình quản lý. Một Content-Security-Policy nghiêm ngặt chỉ cho phép nguồn gốc của luồng cập nhật và chặn mọi nguồn khác, nên trang này không thể gửi dữ liệu của bạn ra ngoài.

Cả hai đều chứa cùng những chuỗi bằng 22 ngôn ngữ, được phản chiếu giữa ứng dụng và WebUI, nên một nhãn đọc lên giống nhau ở cả hai bộ mặt.

## Đọc cơ sở dữ liệu: sqlite3 đi kèm

Một phần trạng thái mà VD Google đọc nằm trong các cơ sở dữ liệu SQLite thuộc về các ứng
dụng của Google. Android đi kèm SQLite của riêng nó, nhưng SQLite của framework không đáng
tin cậy khi mở bản sao cơ sở dữ liệu của một ứng dụng khác được tách riêng ra: trên một số
ROM của nhà sản xuất, nó thất bại với *mọi* cơ sở dữ liệu, không trả về gì cả. Để đọc theo
cùng một cách trên mọi thiết bị, VD Google đi kèm tệp nhị phân `sqlite3` của riêng mình
(arm64, arm32, x86_64 và x86) và chạy truy vấn qua nó với quyền root. Ứng dụng và WebUI dùng tệp nhị phân
giống hệt nhau, nên chúng luôn đọc cùng một engine và cùng một kết quả. Nguồn gốc và tổng
kiểm (checksum) của tệp nhị phân đó được ghi lại trong [Tệp nhị phân đi kèm](BINARIES.md).

Các thao tác đọc sao chép cơ sở dữ liệu ra một bên trước khi mở nó, không bao giờ chạm vào
tệp đang hoạt động, và không bao giờ sao chép chỉ mục bộ nhớ chia sẻ, thứ mà một cơ sở dữ
liệu đang chạy có thể báo là bị lỗi.

## Tín hiệu RCS

Phần khó nhất của việc đọc RCS một cách trung thực là những cờ hiển nhiên lại nói dối. Cờ
"có sẵn" đơn giản, các cờ tính năng và trạng thái cấp phép đều có thể đọc ra âm trên một
đường dây mà RCS đang hoạt động hoàn hảo, vì chúng là bộ nhớ đệm hoặc vì đường dây chạy trên
backend của chính Google (Jibe) thay vì mạng IMS của nhà mạng. VD Google tính một phán quyết
**Kết nối** duy nhất từ cấu hình trò chuyện thực và engine cấp phép, nó vẫn đúng qua các
phiên bản Android và Google Messages, và trình bày những cờ nói dối được ghi nhãn rõ ràng là
đã lưu đệm để chúng cung cấp thông tin mà không gây hiểu lầm. Xem [hướng dẫn sử
dụng](USER-GUIDE.md) để biết mỗi dòng có nghĩa gì.

## Phần xuất

Phần xuất là một ảnh chụp JSON đã được làm sạch. Một bộ làm sạch chạy trước khi bất cứ thứ
gì được ghi: nó loại bỏ các khóa và giá trị trông giống thông tin xác thực, che đi những chuỗi chữ số dài, và không bao giờ phát ra số điện thoại, nội dung tin nhắn, tên liên
hệ hay các khối dữ liệu khả năng (capability blob) thô của bạn. Phần chẩn đoán chỉ chứa tên lược đồ, số đếm, kích thước, phiên bản và các cờ tính năng RCS, và ngay cả ở đó, bất kỳ dấu vân tay
theo-danh-tính nào được nhúng trong một tên đều bị thu gọn đi. Ứng dụng và WebUI tạo ra cùng
một lược đồ.

## Những gì VD Google không bao giờ làm

- Ứng dụng không bao giờ khai báo quyền mạng. WebUI chỉ truy cập mạng để tải về các bản cập nhật có chữ ký của chính nó và, trên thiết bị không có `curl`, một bản sao có chữ ký của công cụ đó, không bao giờ để gửi dữ liệu của bạn.
- Nó không bao giờ bịa đặt, giả mạo hay ẩn giấu một giá trị.
- Nó không bao giờ báo cáo một phán quyết Play Integrity, vì phán quyết đó không nằm trên
  thiết bị.
- Nó chỉ thay đổi trạng thái thông qua một hành động tường minh, đã được xác nhận và được
  ghi nhật ký cục bộ.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
