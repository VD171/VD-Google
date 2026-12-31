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

> **Languages:** [English](../PRIVACY.md) · [العربية](../ar/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Español](../es/PRIVACY.md) · [فارسی](../fa/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [हिन्दी](../hi/PRIVACY.md) · [Bahasa Indonesia](../id/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [日本語](../ja/PRIVACY.md) · [한국어](../ko/PRIVACY.md) · [Nederlands](../nl/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Svenska](../sv/PRIVACY.md) · [ไทย](../th/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · Tiếng Việt · [中文](../zh/PRIVACY.md)

---

# Quyền riêng tư

Quyền riêng tư không phải là một tính năng của VD Google: nó là toàn bộ mục đích. Trang này
nêu chính xác những gì ứng dụng làm và không làm với dữ liệu của bạn, bằng những lời lẽ rõ
ràng mà bạn có thể xác minh.

## Lời hứa

- **Không có quyền internet nào được cấp.** Manifest của ứng dụng không khai báo quyền nào cả:
  không internet, không lưu trữ, không liên hệ, không gì cả. Chẳng có gì để cho phép.
- **Không gì bạn đọc được lưu, gửi hay truyền** ra ngoài thiết bị của bạn. Mô-đun WebUI có thể tải về các bản cập nhật có chữ ký của chính nó và, trên thiết bị không có `curl`, một bản sao có chữ ký của công cụ tải xuống đó, nhưng không gửi bất cứ điều gì về bạn.
- Mọi thao tác đọc diễn ra **cục bộ, thông qua root**, và ở lại trên thiết bị.

## Vì sao nó cần root thay vì các quyền

Trạng thái RCS, Wallet và chứng thực mà VD Google giải thích nằm ở những vùng được bảo vệ,
chỉ-dành-cho-hệ-thống của Android mà các ứng dụng thông thường không thể thấy. VD Google đọc
chúng bằng root thay vì bằng cách xin bạn những quyền rộng. Root là lối vào hẹp, có thể kiểm
toán, một đống quyền thời gian chạy sẽ là lối vào rộng, dễ rò rỉ. Ứng dụng chọn lối hẹp.

## Bản xuất đã được làm sạch

Khi bạn xuất một báo cáo, VD Google làm sạch nó trước khi ghi:

- **Không bao giờ bao gồm:** số điện thoại của bạn, bất kỳ thông tin xác thực, cookie hay
  token nào, nội dung tin nhắn, tên liên hệ, hay các khối dữ liệu khả năng (capability blob)
  thô.
- **Loại bỏ hoặc che đi:** những khóa và giá trị trông giống bí mật bị bỏ ra ngoài, còn những chuỗi chữ số dài được thay bằng một chỗ giữ chỗ (placeholder).
- **Phần chẩn đoán** chỉ chứa cấu trúc (tên lược đồ, số đếm, kích thước, phiên bản, các cờ tính năng RCS). Bất
  kỳ dấu vân tay theo-danh-tính nào tình cờ xuất hiện bên trong một tên đều bị thu gọn đi.

Báo cáo là của bạn. Ứng dụng ghi nó ở nơi bạn chọn, WebUI ghi nó vào thư mục Tải xuống của bạn, nó chỉ được chia sẻ nếu bạn chia sẻ nó, và
nó không chứa gì nhận diện bạn.

## Các hành động là tường minh và được ghi nhật ký

VD Google có thể xóa kết quả chứng thực được lưu đệm của Google Wallet / Google Pay để một lần kiểm tra
lại trong tương lai bắt đầu lại từ đầu, việc này khởi động lại Dịch vụ Google Play trong chốc lát. Bất kỳ hành động nào thay đổi trạng thái:

1. yêu cầu bạn xác nhận trước, và
2. được ghi vào một nhật ký JSON cục bộ trên thiết bị.

Không có hành động nào như vậy từng chạm tới mạng, và không gì nó làm rời khỏi điện thoại của bạn.

## Tự xác minh

Bạn không phải tin điều nào trong số này một cách mù quáng:

- Mã nguồn là công khai: <https://github.com/VD171/VD-Google>.
- Manifest nằm trong mã nguồn, hãy xác nhận rằng nó không khai báo quyền nào.
- Content-Security-Policy của WebUI nằm trong mã nguồn, hãy xác nhận rằng nó chỉ cho phép nguồn gốc của luồng cập nhật và chặn mọi nguồn khác.
- Các tệp nhị phân đi kèm được ghi lại cùng tổng kiểm trong [Tệp nhị phân đi
  kèm](BINARIES.md).

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
