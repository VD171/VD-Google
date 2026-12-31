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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · Tiếng Việt · [中文](../zh/FILE-STRUCTURE.md)

---

# Cấu trúc tệp

Cách kho mã VD Google được bố trí, để bạn có thể tìm đường trong mã nguồn.

```
VD-Google/
├── README.md, README.<lang>.md       # readme, trong 22 ngôn ngữ
├── LICENSE                           # GNU AGPL-3.0-or-later
├── CHANGELOG.md                      # ghi chú phát hành hướng tới người dùng
├── CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md   # quản trị (tiếng Anh là bản chuẩn)
├── images/                           # logo và hình ảnh quảng bá
├── docs/                             # tài liệu này (nguồn của wiki)
│   ├── USER-GUIDE.md, ARCHITECTURE.md, PRIVACY.md, BINARIES.md, FILE-STRUCTURE.md, AI-AGENTS.md
│   ├── screenshots/<lang>/           # ảnh chụp màn hình của ứng dụng, theo ngôn ngữ
│   └── <lang>/                       # cùng tài liệu đó trong mỗi ngôn ngữ
├── tools/                            # gen-update-json.sh, tập lệnh ghi update.json
├── .github/                          # các quy trình CI, phát hành và wiki-sync
│   ├── workflows/
│   └── scripts/                      # gen_wiki.sh, build_bin.sh, kiểm tra nguồn gốc
└── VDGoogle/                         # dự án Gradle
    ├── app/                          # ứng dụng Android
    │   └── src/main/
    │       ├── java/ru/vd171/vdgoogle/
    │       │   ├── MainActivity.kt, VDGoogleApp.kt
    │       │   ├── data/             # các trình đọc và mô hình dữ liệu của chúng
    │       │   ├── ui/               # màn hình Compose và view model
    │       │   ├── root/             # cầu nối libsu RootService
    │       │   └── util/             # xuất, định dạng, nhật ký hành động
    │       ├── cpp/                  # ksusu.c, trình trợ giúp root-exec (được dựng thành một .so)
    │       ├── aidl/                 # giao diện IPC RootService
    │       ├── res/                  # biểu tượng, chủ đề và chuỗi 22 ngôn ngữ
    │       └── assets/bin/           # sqlite3 đi kèm (xem BINARIES.md)
    ├── dex/                          # mã nguồn của dex trợ giúp cho WebUI
    └── webui/                        # mô-đun WebUI
        ├── module.prop, customize.sh, service.sh, uninstall.sh, update.json, package.sh
        ├── bin/                      # sqlite3 đi kèm, theo ABI
        ├── etc/                      # vdgoogle_helper.dex, trình trợ giúp trên thiết bị (được dựng từ dex/)
        ├── vdlu/                     # hệ thống con tự cập nhật đã ký
        │   ├── update.sh, vdlu-verify, config.default
        │   ├── keyring/              # khóa công khai của dự án
        │   └── verify/<abi>/         # trình xác minh ed25519-mini (xem BINARIES.md)
        └── webroot/                  # WebUI bằng HTML/JS/CSS
            ├── index.html, scripts.js, shell.js, boot.js, ns.js, i18n.js, cs-dropdown.js, vdlu.js
            └── lang/                 # chuỗi 22 ngôn ngữ cho WebUI
```

## Mọi thứ nằm ở đâu

- **Các trình đọc (reader)**: VD Google đọc gì và nó đọc như thế nào, chỉ nằm trong
  `VDGoogle/app/src/main/java/ru/vd171/vdgoogle/data/` (ứng dụng) và
  `VDGoogle/webui/webroot/scripts.js` (WebUI). Hai bên phản chiếu nhau chính xác.
- **Các chuỗi** chứa mọi nhãn bằng 22 ngôn ngữ, thành hai bộ phản chiếu nhau: ứng dụng dưới `res/values*/strings.xml`, WebUI dưới `webroot/lang/`. Một nhãn được đổi ở bộ này thì cũng được đổi ở bộ kia.
- **Tài liệu** nằm trong `docs/`. Nó là nguồn chân lý cho wiki của dự án, wiki được tạo ra từ
  nó (xem `.github/scripts/gen_wiki.sh`).
- **Công cụ đi kèm** (`sqlite3`) nằm trong `assets/bin/` cho ứng dụng và `bin/` cho module,
  và được ghi lại trong [Tệp nhị phân đi kèm](BINARIES.md).

## Kết quả dựng

Các bản dựng release tạo ra APK và tệp ZIP WebUI. Các tạo phẩm dựng (build artifact) không
được commit. Xem readme để biết cách dựng.

## Trạng thái thời gian chạy

Trên thiết bị, module WebUI giữ trạng thái của nó dưới `/data/adb/vdgoogle/`:

- `.job-*`: vùng làm việc tạm thời của một lần đọc chạy nền: đầu ra của nó và các bản sao của một cơ sở dữ liệu, được tách riêng để một truy vấn không bao giờ chạm vào tệp đang hoạt động. Mỗi lần đọc sẽ xóa phần của chính nó, và mọi phần còn sót lại từ một lần chạy bị gián đoạn đều được một lần đọc sau đó dọn sạch. Không có gì ở đây được giữ lại.
- `actions.jsonl`: nhật ký cục bộ của các hành động (việc xóa bộ nhớ đệm của Google Wallet / Google Pay và mỗi lần xuất), mỗi hành động một dòng JSON, giới hạn ở 200 mục gần nhất. Nó không bao giờ rời khỏi thiết bị.
- `vdlu/`: các thiết lập và trạng thái của việc tự cập nhật, cùng với công cụ tải xuống nếu phải tải về. Chúng nằm ngoài module, nên việc cài lại module không đặt lại chúng.

Thay vào đó, ứng dụng giữ cùng những bản sao scratch tồn tại ngắn ngủi đó trong bộ nhớ đệm
riêng của nó, và ghi nhật ký hành động của nó bên trong thư mục tệp riêng của chính nó.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
