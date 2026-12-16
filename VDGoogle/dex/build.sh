#!/usr/bin/env bash
# ======================================================================
#  VD GOOGLE  ::  your Google services, read on-device
#  RCS, Google Wallet and Play Integrity attestations, read on-device via root.
#
#  Copyright (C) 2026  VD171
#  SPDX-License-Identifier: AGPL-3.0-or-later
#
#  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
#  modified version, even as a service, and you MUST offer its source.
#
#  Site           : https://vd171.ru
#  Site           : https://vd.priv8.ru
#  Site           : https://vd171.github.io/VD-Modules/
#  Source         : https://github.com/VD171/VD-Google
#  GitHub         : @VD171 https://github.com/VD171
#  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
#  XDA thread     : https://xdaforums.com/t/VD-Google.4803837/
#  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
#  Channel        : @Priv8_VD https://t.me/Priv8_VD
#  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
#  E-mail         : vd.priv8@pm.me
# ======================================================================
#
#  Build the framework helper dex (javac + d8). Arch-independent: one
#  vdgoogle_helper.dex serves every ABI. Output -> webui/etc/vdgoogle_helper.dex.
#  Requires an Android SDK (platform android.jar + build-tools/d8) and a JDK.

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-$HOME/Android/Sdk}}"
AJ="$(ls -d "$SDK"/platforms/android-*/android.jar 2>/dev/null | sort -V | tail -1)"
D8="$(ls -d "$SDK"/build-tools/*/d8 2>/dev/null | sort -V | tail -1)"
[ -f "$AJ" ] || { echo "android.jar not found under $SDK/platforms" >&2; exit 1; }
[ -x "$D8" ] || { echo "d8 not found under $SDK/build-tools" >&2; exit 1; }

OUT="$ROOT/dex/out"; rm -rf "$OUT"; mkdir -p "$OUT" "$ROOT/webui/etc"
# shellcheck disable=SC2046
javac --release 11 -cp "$AJ" -d "$OUT" $(find "$ROOT/dex/src" -name '*.java')
# shellcheck disable=SC2046
"$D8" --min-api 26 --lib "$AJ" --output "$ROOT/dex" $(find "$OUT" -name '*.class')
mv "$ROOT/dex/classes.dex" "$ROOT/webui/etc/vdgoogle_helper.dex"
rm -rf "$OUT"
echo "built webui/etc/vdgoogle_helper.dex ($(wc -c < "$ROOT/webui/etc/vdgoogle_helper.dex") bytes)"
