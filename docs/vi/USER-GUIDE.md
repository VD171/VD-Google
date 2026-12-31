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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · Tiếng Việt · [中文](../zh/USER-GUIDE.md)

---

# Hướng dẫn sử dụng VD Google

Một hướng dẫn thân thiện, đầy đủ về VD Google: nó hiển thị gì, mỗi dòng có nghĩa gì, và cách
đọc thiết bị của bạn một cách trung thực. VD Google đọc trạng thái của RCS, Google Wallet / Google Pay và
các chứng thực Play Integrity mà các ứng dụng yêu cầu, và giải thích mỗi mục bằng lời lẽ giản
dị. Nó chỉ đọc trên thiết bị của bạn, và nó không bao giờ thay đổi bất cứ điều gì trừ khi bạn yêu cầu.

## Mục lục

- [1. VD Google là gì](#1-vd-google-là-gì)
- [2. VD Google không phải là gì](#2-vd-google-không-phải-là-gì)
- [3. Yêu cầu](#3-yêu-cầu)
- [4. App hay WebUI](#4-app-hay-webui)
- [5. Cài đặt và lần chạy đầu tiên](#5-cài-đặt-và-lần-chạy-đầu-tiên)
- [6. Các tab](#6-các-tab)
  - [6.1 Giới thiệu](#61-giới-thiệu)
  - [6.2 RCS](#62-rcs)
  - [6.3 Ví](#63-ví)
  - [6.4 DroidGuard](#64-droidguard)
  - [6.5 Chứng thực](#65-chứng-thực)
  - [6.6 Cập nhật](#66-cập-nhật)
- [7. Xuất báo cáo của bạn](#7-xuất-báo-cáo-của-bạn)
- [8. Các hành động thay đổi trạng thái](#8-các-hành-động-thay-đổi-trạng-thái)
- [9. Ngôn ngữ và giao diện](#9-ngôn-ngữ-và-giao-diện)
- [10. Câu hỏi thường gặp](#10-câu-hỏi-thường-gặp)

## 1. VD Google là gì

VD Google là một trình đọc. Nó xem những gì chính các ứng dụng của Google đã lưu trên thiết
bị của bạn về ba thứ, và nó giải thích từng thứ để bạn thực sự hiểu nó:

- **RCS**: liệu trò chuyện hiện đại có thực sự hoạt động trên đường dây của bạn không, bạn
  có thể trò chuyện với ai, và liệu Gemini trong Google Messages đã sẵn sàng chưa.
- **Google Wallet / Google Pay**: bạn có ứng dụng thanh toán nào và liệu thiết bị của bạn đã
  được thiết lập, chứng thực và đưa vào danh sách cho phép thanh toán không tiếp xúc hay chưa.
- **Các chứng thực Play Integrity**: những ứng dụng nào đã yêu cầu Android chứng minh thiết
  bị của bạn là chính hãng, và liệu Google hiện có chứng nhận điều đó không.

Mọi thứ được đọc cục bộ, thông qua root, và được hiển thị kèm một lời giải thích. Không giá
trị nào bị bịa ra: khi thiết bị không giữ câu trả lời, VD Google nói "Không rõ" thay vì đoán.

## 2. VD Google không phải là gì

**VD Google không phải là một trình kiểm tra tính toàn vẹn (integrity checker).** Nó không
chạy hay báo cáo bất kỳ phán quyết basic / device / strong nào. Kết quả đó chỉ tồn tại bên
trong token được mã hóa mà một ứng dụng gửi tới máy chủ của chính nó, và không bao giờ được
lưu trên thiết bị, nên không trình đọc trung thực nào có thể hiển thị nó. Những công cụ tuyên
bố hiển thị "phán quyết Play Integrity" của bạn một cách cục bộ đang cho bạn thấy một phỏng
đoán được lưu đệm hoặc một yêu cầu do chính chúng tạo ra, không phải câu trả lời thật.

VD Google cũng không giả mạo, ẩn giấu hay bịa đặt bất cứ điều gì. Nó đọc sự thật. Nếu một giá
trị trông sai đối với bạn, mục tiêu của hướng dẫn này là giải thích vì sao sự thật lại trông
như vậy.

## 3. Yêu cầu

- **Android 8.0 (API 26) trở lên.**
- **Root.** Dữ liệu mà VD Google đọc nằm ở những vùng được bảo vệ, chỉ-dành-cho-hệ-thống của
  Android, chỉ có thể tiếp cận bằng root. Mọi giải pháp root hiện đại đều hoạt động: KernelSU,
  KernelSU Next, APatch hoặc Magisk.
- **Không thu thập dữ liệu.** Ứng dụng không khai báo quyền nào cả. WebUI chỉ truy cập mạng để tải về các bản cập nhật có chữ ký của chính nó và, trên thiết bị không có `curl`, một bản sao có chữ ký của công cụ đó, không bao giờ để gửi dữ liệu của bạn.

## 4. App hay WebUI

VD Google đến theo hai cách, và chúng hiển thị chính xác cùng một thông tin:

- **Ứng dụng (APK).** Một ứng dụng Android bình thường mà bạn cài và mở. Xin quyền root lần
  đầu, giống như bất kỳ ứng dụng root nào.
- **Module WebUI (ZIP).** Nạp (flash) nó trong trình quản lý root của bạn (KernelSU, APatch
  hoặc Magisk) và mở nó từ đó. Không có gì được cài như một ứng dụng, nó chạy bên trong WebUI
  của trình quản lý root của bạn.

Chọn cái bạn thích hơn. Các màn hình, cách diễn đạt và báo cáo xuất ra là giống hệt nhau giữa
hai bên. Module WebUI thêm một màn hình mà ứng dụng không cần: một tab **Cập nhật** giữ cho
chính module luôn mới (ứng dụng được cập nhật như bất kỳ ứng dụng đã cài nào). Xem
[6.6 Cập nhật](#66-cập-nhật).

## 5. Cài đặt và lần chạy đầu tiên

**Ứng dụng:** cài APK và mở nó. Lần đầu tiên, cấp quyền root khi trình quản lý root của bạn
hỏi. Nếu bạn từ chối hoặc bỏ qua root, VD Google hiển thị một màn hình giải thích vì sao cần
root và đề nghị thử lại.

**WebUI:** nạp (flash) tệp ZIP như một module trong trình quản lý root của bạn, rồi mở WebUI
của module từ trình quản lý. Mỗi tab đọc dữ liệu của mình khi bạn mở tab đó.

Trong ứng dụng, bạn có thể chọn ngôn ngữ ở lần mở đầu tiên và đổi nó sau từ biểu tượng bánh răng ở trên cùng. WebUI theo ngôn ngữ hệ thống của bạn, và bạn có thể đổi nó trong tab Giới thiệu của WebUI.

## 6. Các tab

Có năm tab để đọc, nằm dọc dưới cùng trong ứng dụng và dọc trên cùng trong WebUI: Giới thiệu, DroidGuard, RCS, Ví và Chứng thực. Giới thiệu mở trước. Module WebUI thêm một tab thứ sáu, Cập nhật, để tự cập nhật chính nó.

### 6.1 Giới thiệu

Ứng dụng là gì, lời hứa về quyền riêng tư, phiên bản, và các liên kết. Hãy đọc phần quyền
riêng tư một lần: nó là toàn bộ mục đích của ứng dụng.

### 6.2 RCS

Đây là tab phong phú nhất. Dấu thời gian luôn được hiển thị theo múi giờ của thiết bị bạn, có
ghi nhãn múi giờ.

- **Kết nối**: dòng duy nhất nói lên sự thật. Nó được tính từ cấu hình trò chuyện thực và
  engine cấp phép, nên nó nói Đã kết nối khi RCS thực sự đang hoạt động trên đường dây của
  bạn, ngay cả trên Android mới hơn nơi các cờ cũ nói dối. **Khi còn nghi ngờ, hãy tin dòng
  này.**
- **Nhà mạng**: nhà mạng di động cho đường dây của bạn (tên và MCC/MNC), lấy từ SIM dữ liệu
  của bạn trên điện thoại hai SIM.
- **Cờ khả dụng (đã lưu trong bộ nhớ đệm)**: một cờ được lưu đệm mà ứng dụng nhắn tin giữ cho chính số
  của bạn. Nó có thể vẫn lỗi thời sau khi RCS đã hoạt động, nên một "Không" ở đây không có
  nghĩa là RCS đã tắt. Hãy tin dòng Kết nối ở trên.
- **Số RCS của bạn**: số được đăng ký cho RCS, mặc định được che. Chạm vào biểu tượng con
  mắt (**Hiện** trong WebUI) để xem số.
- **Trạng thái cấp phép (đã lưu trong bộ nhớ đệm)** và **Phiên bản cấu hình**: những giá trị nội bộ mà
  ứng dụng nhắn tin giữ. Chúng có thể hiển thị 0 ngay cả khi RCS hoạt động. Xem ghi chú về
  nhà mạng và backend của Google bên dưới.
- **Liên hệ hỗ trợ RCS**: hiện có bao nhiêu liên hệ của bạn được biết là hỗ trợ trò chuyện
  RCS.
- **Cờ tính năng (đã lưu trong bộ nhớ đệm)**: liệu ứng dụng nhắn tin có bật tính năng RCS hay không. Cờ này được lưu đệm, nên nó có thể trễ.
- **Quyền của nhà mạng**, **Hiện diện (UCE)**, **Có dịch vụ IMS**:
  những thứ này mô tả đường RCS của *nhà mạng* (mạng IMS của nhà khai thác). Một "Không"
  ở đây là bình thường khi RCS của bạn chạy qua backend của chính Google thay vì nhà mạng
  của bạn. Xem bên dưới.
- **Gemini**: liệu Gemini trong Google Messages đã sẵn sàng chưa: **Magic Compose** (trợ
  giúp viết của Gemini), **AICore** (engine trên-thiết-bị chạy Gemini Nano), và **Trò chuyện Gemini**, được chuyển qua RCS nên cần RCS đã kết nối.
- **Dấu thời gian**: cấp phép, đồng bộ, tin nhắn cuối, hết hạn token và nhiều hơn nữa.

**RCS nhà mạng với backend của Google.** Có hai cách RCS đến điện thoại của bạn. Một là RCS
của *nhà mạng* qua mạng IMS của họ, cách kia là *backend của chính Google* (Jibe), hoạt động
bên trên (over the top), độc lập với nhà mạng. Nếu RCS của bạn chạy qua backend của Google
(như với hầu hết mọi người) thì các dòng phía-nhà-mạng (quyền của nhà mạng, hiện diện/UCE,
dịch vụ IMS, phiên bản cấu hình) thực sự là "Không" hay "0", và điều đó là đúng, không phải
một bộ nhớ đệm cũ. RCS của bạn có thể đã hoạt động theo cách này trong nhiều năm. Dòng Kết
nối là thứ cho bạn biết nó đang hoạt động.

### 6.3 Ví

- **Thiết bị đã chứng thực**: liệu Google có đánh giá thiết bị này là chính hãng và đủ an
  toàn để giữ thẻ thanh toán hay không. Đó là kết quả cuối cùng mà Google đã lưu trên thiết
  bị này, nên nó có thể trễ hơn ứng dụng Wallet cho đến khi Google kiểm tra lại. Nếu kết quả
  đã lưu bị thiếu, VD Google hiển thị **Không rõ** thay vì một "Không" gây hiểu lầm.
- **Kiểm tra gần nhất**: khi nào lần kiểm tra bảo mật đó hoàn tất gần nhất.
- **Đã cài Google Ví**, **Đã cài Google Pay**: bạn có ứng dụng thanh toán nào. Google
  phân chia thanh toán giữa Google Wallet và Google Pay theo quốc gia, nên bạn có thể có cái này, cái kia, hoặc cả hai.
- **Google Pay bị chặn**: lý do Google Pay đã lưu khi chặn thiết bị này. `ROOTED_DEVICE`
  nghĩa là ứng dụng coi thiết bị đã được root. Dấu "-" nghĩa là không có lệnh chặn nào được
  lưu, không phải là thiết bị đã được chấp thuận.
- **Google Pay bị chặn lúc**: Thời điểm Google Pay lưu lệnh chặn. Ứng dụng có thể quay thẳng lại màn hình chặn mà không kiểm tra lại, nên một cách khắc phục sau đó có thể không thấy tác dụng. Xóa dữ liệu của Google Pay sẽ khiến ứng dụng kiểm tra lại, nhưng bạn sẽ bị đăng xuất khỏi ứng dụng. Kiểm tra này tách biệt với kiểm tra của Wallet: thiết bị có thể đã được chứng thực mà vẫn bị chặn.
- **Ví truy cập nhanh**: liệu lối tắt ví của chính Android, cái nằm trên màn hình khóa và trong menu nguồn, có mặt hay không. Nó tách biệt với hai ứng dụng ở trên.
- **Được cho phép thanh toán**: liệu Google hiện có cho phép thiết bị này
  thêm hoặc dùng thẻ thanh toán hay không, kèm số lượng ứng dụng đã hỏi và được cho phép. Nó
  được suy ra từ các phán quyết thanh toán theo từng ứng dụng mà Google đã lưu đệm trên
  thiết bị này, nên nó là **Không rõ** cho đến khi một ứng dụng hỏi.
- **Phần cứng NFC**, **Dịch vụ Ví**, **Chạm để thanh toán**, **Khóa màn hình được chấp
  nhận**, **Đã từng thêm thẻ**: những mảnh ghép làm cho thanh toán không tiếp xúc trở nên khả thi.

### 6.4 DroidGuard

- **Được Play Protect chứng nhận**: liệu Google Play có nhận diện thiết bị của bạn là đã
  chứng nhận hay không (chứng nhận được hiển thị trong Play Store).
- **Bộ nhớ đệm chứng thực**: các chứng thực Play Integrity và DroidGuard mà thiết bị của bạn
  đã lưu đệm, mỗi cái kèm thời điểm hết hạn.

### 6.5 Chứng thực

Lịch sử những ứng dụng nào đã yêu cầu Play Integrity trên thiết bị của bạn: biểu tượng, tên,
lần hỏi gần nhất, và số yêu cầu chúng đã gửi trong cửa sổ hiện tại. Điều này cho phép bạn biết liệu một ứng dụng nhất định có
kiểm tra tính toàn vẹn hay không. Dùng ô tìm kiếm để lọc theo tên ứng dụng hoặc gói
(package).

### 6.6 Cập nhật

*Chỉ dành cho module WebUI.* VD Google giữ cho module luôn mới từ tab Cập nhật của nó. Nó
kiểm tra xem có phiên bản đã ký mới hay không và áp dụng tại chỗ, theo từng phần, chỉ tải về
những tập tin đã thay đổi và hiển thị tiến trình mà bạn có thể hủy. Cập nhật tự động được bật theo mặc định: module kiểm tra khi thiết bị khởi động và khi bạn mở WebUI, rồi áp dụng những gì tìm thấy. Bạn có thể tắt từng mục trong tab này. Đây là phần duy nhất của VD Google dùng mạng, và nó chỉ nhận các bản cập nhật đã ký
của chính nó (và, trên thiết bị không có `curl`, một bản sao đã ký của công cụ tải xuống đó), không bao giờ gửi bất cứ điều gì về bạn. Ứng dụng (APK) không có tab như vậy, nên
bạn cập nhật nó như bất kỳ ứng dụng đã cài nào.

## 7. Xuất báo cáo của bạn

Việc xuất ghi một báo cáo **JSON** với trạng thái thiết bị, RCS và Wallet của bạn, bao gồm kết quả chứng thực của Wallet. Các ứng dụng trong tab Chứng thực và chứng nhận Play Protect không có trong đó. Trong ứng dụng, biểu tượng lưu ghi nó vào một tệp bạn chọn và biểu tượng chia sẻ gửi nó sang một ứng dụng khác. Trong WebUI, biểu tượng xuất lưu nó vào `Download/VDGoogle/`. Báo cáo **không chứa số điện thoại, thông tin xác thực hay nội dung cá nhân nào**: nó được làm sạch trước khi được
ghi. Nó cũng bao gồm một phần **chẩn đoán** (tên lược đồ, số đếm, phiên bản và các cờ tính năng RCS, không
bao giờ là dữ liệu của bạn) giúp khắc phục những vấn đề riêng của từng thiết bị. Ứng dụng và
WebUI ghi cùng một báo cáo.

## 8. Các hành động thay đổi trạng thái

VD Google hầu như chỉ-đọc, nhưng nó có thể thực hiện một **hành động làm sạch**: xóa kết quả
chứng thực được lưu đệm của Google Wallet / Google Pay, điều này cho phép một lần kiểm tra lại trong tương
lai bắt đầu lại từ đầu. Dịch vụ Google Play khởi động lại trong chốc lát khi hành động này chạy. Mọi hành động thay đổi trạng thái đều yêu cầu bạn xác nhận trước, và
được ghi vào một nhật ký JSON cục bộ trên thiết bị. Không có gì rời khỏi điện thoại của bạn.

## 9. Ngôn ngữ và giao diện

VD Google nói 22 ngôn ngữ. Trong ứng dụng, hãy chọn ngôn ngữ của bạn ở lần chạy đầu, hoặc đổi nó bất cứ lúc nào từ biểu tượng bánh răng (cũng có sẵn trên màn hình báo root bị từ chối). Trong WebUI, hãy đổi nó trong tab Giới thiệu, nơi cũng có một thanh trượt tỷ lệ giao diện. Biểu tượng độ sáng chuyển giữa giao diện sáng và tối, và trong WebUI nó còn có thể theo hệ thống.

## 10. Câu hỏi thường gặp

**RCS nói Đã kết nối nhưng vài dòng nói Không hoặc 0. Vì sao?** Vì RCS của bạn chạy qua
backend của chính Google, không phải nhà mạng của bạn. Các dòng phía-nhà-mạng đúng là âm. Xem
[6.2 RCS](#62-rcs).

**Thiết bị đã chứng thực nói Không rõ.** Kết quả Wallet được lưu đệm bị thiếu trên thiết bị
của bạn. Điều đó là trung thực: VD Google sẽ không hiển thị một "Không" mà nó không thể
chứng minh.

**Phán quyết Play Integrity của tôi ở đâu?** Nó không nằm trên thiết bị của bạn. Xem [2. VD
Google không phải là gì](#2-vd-google-không-phải-là-gì).

**Nó có hoạt động không cần root không?** Không. Dữ liệu nằm ở những vùng chỉ-dành-cho-hệ-
thống.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
