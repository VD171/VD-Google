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
#  Build bin/<abi>/sqlite3 by COMPILING the official SQLite amalgamation (public
#  domain, a single sqlite3.c) with the Android NDK, for each ABI. Nothing
#  prebuilt and nothing from a device: the source is fetched from sqlite.org,
#  pinned and verified by SHA-256, then compiled. The result is linked only
#  against the Android C library (bionic), so there is no shared-library closure
#  to ship and no LD_LIBRARY_PATH to set. The interactive-shell features
#  (readline, ncurses) are not built, VD Google only ever runs sqlite3
#  non-interactively to read Google's databases the same way on every device
#  (see docs/ARCHITECTURE.md). A PROVENANCE.json per ABI records the source (url,
#  version, sha256), the compile flags, the toolchain, and the binary sha256.
#
#  The same binary is mirrored into the app's assets/bin, so the app and the
#  WebUI module carry a byte-identical sqlite3.
#
#  The API level equals the module's minimum (Android 8.0). Above it the NDK packs
#  relocations in a format (RELR) that the Android 8 linker cannot apply.
#
#  Compiled from inside the source directory with relative names, so no build path
#  leaks into the binary and the same source, flags and NDK give the same bytes.
#
#  Requirements: curl, unzip, sha256sum, and the Android NDK pinned below. Set NDK
#  or ANDROID_NDK_HOME to the NDK path.

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT_BASE="$ROOT/VDGoogle/webui/bin"
MIRROR_BASE="$ROOT/VDGoogle/app/src/main/assets/bin"
if [ -z "${WORK:-}" ]; then WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT; fi

NDK_REV="29.0.14206865"
NDK="${NDK:-${ANDROID_NDK_HOME:-${ANDROID_NDK_ROOT:-}}}"
[ -n "$NDK" ] || { echo "set NDK or ANDROID_NDK_HOME to Android NDK $NDK_REV" >&2; exit 1; }
[ "$(sed -n 's/^Pkg.Revision *= *//p' "$NDK/source.properties")" = "$NDK_REV" ] || { echo "ERROR this build is pinned to NDK $NDK_REV" >&2; exit 1; }
TC="$NDK/toolchains/llvm/prebuilt/linux-x86_64/bin"

SQLITE_URL="https://sqlite.org/2026/sqlite-amalgamation-3550000.zip"
SQLITE_VERSION="3.55.0"
SQLITE_SHA256="c3408626159420e3096ff78825648787eb92e3e1250ecbae1ea096cfeb1fd782"
API=26
CFLAGS="-O2 -ffunction-sections -fdata-sections -Wl,--gc-sections -DSQLITE_THREADSAFE=0 -DSQLITE_ENABLE_FTS5 -DSQLITE_ENABLE_RTREE -DSQLITE_ENABLE_MATH_FUNCTIONS -DSQLITE_ENABLE_DBSTAT_VTAB -DSQLITE_OMIT_LOAD_EXTENSION"

ABIS="arm64-v8a armeabi-v7a x86 x86_64"
triple_for() { case "$1" in
  arm64-v8a) echo aarch64-linux-android ;; armeabi-v7a) echo armv7a-linux-androideabi ;;
  x86) echo i686-linux-android ;; x86_64) echo x86_64-linux-android ;;
esac; }

sha() { { sha256sum "$1" 2>/dev/null || true; } | cut -d' ' -f1; }

SRC="$WORK/src"; mkdir -p "$SRC"
curl -fsSL "$SQLITE_URL" -o "$WORK/amalg.zip"
got="$(sha "$WORK/amalg.zip")"
[ "$got" = "$SQLITE_SHA256" ] || { echo "ERROR amalgamation sha256 mismatch: got $got want $SQLITE_SHA256" >&2; exit 1; }
unzip -oq "$WORK/amalg.zip" -d "$SRC"
AMALG="$(dirname "$(find "$SRC" -name sqlite3.c | head -1)")"
{ [ -f "$AMALG/sqlite3.c" ] && [ -f "$AMALG/shell.c" ]; } || { echo "ERROR amalgamation missing sqlite3.c/shell.c" >&2; exit 1; }

write_provenance() {
  local abi="$1" out="$OUT_BASE/$abi"
  cat > "$out/PROVENANCE.json" <<EOF
{
  "abi": "$abi",
  "generated_utc": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "policy": "sqlite3 is compiled from the official SQLite amalgamation (public domain), pinned and verified by sha256, with the Android NDK. It is linked only against bionic, there is no shared-library closure. The interactive-shell features (readline, ncurses) are not built. Audit: re-fetch the pinned amalgamation, verify its sha256, compile with the recorded flags and toolchain, and compare the binary sha256.",
  "source": {
    "type": "sqlite-amalgamation",
    "version": "$SQLITE_VERSION",
    "url": "$SQLITE_URL",
    "zip_sha256": "$SQLITE_SHA256"
  },
  "build": {
    "toolchain": "Android NDK $NDK_REV clang, api $API",
    "cflags": "$CFLAGS",
    "command": "clang \$CFLAGS -o sqlite3 shell.c sqlite3.c -lm; llvm-strip sqlite3"
  },
  "files": [
    {"path": "sqlite3", "bytes": $(stat -c%s "$out/sqlite3"), "sha256": "$(sha "$out/sqlite3")"}
  ]
}
EOF
  echo "  provenance: $out/PROVENANCE.json"
}

build_abi() {
  local abi="$1" triple; triple="$(triple_for "$abi")"
  local out="$OUT_BASE/$abi"
  rm -rf "$out/lib"; mkdir -p "$out"
  echo "== $abi ($triple$API) =="
  # shellcheck disable=SC2086
  ( cd "$AMALG" && "$TC/${triple}${API}-clang" $CFLAGS -o "$out/sqlite3" shell.c sqlite3.c -lm )
  "$TC/llvm-strip" "$out/sqlite3"
  chmod 0755 "$out/sqlite3"
  if "$TC/llvm-readelf" -d "$out/sqlite3" | grep -q RELR; then echo "  ERROR $abi: RELR relocations need a newer Android than API $API" >&2; return 1; fi
  echo "  bin: sqlite3 ($(stat -c%s "$out/sqlite3") bytes), NEEDED: $("$TC/llvm-readelf" -d "$out/sqlite3" | sed -n 's/.*(NEEDED).*\[\(.*\)\]/\1/p' | tr '\n' ' ')"
}

for abi in $ABIS; do build_abi "$abi"; write_provenance "$abi"; done

for abi in $ABIS; do
  rm -rf "${MIRROR_BASE:?}/$abi"; mkdir -p "$MIRROR_BASE/$abi"
  cp -a "$OUT_BASE/$abi/." "$MIRROR_BASE/$abi/"
done

echo "done. self-contained sqlite3 under $OUT_BASE/<abi>/ and $MIRROR_BASE/<abi>/ (no lib closure, no LD_LIBRARY_PATH)"
