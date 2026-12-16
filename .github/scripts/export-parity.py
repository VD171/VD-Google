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
# ======================================================================
#
# export-parity - the Android app (Export.kt) and the WebUI (scripts.js doExport) MUST emit the same
# JSON export key set (app<->WebUI parity, HARD). This guards that contract at build/CI so a field added
# to one surface but not the other fails the build instead of silently diverging.
#
# App keys come from the string-literal `.put("key", ...)` calls in Export.kt (dynamic provisioning keys,
# put from a variable, are intentionally not part of the fixed schema and are excluded). WebUI keys come
# from the `var obj = {...}` literal in doExport (brace-matched), plus the fields attached right after it
# (obj.rcs.provisioning, obj.diagnostics). The comparison is on the key SET, not order.
#
# Usage: export-parity.py [module-root]   (default: .)
#        export-parity.py --self-test
# Exit: 0 the key sets match - 1 they diverge - 2 bad usage or a source file is missing.

import re
import sys
import pathlib

APP_REL = "VDGoogle/app/src/main/java/ru/vd171/vdgoogle/util/Export.kt"
WEB_REL = "VDGoogle/webui/webroot/scripts.js"


def app_keys(src):
    return set(re.findall(r'\.put\(\s*"([A-Za-z_][A-Za-z0-9_]*)"', src))


def webui_keys(src):
    i = src.find("var obj = {")
    if i < 0:
        return set()
    start = src.index("{", i)
    depth = 0
    end = start
    while end < len(src):
        c = src[end]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                break
        end += 1
    block = src[start:end + 1]
    keys = set(re.findall(r'[{,]\s*([A-Za-z_][A-Za-z0-9_]*)\s*:', block))
    tail = src[end + 1:end + 2001]
    keys |= set(re.findall(r'\bobj(?:\.\w+)*\.([A-Za-z_][A-Za-z0-9_]*)\s*=', tail))
    return keys


def check(root):
    base = pathlib.Path(root)
    app_f, web_f = base / APP_REL, base / WEB_REL
    if not app_f.exists() or not web_f.exists():
        sys.stderr.write("export-parity: source file missing under " + str(base) + "\n")
        return 2
    a = app_keys(app_f.read_text(encoding="utf-8"))
    w = webui_keys(web_f.read_text(encoding="utf-8"))
    only_app, only_web = a - w, w - a
    if only_app or only_web:
        if only_app:
            print("export-parity FAIL: in app export, not in WebUI: " + ", ".join(sorted(only_app)))
        if only_web:
            print("export-parity FAIL: in WebUI export, not in app: " + ", ".join(sorted(only_web)))
        return 1
    print("export-parity OK: %d export keys match across the app and the WebUI" % len(a))
    return 0


def self_test():
    app = 'root.put("a", x); root.put("rcs", r); r.put("b", y); root.put("wallet", w); w.put("c", z)'
    match = 'var obj = { a: 1, rcs: { b: 2 }, wallet: { c: 3 } };\n'
    drift = 'var obj = { a: 1, rcs: { b: 2 } };\n'
    assert app_keys(app) == {"a", "rcs", "b", "wallet", "c"}, app_keys(app)
    assert app_keys('root.put(\n    "d",\n    JSONObject())') == {"d"}, "multi-line put must match"
    assert webui_keys(match) == {"a", "rcs", "b", "wallet", "c"}, webui_keys(match)
    assert app_keys(app) == webui_keys(match), "matching sample must agree"
    assert app_keys(app) - webui_keys(drift) == {"wallet", "c"}, "drift must be detected"
    tail = 'var obj = { a: 1 };\nobj.diagnostics = d;\nobj.rcs.provisioning = p;\n'
    assert webui_keys(tail) == {"a", "diagnostics", "provisioning"}, webui_keys(tail)
    print("export-parity self-test OK")
    return 0


def main(argv):
    if "--self-test" in argv:
        return self_test()
    root = next((a for a in argv[1:] if not a.startswith("-")), ".")
    return check(root)


if __name__ == "__main__":
    sys.exit(main(sys.argv))
