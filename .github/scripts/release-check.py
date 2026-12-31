#!/usr/bin/env python3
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
#
#  Refuses a flashable .zip whose own files disagree. A published release cannot
#  be corrected, so this runs in CI on the final .zip, before the publish step.
#
#  Checks: module.prop, vdlu/baseline.json (there, with files, of this module and
#  version, signature valid when it has one), every listed file in the .zip with
#  its hash and mode, nothing in the .zip that the baseline does not know, and,
#  when given, update.json and the CHANGELOG section.
#  A file missing on purpose is one of another ABI in a one-ABI .zip, or one that
#  vdlu/omit names.
#
#  Usage: release-check.py <zip> [--update update.json] [--changelog CHANGELOG.md]
#                          [--signed <file> <file.sig>] | --self-test
#  Exit: 0 consistent · 1 a problem, one ::error:: line each · 2 bad usage
import argparse
import base64
import fnmatch
import hashlib
import json
import os
import re
import stat
import subprocess
import sys
import tempfile
import zipfile

ABIS = ("arm64-v8a", "armeabi-v7a", "x86_64", "x86")
# in the .zip, but not something an update carries: the installer's own files, and the root of trust itself
NOT_LISTED = re.compile(r"(META-INF/.*|customize\.sh|update(-mmrl)?\.json|\.vd/.*|(.*/)?(RELEASE|CLAUDE)\.md|(.*/)?\.gitignore|vdlu/(omit|baseline\.json|keyring/.*|verify/.*)|.*\.sha256)$")


def ed25519_ok(message, signature, pub):
    """ed25519 over the sha256 hex of the message, with the raw 32-byte public key."""
    with tempfile.TemporaryDirectory() as d:
        try:
            sig = base64.b64decode(signature, validate=True)
        except ValueError:
            return False
        for n, b in (("k", bytes.fromhex("302a300506032b6570032100") + pub), ("m", hashlib.sha256(message).hexdigest().encode()), ("s", sig)):
            with open(os.path.join(d, n), "wb") as f:
                f.write(b)
        return subprocess.run(["openssl", "pkeyutl", "-verify", "-rawin", "-pubin", "-keyform", "DER", "-inkey", d + "/k", "-in", d + "/m",
                               "-sigfile", d + "/s"], capture_output=True).returncode == 0


def abi_of(path):
    """The ABI a path belongs to: a whole component up to its first dot, as the engine reads it."""
    return next((c.split(".")[0] for c in path.split("/") if c.split(".")[0] in ABIS), None)


def check(path, update=None, changelog=None, signed=None):
    bad = []
    with zipfile.ZipFile(path) as z:
        inside = {i.filename: i for i in z.infolist() if not i.is_dir()}
        if "module.prop" not in inside:
            return ["the .zip has no module.prop"]
        prop = dict(l.strip().split("=", 1) for l in z.read("module.prop").decode("utf-8", "replace").splitlines() if "=" in l and not l.startswith("#"))
        name, code, mid = prop.get("version", ""), prop.get("versionCode", ""), prop.get("id", "")
        if not (name and code.isdigit() and mid):
            return ["module.prop has no id, version or numeric versionCode"]
        keys = {os.path.basename(p)[:-4]: z.read(p) for p in inside if re.match(r"vdlu/keyring/[^/]+\.pub$", p)}
        if update:
            try:
                u = json.load(open(update, encoding="utf-8"))
                if (u.get("version"), str(u.get("versionCode"))) != (name, code):
                    bad.append("%s says %s (%s), the .zip is %s (%s)" % (update, u.get("version"), u.get("versionCode"), name, code))
                if "/%s/" % name not in u.get("zipUrl", ""):
                    bad.append("%s points at %s, not at a file of %s" % (update, u.get("zipUrl"), name))
            except (OSError, ValueError, AttributeError) as e:
                bad.append("%s cannot be read: %s" % (update, e))
        if changelog and not re.search(r"(?m)^## +\[?v?%s\]?(?![\w.-])" % re.escape(re.sub(r"^v(?=\d)", "", name)), open(changelog, encoding="utf-8").read()):
            bad.append("%s has no section for %s" % (changelog, name))
        if signed:
            kid, _, sig = open(signed[1], encoding="utf-8").read().strip().partition(":")
            if kid not in keys or not ed25519_ok(open(signed[0], "rb").read(), sig, keys[kid]):
                bad.append("%s does not match its signature: every device would refuse it" % signed[0])
        if "vdlu/update.sh" not in inside:
            return bad + ["the .zip has no vdlu/update.sh: it could never update itself"]
        try:
            raw = z.read("vdlu/baseline.json")
            b = json.loads(raw)
            listed = {f["path"]: (f["sha256"], int(f["mode"], 8)) for f in b["files"]}
            if not listed:
                bad.append("the baseline lists no files")
            if (str(b["version"]), b["module"]) != (code, mid) or b.get("version_name", name) != name:
                bad.append("the baseline is of %s %s (%s)" % (b["module"], b.get("version_name"), b["version"]))
            if b.get("sig"):
                canon = re.sub(rb'"sig":"[A-Za-z0-9+/=]*",', b"", raw, count=1).rstrip(b"\n")
                if b.get("key_id") not in keys or not ed25519_ok(canon, b["sig"], keys[b["key_id"]]):
                    bad.append("the baseline is not signed by a key of the module")
        except (KeyError, ValueError, TypeError) as e:
            return bad + ["the baseline is absent or cannot be read: %r" % e]
        omit = [l.strip() for l in z.read("vdlu/omit").decode().splitlines() if l.strip() and not l.startswith("#")] if "vdlu/omit" in inside else None
        abis = {abi_of(p) for p in inside} - {None}
        for p, (sha, mode) in sorted(listed.items()):
            if p not in inside:
                if not (omit is not None and abi_of(p) and len(abis) == 1 and abi_of(p) not in abis) and not any(fnmatch.fnmatchcase(p, o) for o in omit or ()):
                    bad.append("missing from the .zip: %s (on purpose? then vdlu/omit names it)" % p)
                continue
            if hashlib.sha256(z.read(p)).hexdigest() != sha and not (p == "module.prop" and "vdlu/omit" in inside):
                bad.append("not the file of the baseline: %s" % p)
            m = stat.S_IMODE(inside[p].external_attr >> 16)
            head = z.read(p)[:4]
            runs = (mode & 0o444) >> 2 if head[:2] == b"#!" or head == b"\x7fELF" else 0
            if mode & runs != runs and not re.search(r"\.so(\.|$)", p):
                bad.append("mode %04o in the baseline: %s would not run after an update (pack it with a current vdlu-pack)" % (mode, p))
            elif m & ~0o022 & ~(0o111 if runs else 0) != mode & ~0o022 & ~(0o111 if runs else 0):    # the execute bit in the .zip does not count: the installer sets it
                bad.append("mode %04o instead of %04o: %s" % (m, mode, p))
        bad += ["in the .zip, but not in the baseline: %s" % p for p in sorted(inside) if p not in listed and not NOT_LISTED.match(p)]
    return bad


def self_test():
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["openssl", "genpkey", "-algorithm", "ed25519", "-out", d + "/k"], check=True, capture_output=True)
        pub = subprocess.run(["openssl", "pkey", "-in", d + "/k", "-pubout", "-outform", "DER"], check=True, capture_output=True).stdout[-32:]

        def sign(b):
            open(d + "/m", "wb").write(hashlib.sha256(b).hexdigest().encode())
            subprocess.run(["openssl", "pkeyutl", "-sign", "-inkey", d + "/k", "-rawin", "-in", d + "/m", "-out", d + "/s"], check=True, capture_output=True)
            return base64.b64encode(open(d + "/s", "rb").read()).decode()

        def run(edit=lambda f, m: None, after=lambda f: None, **kw):
            f = {"module.prop": b"id=x\nversion=v1.0\nversionCode=100\n", "vdlu/update.sh": b"e", "customize.sh": b"c", "vdlu/keyring/k.pub": pub,
                 "bin/x86/t": b"1", "bin/x86_64/t": b"2", "a": b"a"}
            m = {"files": [{"mode": "0644", "path": p, "sha256": hashlib.sha256(v).hexdigest()} for p, v in sorted(f.items()) if not NOT_LISTED.match(p)],
                 "key_id": "k", "module": "x", "schema": 1, "version": 100, "version_name": "v1.0"}
            edit(f, m)
            j = json.dumps(m, sort_keys=True, separators=(",", ":"))
            f["vdlu/baseline.json"] = j.replace('"schema":1,', '"schema":1,"sig":"%s",' % sign(j.encode())).encode()
            after(f)
            with zipfile.ZipFile(d + "/z.zip", "w") as z:
                for p, v in f.items():
                    i = zipfile.ZipInfo(p)
                    i.external_attr = (0o600 if v == b"600" else 0o644) << 16
                    z.writestr(i, v)
            return bool(check(d + "/z.zip", **kw))

        def put(p, v):
            return lambda f, *_: f.update({p: v})

        def drop(*ps):
            return lambda f, *_: [f.pop(p) for p in ps] and None

        for n, t in (("u", '{"version":"v1.0","versionCode":100,"zipUrl":"https://h/v1.0/x.zip"}'), ("uold", '{"version":"v0.9","versionCode":90,"zipUrl":"https://h/v0.9/x.zip"}'),
                     ("c", "# C\n\n## v1.0 (today)\n"), ("cnov", "## [1.0] - today\n"), ("cold", "## v1.0.1\n"), ("p", "profile"), ("ps", "k:" + sign(b"profile")), ("pbad", "k:" + sign(b"other"))):
            open(d + "/" + n, "w").write(t)
        cases = [("good", run(), 0), ("empty baseline", run(after=put("vdlu/baseline.json", b"")), 1), ("no baseline", run(after=drop("vdlu/baseline.json")), 1),
                 ("no files", run(lambda f, m: m.update(files=[])), 1), ("other version", run(lambda f, m: m.update(version=99)), 1),
                 ("altered after signing", run(after=lambda f: f.update({"vdlu/baseline.json": f["vdlu/baseline.json"].replace(b'"path":"a"', b'"path":"b"'), "b": f.pop("a")})), 1),
                 ("changed file", run(after=put("a", b"z")), 1), ("extra file", run(after=put("b", b"z")), 1), ("missing file", run(after=drop("a")), 1),
                 ("one ABI", run(after=lambda f: (f.pop("bin/x86/t"), f.update({"vdlu/omit": b"# one ABI\n"}))), 0), ("an ABI lost", run(after=drop("bin/x86/t")), 1), ("no engine", run(after=drop("vdlu/update.sh")), 1), ("omitted", run(after=lambda f: (f.pop("a"), f.update({"vdlu/omit": b"# lite\na\n"}))), 0),
                 ("mode", run(lambda f, m: (f.update(a=b"600"), [x.update(sha256=hashlib.sha256(b"600").hexdigest()) for x in m["files"] if x["path"] == "a"])), 1),
                 ("script with x only in the baseline", run(lambda f, m: (f.update(a=b"#!/bin/sh"), [x.update(mode="0755", sha256=hashlib.sha256(b"#!/bin/sh").hexdigest()) for x in m["files"] if x["path"] == "a"])), 0),
                 ("script without x in the baseline", run(lambda f, m: (f.update(a=b"#!/bin/sh"), [x.update(sha256=hashlib.sha256(b"#!/bin/sh").hexdigest()) for x in m["files"] if x["path"] == "a"])), 1),
                 ("update", run(update=d + "/u"), 0), ("update of another version", run(update=d + "/uold"), 1),
                 ("changelog", run(changelog=d + "/c"), 0), ("changelog without the v", run(changelog=d + "/cnov"), 0), ("changelog without it", run(changelog=d + "/cold"), 1),
                 ("signed file", run(signed=(d + "/p", d + "/ps")), 0), ("signed file, wrong", run(signed=(d + "/p", d + "/pbad")), 1)]
        wrong = [n for n, got, want in cases if got != bool(want)]
        print("SELF-TEST FAIL: wrong verdict on: " + ", ".join(wrong) if wrong else "SELF-TEST OK: %d .zips, each planted defect is refused and each good one passes" % len(cases))
        return 1 if wrong else 0


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        sys.exit(self_test())
    ap = argparse.ArgumentParser()
    ap.add_argument("zip")
    ap.add_argument("--update")
    ap.add_argument("--changelog")
    ap.add_argument("--signed", nargs=2)
    a = ap.parse_args()
    out = check(a.zip, a.update, a.changelog, a.signed)
    for t in out:
        print("::error::" + t)
    print("release-check: %s, %s" % (os.path.basename(a.zip), "%d problem(s)" % len(out) if out else "OK"))
    sys.exit(1 if out else 0)
