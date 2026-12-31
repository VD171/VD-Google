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

> **Languages:** [English](../../CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Čeština](../cs/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [فارسی](../fa/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Svenska](../sv/CONTRIBUTING.md) · [ไทย](../th/CONTRIBUTING.md) · [Türkçe](../tr/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · Tiếng Việt · [中文](../zh/CONTRIBUTING.md)

---

# Đóng góp

Cảm ơn bạn đã quan tâm đến VD Google. Mọi đóng góp đều được hoan nghênh: bản dịch, báo cáo
lỗi, tài liệu và mã nguồn.

## Nguyên tắc nền tảng

- **VD Google đọc sự thật và không bao giờ giả mạo bất cứ điều gì.** Các đóng góp phải giữ
  nguyên điều đó. Một kết quả âm thật sự vẫn là âm, một bộ nhớ đệm cũ được ghi nhãn là đã lưu
  đệm, một giá trị thiếu là Không rõ. Đừng làm dịu một kết quả đọc để nó trông đẹp hơn.
- **Quyền riêng tư là tuyệt đối.** Ứng dụng không khai báo quyền nào và chỉ đọc trên thiết bị.
  WebUI chạm tới mạng chỉ vì một việc duy nhất, là lấy các bản cập nhật đã được ký của chính
  nó và, trên thiết bị không có `curl`, một bản sao có chữ ký của công cụ đó. Hãy giữ nguyên như vậy: không bao giờ thêm
  một quyền cho ứng dụng, không bao giờ thêm đo lường từ xa, và không bao giờ gửi bất cứ điều
  gì về người dùng ra khỏi thiết bị.
- **Ứng dụng và WebUI là giống hệt nhau.** Bất kỳ thay đổi nào về nội dung hiển thị, hoặc về
  báo cáo xuất ra, đều phải có mặt ở cả hai, với cùng cách diễn đạt. Chúng không bao giờ được
  phép trôi dạt.
- **Nhãn nằm ở cả hai nơi, bằng 22 ngôn ngữ.** Mọi chuỗi hiển thị cho người dùng đều
  được định nghĩa cho ứng dụng (`res/values*/strings.xml`) và WebUI (`webroot/lang/`). Nếu
  bạn thêm hoặc đổi một nhãn, hãy cập nhật tất cả các ngôn ngữ.

## Bản dịch

Bản dịch là đóng góp dễ nhất và giá trị nhất. Readme được dịch theo từng ngôn ngữ
(`README.<lang>.md`), các chuỗi của ứng dụng và WebUI theo từng ngôn ngữ, và tài liệu này
dưới `docs/<lang>/`. Hãy giữ thuật ngữ nhất quán trong một ngôn ngữ, khớp với giọng điệu hiện
có, và không bao giờ dịch máy một thuật ngữ kỹ thuật mà bạn không chắc chắn.

## Báo cáo lỗi

Mở một issue với kiểu máy thiết bị, phiên bản Android, và (nếu đó là về một kết quả đọc)
một **bản xuất** (nó không chứa dữ liệu cá nhân). Phần chẩn đoán của bản xuất được xây dựng
đúng cho mục đích này.

## Mã nguồn

- Dựng bản release, không bao giờ debug. Kiểm thử trên một thiết bị đã root thật.
- Giữ bình luận ra khỏi mã, tên gọi giải thích ý định. Tiêu đề duy nhất là banner giấy phép ở
  đầu mỗi tệp nguồn.
- Khớp với phong cách hiện có và giữ các thay đổi tập trung.

## Giấy phép

Bằng việc đóng góp, bạn đồng ý rằng đóng góp của bạn được cấp phép theo giấy phép của dự án,
**GNU AGPL-3.0-or-later**.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
