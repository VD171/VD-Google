#!/system/bin/sh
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
# shellcheck shell=sh

umask 022

d="${0%/*}"; [ "$d" = "$0" ] && d="."; MODDIR="$(cd "$d" 2>/dev/null && pwd || echo "$d")"
STATE_DIR=/data/adb/vdgoogle
VDLU_DIR="$STATE_DIR/vdlu"

vdlu_config() {
  if [ ! -s "$VDLU_DIR/config" ] && [ -f "$MODDIR/vdlu/config.default" ]; then
    mkdir -p "$VDLU_DIR"
    cp -f "$MODDIR/vdlu/config.default" "$VDLU_DIR/config"
    chmod 600 "$VDLU_DIR/config"
  fi
  if [ -s "$VDLU_DIR/config" ]; then
    [ -n "$(tail -c 1 "$VDLU_DIR/config")" ] && echo >> "$VDLU_DIR/config"
    for kv in source=https://vd171.github.io/VD-Modules/VD-Google channel=stable boot_retry_minutes=1440; do
      grep -q "^${kv%%=*}=" "$VDLU_DIR/config" || echo "$kv" >> "$VDLU_DIR/config"
    done
  fi
}
[ "$1" != config ] || { vdlu_config; exit 0; }

until [ "$(getprop sys.boot_completed)" = "1" ]; do sleep 2; done
sleep 5

rmdir "$STATE_DIR/scratch" "$STATE_DIR/q" 2>/dev/null
find "$STATE_DIR" -maxdepth 1 \( -name '.job-*' -o -name '.export-*' \) -exec rm -rf {} + 2>/dev/null
find "$STATE_DIR" "$MODDIR" \( -type f -o -type d \) -perm /022 -exec chmod go-w {} + 2>/dev/null

if [ -f "$MODDIR/vdlu/update.sh" ]; then
  vdlu_config
  if grep '"reboot_pending":true' "$VDLU_DIR/journal.json" 2>/dev/null | grep -qv '"state":"ERROR"' \
     || grep -q '^auto_on_reboot=1' "$VDLU_DIR/config" 2>/dev/null; then
    setsid nohup sh -c '
      export PATH="/system/bin:/system/xbin:$PATH"
      export VDLU_DIR="$2" MODULE_DIR="$1" MODID=vdgoogle
      sh "$1/vdlu/update.sh" boot
    ' sh "$MODDIR" "$VDLU_DIR" >>"$VDLU_DIR/boot.log" 2>&1 &
  fi
fi

exit 0
