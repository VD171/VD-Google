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
set -eu

HERE="$(cd "$(dirname "$0")" && pwd)"
VERSION="$(sed -n 's/^version=//p' "$HERE/module.prop" | head -1)"
OUT_DIR="$(cd "$HERE/../.." && pwd)/dist"
ZIP="$OUT_DIR/VDGoogle-WebUI-${VERSION}.zip"

mkdir -p "$OUT_DIR"
rm -f "$ZIP"

cd "$HERE"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
[ -f etc/vdgoogle_helper.dex ] || bash "$HERE/../dex/build.sh" >/dev/null 2>&1 || echo "::warning::helper dex not built (WebUI app labels/icons fall back to the package id)"
cp -a module.prop customize.sh service.sh uninstall.sh update.json META-INF bin webroot vdlu .vd "$STAGE/"
[ -d etc ] && cp -a etc "$STAGE/" || true
find "$STAGE" -name '.git*' -exec rm -rf {} + 2>/dev/null || true
sed -i "s#\(id=\"ver\">\)[^<]*#\1${VERSION}#" "$STAGE/webroot/index.html"
rm -f "$STAGE/vdlu/RELEASE.md"
BL="$(mktemp -d)"
VCODE="$(sed -n 's/^versionCode=//p' "$HERE/module.prop" | head -1)"
if python3 "$HERE/../../.github/scripts/vdlu-pack" "$STAGE" "$BL" vdgoogle "$VCODE" --version-name "$VERSION" --channel stable >/dev/null 2>&1 && [ -f "$BL/manifest.json" ]; then
  cp "$BL/manifest.json" "$STAGE/vdlu/baseline.json"
else
  echo "::warning::vdlu baseline seed failed, shipping without baseline (engine will from:0)"
fi
rm -rf "$BL"
sh "$HERE/../../.github/scripts/gen-sha256.sh" "$STAGE" >/dev/null
( cd "$STAGE" && zip -r9 -X "$ZIP" . -x './.git*' >/dev/null )

echo "built $ZIP"
unzip -l "$ZIP" | tail -n 1
