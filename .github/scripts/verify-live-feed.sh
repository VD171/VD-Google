#!/bin/sh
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
# verify-live-feed <feed-name> <expected_versionCode>, run at the END of a VDLU release ritual, AFTER
# publishing the feed: a 0 exit is the only proof the feed actually moved. Running the publish command is
# NOT enough: a ritual that "published" but left the GitHub Pages feed head on the previous versionCode
# makes every device DOWNGRADE on boot (the live manifest.json is older than the installed build). This
# gate catches that, in CI or in the ritual, before the release is declared done.
#
# TRAP: <feed-name> is the DIRECTORY NAME under VD-Modules (vd171.github.io/VD-Modules/<feed-name>/), which
# is the REPO name, NOT the module id. They diverge across the fleet: id=vddropbear feeds VD-dropbear,
# id=vdinstaller feeds VD-Installer, id=vdbackup feeds VD-Backup; only COPG-VD matches. Pass the feed dir.
#
# Usage: verify-live-feed.sh <feed-name> <expected_versionCode>
# Checks BOTH the GitHub Pages manifest head AND every raw per-variant update feed the repo ships
# (module/update*.json, cross-checked against the live raw.githubusercontent head), fail-closed.
# Exit: 0 Pages head AND every raw per-variant feed == released code, the manifest signed by a key of the module and all
#         its blobs there; 1 any feed STALE/unpublished or one that the devices would refuse;
#       2 usage / Pages feed unreachable or malformed.
#
# MANUAL-RITUAL gate (by design): the Pages/VDLU feed is packed+signed OFF-CI and pushed by the release
# ritual, NOT by CI (the signing key never touches CI). So this cannot meaningfully run inside a CI
# auto-publish (e.g. bin-refresh): the Pages head would still be stale at CI time. A CI auto-publish that
# changes the shipped version therefore needs a FOLLOW-UP manual feed ritual (pack+sign off-CI, push,
# run_sync=Yes, then this verify). A "raw-only" CI mode is deliberately NOT offered: passing on the raw
# per-ABI feeds while the Pages head is stale would be false confidence, a loosening of the gate.
set -eu

# inspect <manifest file> <module root or ''>: what a device would refuse, although the version is right. The message
# signed is the sha256 hex of the manifest without its sig field (VDLiveUpdate producer/vdlu-sign).
inspect() {
	python3 - "$1" "${2:-}" <<'PY'
import base64, glob, hashlib, json, os, re, subprocess, sys, tempfile
path, root = sys.argv[1], sys.argv[2]
raw = open(path, "rb").read()
def bad(m):
    print("FAIL: live manifest " + m, file=sys.stderr); sys.exit(1)
try:
    m = json.loads(raw)
except Exception as e:
    bad("is not valid JSON: %s" % e)
f = re.findall(rb'"sig":"([^"]*)",', raw)
if len(f) != 1 or not f[0]:
    bad("is not signed: every device in the hardened profile refuses it")
if not m.get("files"):
    bad("lists no files")
rings = glob.glob(os.path.join(root, "**", "vdlu", "keyring"), recursive=True) if root else []
if not rings:
    bad("cannot be checked: no vdlu/keyring under %s (run it from the module repo)" % (root or "."))
pub = os.path.join(rings[0], str(m.get("key_id")) + ".pub")
if not os.path.isfile(pub) or os.path.getsize(pub) != 32:
    bad("is signed by key_id %r, which the module does not carry" % m.get("key_id"))
prop = os.path.join(rings[0], "..", "..", "module.prop")
if os.path.isfile(prop):
    mid = re.search(r"(?m)^id=(\S+)", open(prop, encoding="utf-8", errors="replace").read())
    if mid and "$" not in mid.group(1) and "{" not in mid.group(1) and mid.group(1) != m.get("module"):
        bad("is of module %r, this one is %r" % (m.get("module"), mid.group(1)))
canon = raw.replace(b'"sig":"' + f[0] + b'",', b"", 1).rstrip(b"\n")
with tempfile.TemporaryDirectory() as t:
    for n, b in (("k", bytes.fromhex("302a300506032b6570032100") + open(pub, "rb").read()),
                 ("s", base64.b64decode(f[0])), ("m", hashlib.sha256(canon).hexdigest().encode())):
        open(os.path.join(t, n), "wb").write(b)
    r = subprocess.run(["openssl", "pkeyutl", "-verify", "-pubin", "-keyform", "DER", "-inkey", t + "/k", "-rawin", "-in", t + "/m",
                        "-sigfile", t + "/s"], capture_output=True)
if r.returncode:
    bad("has a signature that does not match its content")
for n in sorted({"blobs/" + x["sha256"] + (".gz" if x.get("enc") == "gz" else "") for x in m["files"]}):
    print(n)
PY
}

if [ "${1:-}" = "--self-test" ]; then
	# curl is a stub that serves $VLF_DIR as if it were the site, so everything runs offline on a feed signed here.
	self=$(cd "$(dirname "$0")" && pwd)/$(basename "$0")
	st=$(mktemp -d); trap 'rm -rf "$st"' EXIT; bad=""; mkdir -p "$st/bin" "$st/repo/module/vdlu/keyring" "$st/live/blobs" "$st/plain"
	cat > "$st/bin/curl" <<'EOS'
#!/bin/sh
out=''; url=''; while [ $# -gt 0 ]; do case "$1" in -o) out=$2; shift ;; -H|-m|--retry) shift ;; http*) url=${1%%\?*} ;; esac; shift; done
case "$url" in *.github.io/*) f="$VLF_DIR/${url#*/VD-Modules/*/}" ;; *) f="$VLF_DIR/raw/${url##*/}" ;; esac
[ -f "$f" ] || exit 22
if [ -n "$out" ]; then cat "$f" >"$out"; else cat "$f"; fi
EOS
	chmod +x "$st/bin/curl"; printf 'id=fx\n' >"$st/repo/module/module.prop"
	openssl genpkey -algorithm ed25519 -out "$st/k.pem" 2>/dev/null
	openssl pkey -in "$st/k.pem" -pubout -outform DER 2>/dev/null | tail -c 32 >"$st/repo/module/vdlu/keyring/k.pub"
	echo x >"$st/live/blobs/$(printf 'a%.0s' $(seq 64))"
	mk() { # version module key_id : a signed manifest
		_a="{\"files\":[{\"path\":\"f\",\"sha256\":\"$(printf 'a%.0s' $(seq 64))\",\"enc\":\"raw\"}],\"key_id\":\"$3\",\"module\":\"$2\",\"schema\":1,"; _b="\"version\":$1}"
		printf '%s' "$(printf '%s%s' "$_a" "$_b" | sha256sum | cut -d' ' -f1)" >"$st/msg"
		openssl pkeyutl -sign -inkey "$st/k.pem" -rawin -in "$st/msg" -out "$st/sig" 2>/dev/null
		printf '%s"sig":"%s",%s\n' "$_a" "$(openssl base64 -A -in "$st/sig")" "$_b" >"$st/live/manifest.json"
	}
	want() { # name rc [code] [dir]
		( cd "$st/${4:-repo}" && VLF_DIR="$st/live" PATH="$st/bin:$PATH" sh "$self" Fixture "${3:-7}" ) >"$st/o" 2>&1 && _r=0 || _r=$?
		[ "$_r" = "$2" ] || bad="$bad $1=$_r($2)"; return 0
	}
	mk 7 fx k; want good 0; want usage 2 x; want no-keyring 1 7 plain; mk 6 fx k; want stale 1
	mk 7 other k; want module 1; mk 7 fx zz; want key 1
	mk 7 fx k; sed 's/"path":"f"/"path":"g"/' "$st/live/manifest.json" >"$st/m"; cp "$st/m" "$st/live/manifest.json"; want tampered 1
	mk 7 fx k; sed 's/"sig":"[^"]*"/"sig":""/' "$st/live/manifest.json" >"$st/m"; cp "$st/m" "$st/live/manifest.json"; want unsigned 1
	mk 7 fx k; mv "$st/live/blobs" "$st/away"; want no-blob 1; mv "$st/away" "$st/live/blobs"
	mkdir -p "$st/live/raw"; echo '{"versionCode":7}' >"$st/repo/module/update.json"; want raw-404 1
	echo '{"versionCode":7}' >"$st/live/raw/update.json"; want raw-ok 0; echo junk >"$st/live/raw/update.json"; want raw-junk 1; echo '{"versionCode":6}' >"$st/live/raw/update.json"; want raw-stale 1
	[ -z "$bad" ] && { echo "SELF-TEST OK: only a feed of the right version, module and key, signed, with every blob there and every raw feed readable passes"; exit 0; }
	echo "SELF-TEST FAIL: wrong verdict for:$bad" >&2; exit 1
fi

mod="${1:?usage: verify-live-feed.sh <module> <expected_versionCode>}"
want="${2:?usage: verify-live-feed.sh <module> <expected_versionCode>}"
case "$want" in ''|*[!0-9]*) echo "verify-live-feed: versionCode must be numeric: $want" >&2; exit 2 ;; esac
rc=0

# 1. The device-facing VDLU feed head on GitHub Pages (manifest.json).
url="https://vd171.github.io/VD-Modules/$mod/manifest.json"
root="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
curl -fsSL -m 60 -H 'Cache-Control: no-cache' -o "$tmp/m" "$url?cb=$(date +%s)" 2>/dev/null || : >"$tmp/m"
got="$(cat "$tmp/m" \
  | grep -oE '"version"[[:space:]]*:[[:space:]]*[0-9]+' | head -n1 | grep -oE '[0-9]+')" || true   # || true: a failed curl/grep must NOT abort under set -e (the case handles empty/unreachable)
case "$got" in
  "$want")        echo "OK: live Pages feed $mod head = $got (matches released versionCode)" ;;
  ''|*[!0-9]*)    echo "FAIL: could not read a numeric version from $url (feed unreachable or malformed)" >&2; rc=2 ;;
  *)              echo "FAIL: live Pages feed $mod head = $got, expected $want, the feed is STALE; devices will downgrade." >&2; rc=1 ;;
esac

# A right version is not enough: the devices refuse a manifest of another module or key, unsigned or altered, and an
# update stops at the first blob that is not there.
if [ "$rc" = 0 ]; then
  if inspect "$tmp/m" "$root" >"$tmp/blobs"; then
    xargs -P 8 -I{} sh -c 'curl -fsSI -m 30 --retry 2 -o /dev/null "$1/$2" 2>/dev/null || echo "$2"' _ "${url%/*}" {} <"$tmp/blobs" >"$tmp/missing"
    if [ -s "$tmp/missing" ]; then echo "FAIL: $(wc -l <"$tmp/missing" | tr -d ' ') blob(s) of the live manifest are not there: $(head -3 "$tmp/missing" | tr '\n' ' ')" >&2; rc=1
    else echo "OK: signed by a key the module carries, and its $(wc -l <"$tmp/blobs" | tr -d ' ') blobs are there"; fi
  else rc=1; fi
fi

# 2. The raw per-variant update feeds served to the in-app updater
# (raw.githubusercontent.com/VD171/<repo>/main/module/update*.json). The CI regenerates and commits these
# every release with `git commit ... || true`, which swallows a failure and can leave a per-variant feed
# stale or unpushed, freezing that variant's updater with no visible error. The variant list is DERIVED
# from the repo's OWN module/update*.json (each module cross-checks exactly the feeds it ships, no hardcoded
# fleet list); a feed present in the repo but 404/stale live is the exact swallowed-commit bug, so it FAILs
# (fail-closed). A module with no variant feeds has nothing here and is skipped.
raw="https://raw.githubusercontent.com/VD171/$mod/main/module"
for lf in "$root"/module/update*.json; do
  [ -e "$lf" ] || continue
  feed="${lf##*/}"
  body="$(curl -fsSL -H 'Cache-Control: no-cache' "$raw/$feed?cb=$(date +%s)" 2>/dev/null)" || {
    echo "FAIL: raw $feed is present in the repo but 404 live (feed never published; the CI commit was swallowed)" >&2; rc=1; continue; }
  vc="$(printf '%s' "$body" | grep -oE '"versionCode"[[:space:]]*:[[:space:]]*[0-9]+' | head -n1 | grep -oE '[0-9]+')" || true   # || true: a no-match grep must not abort under set -e
  case "$vc" in
    "$want")        echo "OK: raw $feed head = $vc" ;;
    ''|*[!0-9]*)    echo "FAIL: raw $feed is live without a numeric versionCode" >&2; rc=1 ;;
    *)              echo "FAIL: raw $feed head = $vc, expected $want, the feed is STALE" >&2; rc=1 ;;
  esac
done

exit "$rc"
