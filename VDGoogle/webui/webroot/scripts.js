/*
 * ======================================================================
 *  VD GOOGLE  ::  your Google services, read on-device
 *  RCS, Google Wallet and Play Integrity attestations, read on-device via root.
 *
 *  Copyright (C) 2026  VD171
 *  SPDX-License-Identifier: AGPL-3.0-or-later
 *
 *  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
 *  modified version, even as a service, and you MUST offer its source.
 *
 *  Site           : https://vd171.ru
 *  Site           : https://vd.priv8.ru
 *  Site           : https://vd171.github.io/VD-Modules/
 *  Source         : https://github.com/VD171/VD-Google
 *  GitHub         : @VD171 https://github.com/VD171
 *  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
 *  XDA thread     : https://xdaforums.com/t/VD-Google.4803837/
 *  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
 *  Channel        : @Priv8_VD https://t.me/Priv8_VD
 *  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
 *  E-mail         : vd.priv8@pm.me
 * ======================================================================
 */
(function () {
  "use strict";

  var t = I18N.t;

  var MOD = "/data/adb/modules/vdgoogle";
  var STATE = "/data/adb/vdgoogle";
  var APPVER = "";
  var cache = {};
  var curTab = "about";

  function afterPaint(fn) {
    var ran = false;
    function go() { if (!ran) { ran = true; fn(); } }
    requestAnimationFrame(function () { setTimeout(go, 0); });
    setTimeout(go, 100);
  }

  function ex(c, limit) {
    return new Promise(function (ok, no) {
      var n = "c" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      var done = false;
      function finish(fn, arg) { if (done) return; done = true; clearTimeout(timer); try { delete window[n]; } catch (e) {} fn(arg); }
      var timer = setTimeout(function () { finish(no, "timeout"); }, limit || JOB_LIMIT_MS);
      window[n] = function (e, o, r) { finish(e === 0 ? ok : no, e === 0 ? (o || "") : (r || "err " + e)); };
      if (typeof ksu !== "undefined" && ksu.exec) {
        afterPaint(function () {
          try { ksu.exec(c, "{}", n); } catch (err) { finish(no, "exec: " + err); }
        });
      } else { finish(no, NO_ROOT); }
    });
  }

  var NO_ROOT = "no-root";
  function errText(e) { return e === NO_ROOT ? t("root_needed_title") : e === t("v_unknown") ? e : t("err_failed"); }

  var JOB_LIMIT_MS = 120000;
  var JOB_START_MS = 15000;
  var JOB_POLL_MS = 10000;
  var jobSeq = 0;
  function shq(v) { return "'" + String(v).replace(/'/g, "'\\''") + "'"; }
  function pause(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  async function exJob(command) {
    var head = "J=" + STATE + "/.job-" + Date.now().toString(36) + "-" + (jobSeq++) + "; alive() { P=; S=; s=; read -r P S 2>/dev/null < \"$J.pid\"; [ -n \"$S\" ] || return 1; " +
      "read -r s 2>/dev/null < \"/proc/$P/stat\"; set -- ${s##*) }; [ \"${20}\" = \"$S\" ]; }; ";
    var run = "read -r s < /proc/$$/stat; set -- ${s##*) }; echo \"$$ ${20}\" > \"$0.pid\"; ( " + command + "\n) > \"$0.out\" 2> \"$0.err\"; echo $? > \"$0.tmp\"; mv -f \"$0.tmp\" \"$0.rc\"; sleep 300; rm -rf \"${0:?}\".*";
    var drop = "if alive; then kill -9 -\"$P\" 2>/dev/null; fi; rm -rf \"${J:?}\".*";
    await ex(head + "umask 077; mkdir -p " + STATE + "; find " + STATE + " -maxdepth 1 \\( -name '.job-*' -o -name '.export-*' -o -name 'scratch.*' \\) -mmin +10 -exec rm -rf {} + 2>/dev/null; " +
      "setsid sh -c " + shq(run) + " \"$J\" < /dev/null > /dev/null 2>&1 &");
    var start = Date.now();
    for (var wait = 100, misses = 0, late = 0; ; wait = Math.min(wait + 50, 500)) {
      await pause(wait);
      var state = "";
      try {
        state = (await ex(head + "if [ -e \"$J.rc\" ]; then echo done; elif [ ! -s \"$J.pid\" ]; then echo starting; elif alive; then echo running; " +
          "elif [ -e \"$J.rc\" ]; then echo done; else " + drop + "; echo lost; fi", JOB_POLL_MS * (late + 1))).trim();
        misses = 0;
        if (state === "starting" && Date.now() - start < JOB_START_MS) continue;
      } catch (e) {
        if (e === "timeout") late++;
        else if (++misses >= 3) throw e;
        state = "running";
      }
      if (state === "done") break;
      if (state !== "running") throw t("v_unknown");
      if (Date.now() - start > JOB_LIMIT_MS) {
        await ex(head + drop + "; true", JOB_POLL_MS).catch(function () {});
        throw "timeout";
      }
    }
    return ex(head + "cat \"$J.out\"; cat \"$J.err\" >&2; r=$(cat \"$J.rc\"); " + drop + "; ( exit \"$r\" )");
  }

  function hasRoot() { return typeof ksu !== "undefined" && !!ksu.exec; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function stamp() {
    var d = new Date();
    return "" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
  }
  function kv(out) {
    var m = {};
    (out || "").split("\n").forEach(function (l) {
      var i = l.indexOf("=");
      if (i > 0) m[l.slice(0, i)] = l.slice(i + 1).trim();
    });
    return m;
  }
  async function readMarked(cmd, mark) {
    var out = await exJob(cmd);
    if ((out || "").indexOf(mark) < 0) throw t("v_unknown");
    return out;
  }
  function blank(v) { return v == null || v === "" || v === "null"; }
  function val(v) { return blank(v) ? null : String(v).trim(); }
  function protoVarints(hex) {
    var out = {}, b = [], i, x;
    if (!hex) return out;
    for (i = 0; i < hex.length; i += 2) b.push(parseInt(hex.substr(i, 2), 16));
    i = 0;
    while (i < b.length) {
      var tag = 0, s = 0;
      do { x = b[i++]; tag += (x & 0x7f) * Math.pow(2, s); s += 7; } while (x & 0x80 && i < b.length);
      var field = Math.floor(tag / 8), wt = tag & 7, v = 0;
      if (wt === 0) { s = 0; do { x = b[i++]; v += (x & 0x7f) * Math.pow(2, s); s += 7; } while (x & 0x80 && i < b.length); if (!(field in out)) out[field] = v; }
      else if (wt === 2) { s = 0; do { x = b[i++]; v += (x & 0x7f) * Math.pow(2, s); s += 7; } while (x & 0x80 && i < b.length); i += v; }
      else if (wt === 5) i += 4;
      else if (wt === 1) i += 8;
      else break;
    }
    return out;
  }
  function parsePayVerdicts(block) {
    var out = [];
    (block || "").split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return;
      var p = l.split("|");
      if (!p[0]) return;
      var f = protoVarints((p[1] && p[1].length) ? p[1] : p[2]);
      if (!(1 in f)) return;
      out.push({ pkg: p[0], allow: f[1] === 1, time: f[3] || null });
    });
    return out;
  }

  function truthy(v) {
    switch ((v == null ? "" : String(v)).trim().toLowerCase()) {
      case "1": case "true": case "yes": case "enabled": case "available": return true;
      case "0": case "false": case "no": case "disabled": return false;
      default: return null;
    }
  }

  function tsMs(ms) {
    ms = Number(ms);
    if (!ms || ms <= 0) return null;
    var d = new Date(ms);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  function tsSecs(s) { s = Number(s); return s ? tsMs(s * 1000) : null; }

  function durationSecs(secs) {
    secs = Number(secs);
    if (!secs || secs <= 0) return null;
    var d = Math.floor(secs / 86400), h = Math.floor((secs % 86400) / 3600), m = Math.floor((secs % 3600) / 60);
    var s = "";
    if (d > 0) s += d + "d ";
    if (h > 0) s += h + "h ";
    if (m > 0 || s === "") s += m + "m";
    return s.trim();
  }

  function tzLabel() {
    var off = -new Date().getTimezoneOffset();
    var sign = off >= 0 ? "+" : "-", a = Math.abs(off);
    var gmt = "GMT" + sign + pad(Math.floor(a / 60)) + ":" + pad(a % 60);
    try {
      var parts = new Intl.DateTimeFormat(undefined, { timeZoneName: "short" }).formatToParts(new Date());
      var tz = parts.filter(function (p) { return p.type === "timeZoneName"; })[0];
      if (tz && tz.value && !/GMT|UTC/.test(tz.value) && tz.value !== gmt) return gmt + " (" + tz.value + ")";
    } catch (e) {}
    return gmt;
  }

  function carrierLabel(name, mcc, mnc) {
    var nm = val(name); if (nm && nm.toLowerCase() === "null") nm = null;
    var mc = val(mcc), mn = val(mnc);
    if (nm && mc) return nm + " (" + mc + "/" + (mn || "") + ")";
    if (nm) return nm;
    if (mc) return mc + "/" + (mn || "");
    return null;
  }
  function propCarrier(nameRaw, numericRaw) {
    var name = val(nameRaw ? nameRaw.split(",")[0] : null);
    var numS = numericRaw ? numericRaw.split(",")[0].trim() : "";
    var num = numS.length >= 5 ? numS : null;
    return carrierLabel(name, num ? num.slice(0, 3) : null, num ? num.slice(3) : null);
  }
  function domainCarrier(domain) {
    if (blank(domain)) return null;
    var head = String(domain).split(".rcs.")[0];
    if (!head) return null;
    var token = head.split("-").pop().split(".").pop();
    if (!token) return null;
    return token.charAt(0).toUpperCase() + token.slice(1);
  }

  var PRE =
    "MOD=" + MOD + "\n" +
    "ABI=$(getprop ro.product.cpu.abi)\n" +
    "case \"$ABI\" in arm64*) A=arm64-v8a;; x86_64) A=x86_64;; x86) A=x86;; arm*) A=armeabi-v7a;; *) A=;; esac\n" +
    "sq() { $MOD/bin/$A/sqlite3 \"$@\"; }\n" +
    "Q=\"$0.copies\"\n" +
    "mkdir -p \"$Q\"\n" +
    "trap 'rm -rf $Q' EXIT\n";

  function cleanQ() { return "find $Q -name '*.db' -delete -o -name '*.db-wal' -delete -o -name '*.db-shm' -delete 2>/dev/null\n"; }
  function copyDb(src, name) {
    return "cp " + src + " $Q/" + name + ".db 2>/dev/null; [ -f " + src + "-wal ] && cp " + src + "-wal $Q/" + name + ".db-wal 2>/dev/null\n";
  }
  function line(key, expr) { return "v=$(" + expr + "); echo \"" + key + "=$v\"\n"; }

  function has(pkg) { return "[ -n \"$PL\" ] && echo \"$PL\" | grep -c \"^package:" + pkg + "\\$\""; }

  function enabled(pkg) {
    function listed(state) { return "pm list packages " + state + " --user 0 " + pkg + " 2>/dev/null </dev/null | grep -qx \"package:" + pkg + "\""; }
    return "if " + listed("-e") + "; then echo true; elif " + listed("-d") + "; then echo false; fi";
  }

  async function readRcs() {
    var cmd = PRE +
      "MSG=/data/data/com.google.android.apps.messaging\n" +
      "PREFS=$MSG/shared_prefs\n" +
      "BUG=$PREFS/bugle.xml\n" +
      "PH=$PREFS/PhenotypePrefs.xml\n" +
      "TEL=/data/user_de/0/com.android.providers.telephony/databases/telephony.db\n" +
      "PL=$(pm list packages --user 0 2>/dev/null </dev/null)\n" +
      copyDb("$MSG/databases/bugle_db", "b") +
      copyDb("$TEL", "t") +
      "DS=$(settings get global multi_sim_data_call 2>/dev/null)\n" +
      "case \"$DS\" in ''|*[!0-9]*) SW=\"\";; *) [ \"$(sq $Q/t.db \"SELECT COUNT(*) FROM siminfo WHERE _id=$DS\" 2>/dev/null)\" = \"1\" ] && SW=\"WHERE _id=$DS\" || SW=\"\";; esac\n" +
      "PV=\"\"\n" +
      "case \"$DS\" in ''|*[!0-9]*) ;; *) PV=$(ls \"$PREFS/provisioning_engine_state_cache_$DS.pref.xml\" 2>/dev/null | head -1);; esac\n" +
      "[ -n \"$PV\" ] || PV=$(ls $PREFS/provisioning_engine_state_cache_*.pref.xml 2>/dev/null | head -1)\n" +
      line("avail", "sq $Q/b.db \"SELECT p.is_rcs_available FROM self_participants s JOIN participants p ON p._id=s.participant_id LIMIT 1\" 2>/dev/null") +
      line("selfnum", "sq $Q/b.db \"SELECT p.normalized_destination FROM self_participants s JOIN participants p ON p._id=s.participant_id LIMIT 1\" 2>/dev/null") +
      line("cap", "sq $Q/b.db \"SELECT COUNT(*) FROM rcs_remote_capabilities_cache WHERE instr(rcs_capabilities, x'33677070')>0\" 2>/dev/null") +
      line("msglast", "sq $Q/b.db \"SELECT MAX(max(IFNULL(received_timestamp,0),IFNULL(sent_timestamp,0))) FROM messages WHERE message_protocol=3\" 2>/dev/null") +
      line("caplast", "sq $Q/b.db \"SELECT MAX(last_refresh_timestamp) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("uce", "sq $Q/t.db \"SELECT ims_rcs_uce_enabled FROM siminfo $SW LIMIT 1\" 2>/dev/null") +
      line("simname", "sq $Q/t.db \"SELECT carrier_name FROM siminfo $SW LIMIT 1\" 2>/dev/null") +
      line("simmcc", "sq $Q/t.db \"SELECT mcc_string FROM siminfo $SW LIMIT 1\" 2>/dev/null") +
      line("simmnc", "sq $Q/t.db \"SELECT mnc_string FROM siminfo $SW LIMIT 1\" 2>/dev/null") +
      line("mversion", "grep -oE \"mVersion&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("rcsstate", "grep -oE \"rcsState&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("cfgupd", "grep -oE \"mLastUpdateSecs&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("cfgval", "grep -oE \"mValiditySecs&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("tokenexp", "grep -oE \"mExpirationTime&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("invalid", "grep -oE \"invalidConfigReason&quot;:&quot;[^&]*\" \"$PV\" 2>/dev/null | sed \"s/.*&quot;//\" | head -1") +
      line("engine", "grep -oE \"provisioning_engine_state_key\\\">[^<]*\" \"$PV\" 2>/dev/null | sed \"s/.*>//\" | head -1") +
      line("mdomain", "grep -oE \"mDomain&quot;:&quot;[^&]*\" \"$PV\" 2>/dev/null | sed \"s/.*&quot;//\" | head -1") +
      line("provlast", "grep -oE \"name=\\\"last_provisioning_attempt_time_seconds_key\\\" value=\\\"-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("provnext", "grep -oE \"name=\\\"next_provisioning_attempt_time_seconds_key\\\" value=\\\"-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("fullsync", "grep -oE \"name=\\\"last_full_sync_time_millis\\\" value=\\\"-?[0-9]+\" \"$BUG\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("lastsync", "grep -oE \"name=\\\"last_sync_time_millis\\\" value=\\\"-?[0-9]+\" \"$BUG\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("rcsenabled", "grep -oE \"name=\\\"enable_rcs\\\" value=\\\"(true|false)\" \"$BUG\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("pev2", "grep -oE \"name=\\\"rcs_provisioning_status_pev2\\\" value=\\\"-?[0-9]+\" \"$BUG\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("configstate", "grep -oE \"mConfigState&quot;:-?[0-9]+\" \"$PV\" 2>/dev/null | sed \"s/.*://\" | head -1") +
      line("tachyon", "[ -s \"$BUG\" ] && { grep -q 'name=\"tachyon_registration_id\"' \"$BUG\" && echo true || echo false; }") +
      line("provraw", "base64 \"$PV\" 2>/dev/null | tr -d '\\n'") +
      line("flagen", "grep -oE \"RcsFlags__rcs_enabled\\\" value=\\\"(true|false)\" \"$PH\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("flagun", "grep -oE \"notify_backend_rcs_is_unavailable\\\" value=\\\"(true|false)\" \"$PH\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("magic", "grep -oE \"enable_magic_compose_conv_2\\\" value=\\\"(true|false)\" \"$PH\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("aicore", has("com.google.android.aicore")) +
      line("ims", has("com.google.android.ims")) +
      line("ent", enabled("com.android.imsserviceentitlement")) +
      line("gsmalpha", "getprop gsm.sim.operator.alpha") +
      line("gsmnum", "getprop gsm.sim.operator.numeric") +
      cleanQ();
    return kv(await readMarked(cmd, "gsmnum="));
  }

  async function readWallet() {
    var cmd = PRE +
      "GMS=/data/data/com.google.android.gms\n" +
      "TAP=$GMS/shared_prefs/com.google.android.gms.tapandpay.service.TapAndPayServiceStorage.xml\n" +
      "TAPSET=$GMS/shared_prefs/com.google.android.gms.tapandpay.settings.TapAndPaySettingsStorage.xml\n" +
      "PL=$(pm list packages --user 0 2>/dev/null </dev/null)\n" +
      "FL=$(pm list features 2>/dev/null </dev/null)\n" +
      line("nfc", "[ -n \"$FL\" ] && echo \"$FL\" | grep -c \"^feature:android.hardware.nfc\\$\"") +
      line("wpkg", has("com.google.android.apps.walletnfcrel")) +
      line("paypkg", has("com.google.android.apps.nbu.paisa.user")) +
      line("payblock", "f=$(ls -t /data/data/com.google.android.apps.nbu.paisa.user/files/.mfca/sessions/*/protoDataStore/account_state.pb 2>/dev/null | head -1); [ -z \"$f\" ] || grep -aoE \"PaisaErrorDetails[.]ErrorType[.][A-Z_]+\" \"$f\" | head -1 | sed \"s/.*[.]//\"") +
      line("paybt", "f=$(ls -t /data/data/com.google.android.apps.nbu.paisa.user/files/.mfca/sessions/*/protoDataStore/account_state.pb 2>/dev/null | head -1); [ -z \"$f\" ] || stat -c %Y \"$f\"") +
      line("qwpkg", has("com.android.systemui.plugin.globalactions.wallet")) +
      line("watt","grep -oE \"name=\\\"last_attestation_result\\\" value=\\\"(true|false)\" \"$TAP\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("wattt", "grep -oE \"name=\\\"last_attestation_result_time\\\" value=\\\"-?[0-9]+\" \"$TAP\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("wsvc", "grep -oE \"name=\\\"wallet_service_enabled\\\" value=\\\"(true|false)\" \"$TAP\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("wtap", "grep -oE \"name=\\\"tap_and_pay_enabled\\\" value=\\\"(true|false)\" \"$TAP\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("wpwd", "grep -oE \"name=\\\"was_password_sufficient\\\" value=\\\"(true|false)\" \"$TAP\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      line("wtok", "grep -oE \"name=\\\"device_had_token\\\" value=\\\"(true|false)\" \"$TAPSET\" 2>/dev/null | sed \"s/.*\\\"//\" | head -1") +
      "AP=$GMS/databases/android_pay\n" +
      "cp $AP $Q/ap.db 2>/dev/null; [ -f $AP-wal ] && cp $AP-wal $Q/ap.db-wal 2>/dev/null\n" +
      "echo '---PAYV---'\n" +
      "sq $Q/ap.db \"SELECT package_name||'|'||hex(package_allowlist_verdict)||'|'||hex(response_proto) FROM WhitelistVerdicts\" 2>/dev/null\n" +
      cleanQ();
    var out = await readMarked(cmd, "---PAYV---");
    var d = kv(out.split("---PAYV---")[0]);
    d.payv = parsePayVerdicts(out.split("---PAYV---")[1] || "");
    return d;
  }

  async function readAtt() {
    var cmd = PRE +
      "V=/data/data/com.android.vending/shared_prefs\n" +
      "DEV=/data/data/com.android.vending/files/finsky/shared/device_verification_valuestore.pb\n" +
      "DG=/data/data/com.google.android.gms/databases/dg.db\n" +
      "cp $DG $Q/dg.db 2>/dev/null; [ -f $DG-wal ] && cp $DG-wal $Q/dg.db-wal 2>/dev/null\n" +
      "echo '---TS---'\n" +
      "TS=$V/integrity_service_sharedprefs_timestamp_of_last_call.xml\n" +
      "cat $TS 2>/dev/null || { [ -d $V ] && [ ! -e $TS ]; } || echo VDUNREAD\n" +
      "echo '---CNT---'\n" +
      "cat $V/integrity_service_sharedprefs_number_of_calls_in_throttling_window.xml 2>/dev/null\n" +
      "echo '---CERT---'\n" +
      "od -An -tu1 -N2 \"$DEV\" 2>/dev/null\n" +
      "echo '---DG---'\n" +
      "sq $Q/dg.db \"SELECT a, b, h FROM main ORDER BY b DESC\" 2>/dev/null\n" +
      cleanQ();
    var out = await readMarked(cmd, "---DG---");
    var dgPart = out.split("---DG---")[1] || "";
    var beforeDg = out.split("---DG---")[0] || "";
    var certPart = beforeDg.split("---CERT---")[1] || "";
    var head = beforeDg.split("---CERT---")[0] || "";
    var parts = head.split("---CNT---");
    var tsBlock = (parts[0] || "").split("---TS---").pop();
    var cntBlock = parts[1] || "";
    var counts = {};
    (cntBlock.match(/<long name="([^"]+)" value="(\d+)"/g) || []).forEach(function (m) {
      var g = /<long name="([^"]+)" value="(\d+)"/.exec(m);
      if (g) counts[g[1]] = g[2];
    });
    var apps = [];
    (tsBlock.match(/<long name="([^"]+)" value="(\d+)"/g) || []).forEach(function (m) {
      var g = /<long name="([^"]+)" value="(\d+)"/.exec(m);
      if (g) apps.push({ pkg: g[1], ts: Number(g[2]), calls: counts[g[1]] || "-" });
    });
    apps.sort(function (a, b) { return b.ts - a.ts; });
    var ct = certPart.trim().split(/\s+/).filter(Boolean);
    var certified = (ct.length >= 2 && ct[0] === "8") ? (ct[1] === "1" ? "true" : "false") : null;
    var dg = [], dgSeen = {};
    dgPart.split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return;
      var p = l.split("|");
      if (p.length < 3) return;
      var h = Number(p[p.length - 1]), b = Number(p[p.length - 2]);
      var flow = p.slice(0, p.length - 2).join("|").split("/")[0];
      if (flow && !dgSeen[flow]) { dgSeen[flow] = 1; dg.push({ flow: flow, issued: b, expiry: h }); }
    });
    if (tsBlock.indexOf("VDUNREAD") >= 0) apps = null;
    return { apps: apps, certified: certified, droidGuard: dg };
  }

  async function readDiag() {
    var cmd = PRE +
      "MSG=/data/data/com.google.android.apps.messaging\n" +
      "PH=$MSG/shared_prefs/PhenotypePrefs.xml\n" +
      "TEL=/data/user_de/0/com.android.providers.telephony/databases/telephony.db\n" +
      "DG=/data/data/com.google.android.gms/databases/dg.db\n" +
      copyDb("$MSG/databases/bugle_db", "b") +
      copyDb("$TEL", "t") +
      copyDb("$DG", "dg") +
      "D30=\"$(( $(date +%s) - 2592000 ))000\"\n" +
      line("sqlver", "sq $Q/t.db \"SELECT sqlite_version()\" 2>/dev/null") +
      line("ptotal", "sq $Q/b.db \"SELECT COUNT(*) FROM participants\" 2>/dev/null") +
      line("pavail1", "sq $Q/b.db \"SELECT SUM(is_rcs_available=1) FROM participants\" 2>/dev/null") +
      line("captotal", "sq $Q/b.db \"SELECT COUNT(*) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("cap3gpp", "sq $Q/b.db \"SELECT SUM(instr(rcs_capabilities,x'33677070')>0) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("capfresh", "sq $Q/b.db \"SELECT SUM(last_refresh_timestamp>$D30) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("capmin", "sq $Q/b.db \"SELECT MIN(length(rcs_capabilities)) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("capmax", "sq $Q/b.db \"SELECT MAX(length(rcs_capabilities)) FROM rcs_remote_capabilities_cache\" 2>/dev/null") +
      line("rcsmsg", "sq $Q/b.db \"SELECT COUNT(*) FROM messages WHERE message_protocol=3\" 2>/dev/null") +
      line("simrows", "sq $Q/t.db \"SELECT COUNT(*) FROM siminfo\" 2>/dev/null") +
      line("datasub", "settings get global multi_sim_data_call 2>/dev/null") +
      line("dgcount", "sq $Q/dg.db \"SELECT COUNT(*) FROM main\" 2>/dev/null") +
      line("pkgmsg", "dumpsys package com.google.android.apps.messaging 2>/dev/null | grep -m1 versionName | cut -d= -f2") +
      line("pkggms", "dumpsys package com.google.android.gms 2>/dev/null | grep -m1 versionName | cut -d= -f2") +
      line("pkgvending", "dumpsys package com.android.vending 2>/dev/null | grep -m1 versionName | cut -d= -f2") +
      "echo '---TABLES---'\n" +
      "sq $Q/b.db \"SELECT name FROM sqlite_master WHERE type='table' ORDER BY name\" 2>/dev/null\n" +
      "echo '---DGTABLES---'\n" +
      "sq $Q/dg.db \"SELECT name FROM sqlite_master WHERE type='table' ORDER BY name\" 2>/dev/null\n" +
      "echo '---DGCOLS---'\n" +
      "sq $Q/dg.db \"SELECT name FROM pragma_table_info('main')\" 2>/dev/null\n" +
      "echo '---CPART---'\n" +
      "sq $Q/b.db \"SELECT name FROM pragma_table_info('participants')\" 2>/dev/null\n" +
      "echo '---CCAP---'\n" +
      "sq $Q/b.db \"SELECT name FROM pragma_table_info('rcs_remote_capabilities_cache')\" 2>/dev/null\n" +
      "echo '---CMSG---'\n" +
      "sq $Q/b.db \"SELECT name FROM pragma_table_info('messages')\" 2>/dev/null\n" +
      "echo '---CSELF---'\n" +
      "sq $Q/b.db \"SELECT name FROM pragma_table_info('self_participants')\" 2>/dev/null\n" +
      "echo '---CSIM---'\n" +
      "sq $Q/t.db \"SELECT name FROM pragma_table_info('siminfo')\" 2>/dev/null\n" +
      "echo '---PH---'\n" +
      "cat $PH 2>/dev/null\n" +
      "echo '---END---'\n" +
      cleanQ();
    var out = await readMarked(cmd, "---END---");
    var d = kv(out.split("---TABLES---")[0] || "");
    function blk(from, to) {
      var a = out.split(from)[1] || "";
      return to ? (a.split(to)[0] || "") : a;
    }
    function lines(b) {
      return (b || "").split("\n").map(function (s) { return s.trim().replace(/[0-9a-f]{16,}/g, "*"); }).filter(Boolean);
    }
    var tables = lines(blk("---TABLES---", "---DGTABLES---"));
    var dgTables = lines(blk("---DGTABLES---", "---DGCOLS---"));
    var dgCols = lines(blk("---DGCOLS---", "---CPART---"));
    var cPart = lines(blk("---CPART---", "---CCAP---"));
    var cCap = lines(blk("---CCAP---", "---CMSG---"));
    var cMsg = lines(blk("---CMSG---", "---CSELF---"));
    var cSelf = lines(blk("---CSELF---", "---CSIM---"));
    var cSim = lines(blk("---CSIM---", "---PH---"));
    var phBlk = blk("---PH---", "---END---");
    var flags = {};
    var fre = /name="(RcsFlags__[A-Za-z0-9_]+|notify_backend_rcs_is_unavailable)"\s+value="(true|false)"/g, fm;
    while ((fm = fre.exec(phBlk)) !== null) flags[fm[1]] = fm[2] === "true";

    var md = { opened: tables.length > 0, tables: tables };
    if (d.ptotal !== undefined && d.ptotal !== "") {
      md.participants = { total: jlong(d.ptotal), rcsAvailable1: jlong(d.pavail1) };
    }
    if (d.captotal !== undefined && d.captotal !== "") {
      md.capabilitiesCache = {
        total: jlong(d.captotal),
        withRcsTag3gpp: jlong(d.cap3gpp),
        freshLast30d: jlong(d.capfresh),
        blobMin: jlong(d.capmin),
        blobMax: jlong(d.capmax)
      };
    }
    md.rcsMessages = jlong(d.rcsmsg);
    md.columns = {
      participants: cPart,
      rcs_remote_capabilities_cache: cCap,
      messages: cMsg,
      self_participants: cSelf
    };

    var diag = { sqliteVersion: js(d.sqlver), messagesDb: md };
    if (phBlk.trim()) diag.phenotypeRcsFlags = flags;
    return Object.assign(diag, {
      telephonyDb: { siminfoRows: jlong(d.simrows), dataSub: jlong(d.datasub), columns: { siminfo: cSim } },
      droidguardDb: { tables: dgTables, mainColumns: dgCols, mainCount: jlong(d.dgcount) },
      packages: { messages: js(d.pkgmsg), gms: js(d.pkggms), vending: js(d.pkgvending) }
    });
  }

  function rcsHealth(d) {
    var enabled = truthy(d.rcsenabled);
    var version = parseInt(d.mversion, 10) || 0;
    if (enabled === false) return "off";
    if (version > 0 || parseInt(d.pev2, 10) === 3) return "connected";
    if (enabled !== null || [d.mversion, d.pev2, d.engine].some(function (v) { return !blank(v); })) return "setup";
    return "unknown";
  }

  function provConfig(provB64) {
    var out = {};
    if (!provB64) return out;
    var prov;
    try { prov = new TextDecoder().decode(Uint8Array.from(atob(provB64), function (c) { return c.charCodeAt(0); })); } catch (e) { return out; }
    var SK = /password|secret|token|user|identity|phone|iccid|msisdn|imsi|imei|cred|digest|cookie|acs|sip|uri|email|display/i;
    var SV = /cookie|secret|token|password|credential|@/i;
    var re = /&quot;(\w+)&quot;:(?:&quot;([^&]*)&quot;|(-?\d+)|(true|false))/g, m;
    while ((m = re.exec(prov)) !== null) {
      var key = m[1];
      if (key.length < 2 || SK.test(key)) continue;
      var raw = (m[2] !== undefined && m[2] !== "") ? m[2] : (m[3] !== undefined ? m[3] : m[4]);
      if (!raw || Object.prototype.hasOwnProperty.call(out, key) || SV.test(raw)) continue;
      var value = raw.indexOf("\\u") < 0 ? raw : raw.replace(/\\u([0-9a-fA-F]{4})/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); });
      out[key] = (value.replace(/\D/g, "").length >= 8) ? "[redacted]" : value;
    }
    return out;
  }

  function jb(raw) {
    var s = (raw == null ? "" : String(raw)).trim().toLowerCase();
    if (s === "1" || s === "true" || s === "yes" || s === "enabled" || s === "available") return true;
    if (s === "0" || s === "false" || s === "no" || s === "disabled") return false;
    if (s === "") return null;
    return raw;
  }
  function jn(raw) {
    if (raw == null) return null;
    var s = String(raw).trim();
    if (s === "") return null;
    return /^[+-]?\d+$/.test(s) ? parseInt(s, 10) : s;
  }
  function js(raw) {
    if (raw == null) return null;
    var s = String(raw);
    return s.trim() === "" ? null : s;
  }
  function jauto(v) { return v === "true" ? true : v === "false" ? false : /^[+-]?\d+$/.test(v) ? parseInt(v, 10) : v; }
  function jlong(raw) {
    var s = val(raw);
    return (s != null && /^[+-]?\d+$/.test(s)) ? parseInt(s, 10) : null;
  }

  function toneCls(t) { return t ? " " + t : ""; }

  function row(label, value, tone, meaning) {
    var v = blank(value) ? "<span class=\"muted\">-</span>" : esc(value);
    var vc = blank(value) ? "" : toneCls(tone);
    return "<div class=\"row\"><span class=\"said\">" + esc(label + ": " + (blank(value) ? "-" : value) + (meaning ? ". " + meaning : "")) + "</span>" +
      "<div class=\"k\" aria-hidden=\"true\"><div class=\"label\">" + esc(label) + "</div>" +
      (meaning ? "<div class=\"meaning\">" + esc(meaning) + "</div>" : "") +
      "</div><div class=\"v" + vc + "\" aria-hidden=\"true\">" + v + "</div></div>";
  }

  function boolRow(label, raw, meaning, trueGood, neutral) {
    if (trueGood === undefined) trueGood = true;
    var b = truthy(raw);
    var disp = b === true ? t("v_yes") : b === false ? t("v_no") : (blank(raw) ? t("v_unknown") : raw);
    var tone = (neutral || b === null) ? "" : (b === trueGood ? "good" : "bad");
    return row(label, disp, tone, meaning);
  }

  function imsRow(label, raw, meaning, conn) {
    if (!conn) return boolRow(label, raw, meaning);
    var b = truthy(raw);
    return row(label, b === true ? t("v_yes") : b === false ? t("v_no") : val(raw), "", meaning);
  }

  function chipTone(ok) { return ok === null ? "" : ok ? "good" : "warn"; }

  function strip(chips) {
    return "<div class=\"strip\">" + chips.map(function (c) {
      var state = t(c[1] === "good" ? "v_yes" : c[1] ? "v_no" : "v_unknown");
      return "<span class=\"chip\" role=\"img\" aria-label=\"" + esc(c[0] + ": " + state) + "\"><span class=\"dot " + c[1] + "\"></span>" + esc(c[0]) + "</span>";
    }).join("") + "</div>";
  }

  function tzFoot() { return "<div class=\"tzfoot\">" + esc(t("tz_footer", {tz: tzLabel()})) + "</div>"; }

  var revealed = false;

  function renderRcs(d) {
    var health = rcsHealth(d);
    var hWord = health === "connected" ? t("rcs_st_connected") : health === "off" ? t("rcs_st_off") : health === "setup" ? t("rcs_st_setup") : t("v_unknown");
    var hTone = health === "connected" ? "good" : health === "off" ? "bad" : health === "setup" ? "warn" : "";

    var carrier = carrierLabel(d.simname, d.simmcc, d.simmnc) ||
      propCarrier(d.gsmalpha, d.gsmnum) || domainCarrier(d.mdomain);

    var conn = health === "connected";
    var gem = health === "unknown" ? null : conn;
    var h = strip([[t("rcs_chip_active"), hTone], [t("rcs_chip_backend"), chipTone(conn || truthy(d.ims))], [t("rcs_chip_gemini"), chipTone(gem)], [t("rcs_chip_magic"), chipTone(truthy(d.magic))]]);

    if (health !== "connected" && d.mversion === "0") {
      h += "<div class=\"callout\">" + esc(t("rcs_callout_mversion_zero")) + "</div>";
    }

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("rcs_sec_status")) + "</div><div class=\"card\">";
    h += row(t("rcs_connected"), hWord, hTone, t("rcs_connected_m"));
    h += row(t("rcs_carrier"), carrier, "", t("rcs_carrier_m"));
    var av = truthy(d.avail);
    h += row(t("rcs_available"), av === true ? t("v_yes") : av === false ? t("v_no") : val(d.avail), "", t("rcs_available_m"));
    if (!blank(d.selfnum)) {
      var num = String(d.selfnum);
      var masked = "•••• " + num.slice(-4);
      h += "<div class=\"row\"><div class=\"k\"><div class=\"label\">" + esc(t("rcs_self_number")) +
        "</div><div class=\"meaning\">" + esc(t("rcs_self_number_m")) + "</div></div><div class=\"v\">" +
        "<span id=\"selfnum\" dir=\"ltr\">" + esc(revealed ? num : masked) + "</span> " +
        "<button class=\"reveal\" data-act=\"reveal\">" + esc(revealed ? t("action_hide") : t("action_reveal")) + "</button></div></div>";
    }
    h += row(t("rcs_state"), val(d.rcsstate), "", t("rcs_state_m"));
    h += row(t("rcs_cfg_version"), val(d.mversion), d.mversion === "0" ? (health === "connected" ? "" : "bad") : !blank(d.mversion) ? "good" : "", t("rcs_cfg_version_m"));
    var invalid = val(d.invalid);
    if (invalid && !/UNSPECIFIED$/.test(invalid)) {
      h += row(t("rcs_invalid_reason"), invalid.replace(/^INVALID_CONFIG_REASON_/, ""), "warn", t("rcs_invalid_reason_m"));
    }
    h += row(t("rcs_capable"), val(d.cap), "", t("rcs_capable_m"));
    h += imsRow(t("rcs_flag_enabled"), d.flagen, t("rcs_flag_enabled_m"), conn);
    if (health !== "connected") h += boolRow(t("rcs_flag_unavailable"), d.flagun, t("rcs_flag_unavailable_m"), false);
    h += imsRow(t("rcs_entitlement"), d.ent, t("rcs_entitlement_m"), true);
    h += imsRow(t("rcs_uce"), d.uce, t("rcs_uce_m"), conn);
    h += imsRow(t("rcs_ims_pkg"), d.ims, t("rcs_ims_pkg_m"), conn);
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("rcs_gemini_sec")) + "</div><div class=\"card\">";
    h += boolRow(t("rcs_magic_compose"), d.magic, t("rcs_magic_compose_m"));
    h += boolRow(t("rcs_aicore"), d.aicore, t("rcs_aicore_m"));
    h += row(t("rcs_gemini_chat"), gem === null ? t("v_unknown") : gem ? t("v_yes") : t("v_no"), chipTone(gem), t("rcs_gemini_chat_m"));
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("rcs_sec_times")) + "</div><div class=\"card\">";
    h += row(t("rcs_cfg_updated"), tsSecs(d.cfgupd), "", t("rcs_cfg_updated_m"));
    h += row(t("rcs_cfg_validity"), durationSecs(d.cfgval), "", t("rcs_cfg_validity_m"));
    h += row(t("rcs_token_exp"), tsMs(d.tokenexp), "", t("rcs_token_exp_m"));
    h += row(t("rcs_prov_last"), tsSecs(d.provlast), "", t("rcs_prov_last_m"));
    h += row(t("rcs_prov_next"), tsSecs(d.provnext), "", t("rcs_prov_next_m"));
    h += row(t("rcs_msg_last"), tsMs(d.msglast), "", t("rcs_msg_last_m"));
    h += row(t("rcs_cap_refresh"), tsMs(d.caplast), "", t("rcs_cap_refresh_m"));
    h += row(t("rcs_full_sync"), tsMs(d.fullsync), "", t("rcs_full_sync_m"));
    h += row(t("rcs_last_sync"), tsMs(d.lastsync), "", t("rcs_last_sync_m"));
    h += "</div>" + tzFoot();
    return h;
  }

  function renderWallet(d) {
    var watt = val(d.watt);
    var attested = watt;
    var at = truthy(attested);
    var attTone = at === true ? "good" : at === false ? "bad" : "";
    var nfc = truthy(d.nfc);

    var h = "<div class=\"toprow\">" +
      strip((blank(d.payblock) ? [] : [["Google Pay", "bad"]]).concat([[t("wallet_chip_attested"), attTone], [t("wallet_chip_nfc"), chipTone(nfc)]])) +
      "<div class=\"acts\"><button class=\"btn\" data-act=\"reset\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M23 4v6h-6\"></path><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"></path></svg>" + esc(t("wallet_reset_confirm")) + "</button>" +
      "<button class=\"iconbtn\" data-act=\"wallet-info\" title=\"" + esc(t("action_info")) + "\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 16v-4M12 8h.01\"></path></svg></button>" +
      "</div></div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("wallet_sec_device")) + "</div><div class=\"card\">";
    h += boolRow(t("wallet_nfc"), d.nfc, t("wallet_nfc_m"));
    h += boolRow(t("wallet_pkg"), d.wpkg, t("wallet_pkg_m"), true, true);
    h += boolRow(t("wallet_pay_pkg"), d.paypkg, t("wallet_pay_pkg_m"), true, true);
    h += boolRow(t("wallet_quick_pkg"), d.qwpkg, t("wallet_quick_pkg_m"), true, true);
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("wallet_sec_att")) + "</div><div class=\"card\">";
    h += row(t("wallet_pay_block"), d.payblock, blank(d.payblock) ? "" : "bad", t("wallet_pay_block_m"));
    if (!blank(d.payblock)) h += row(t("wallet_pay_block_time"), tsSecs(d.paybt), "", t("wallet_pay_block_time_m"));
    h += boolRow(t("wallet_attested"), attested, t("wallet_attested_m"));
    h += row(t("wallet_attested_time"), tsMs(d.wattt), "", t("wallet_attested_time_m"));
    h += boolRow(t("wallet_service"), d.wsvc, t("wallet_service_m"));
    h += boolRow(t("wallet_tapandpay"), d.wtap, t("wallet_tapandpay_m"));
    h += boolRow(t("wallet_password"), d.wpwd, t("wallet_password_m"));
    h += boolRow(t("wallet_token"), d.wtok, t("wallet_token_m"));
    var pv = d.payv || [];
    var pallowN = pv.filter(function (x) { return x.allow; }).length;
    h += boolRow(t("wallet_allowlist"), pv.length === 0 ? null : (pallowN === pv.length ? "true" : "false"), t("wallet_allowlist_m"));
    h += row(t("wallet_allowlist_count"), pv.length === 0 ? "-" : (pallowN + "/" + pv.length), "", t("wallet_allowlist_count_m"));
    h += "</div>" + tzFoot();
    return h;
  }

  var attQuery = "";

  function renderDg(data) {
    var h = "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("att_sec_cert")) + "</div><div class=\"card\">" +
      boolRow(t("att_cert"), data.certified, t("att_cert_m")) + "</div>";
    if (data.droidGuard && data.droidGuard.length) {
      h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("att_sec_dg")) + "</div>";
      h += "<div class=\"note\">" + esc(t("att_dg_intro")) + "</div>";
      h += "<div class=\"card\">";
      data.droidGuard.forEach(function (f) {
        h += row(f.flow, tsSecs(f.expiry), "", t("att_dg_valid", {duration: durationSecs(f.expiry - f.issued) || "-"}));
      });
      h += "</div>";
    }
    return h + tzFoot();
  }

  function renderAtt(data) {
    var apps = data.apps;
    var h = "<div class=\"toprow\"><div class=\"seclabel\" role=\"heading\" aria-level=\"2\" style=\"margin:9px 4px\">" + esc(t("att_sec_apps")) + "</div></div>";
    if (!apps || !apps.length) { return h + "<div class=\"note\">" + esc(t(apps ? "att_empty" : "v_unknown")) + "</div>"; }
    h += "<div class=\"note\">" + esc(t("att_intro")) + "</div>";
    h += "<div class=\"search\"><span class=\"lead\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"M21 21l-4.35-4.35\"></path></svg></span>" +
      "<input id=\"attq\" type=\"text\" aria-label=\"" + esc(t("att_search")) + "\" placeholder=\"" + esc(t("att_search")) + "\" value=\"" + esc(attQuery) + "\">" +
      "<button class=\"clear\" data-act=\"att-clear\" aria-label=\"" + esc(t("att_clear")) + "\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6L6 18M6 6l12 12\"></path></svg></button></div>";
    h += "<div id=\"attlist\">" + attList(apps) + "</div>" + tzFoot();
    return h;
  }

  var appInfoCache = {};
  var ATT_GLYPH = "<div class=\"glyph\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"3\"></rect><path d=\"M10 18h4\"></path></svg></div>";

  var infoJob = null, infoApps = null;
  function resolveAppInfo(apps) {
    infoApps = apps;
    if (!infoJob) infoJob = (async function () {
      var asked = {}, now;
      do { now = infoApps; await askAppInfo(now, asked); } while (now !== infoApps);
    })().finally(function () { infoJob = null; });
    return infoJob;
  }

  async function askAppInfo(apps, asked) {
    if (!apps || !apps.length) return;
    var pkgs = [];
    apps.forEach(function (a) {
      var p = String(a.pkg || "");
      if (/^[A-Za-z0-9._]+$/.test(p) && !appInfoCache[p] && !asked[p]) { asked[p] = true; pkgs.push(p); }
    });
    if (!pkgs.length) return;
    var cmd = "CLASSPATH=" + MOD + "/etc/vdgoogle_helper.dex app_process /system/bin ru.vd171.vdgoogle.Helper appinfo 0";
    pkgs.forEach(function (p) { cmd += " '" + p + "'"; });
    try {
      var r = JSON.parse(await exJob(cmd));
      if (r && r.ok && r.apps) {
        r.apps.forEach(function (ai) {
          if (ai && ai.package) appInfoCache[ai.package] = { label: ai.label || "", icon: (ai.icon && /^[A-Za-z0-9+/=]+$/.test(ai.icon)) ? ai.icon : "" };
        });
      }
    } catch (e) {}
  }

  function attList(apps) {
    var q = attQuery.trim().toLowerCase();
    var shown = q ? apps.filter(function (a) {
      var info = appInfoCache[a.pkg] || {};
      return a.pkg.toLowerCase().indexOf(q) >= 0 || (info.label || "").toLowerCase().indexOf(q) >= 0;
    }) : apps;
    return shown.map(function (a) {
      var info = appInfoCache[a.pkg] || {};
      var name = info.label || a.pkg;
      var glyph = info.icon
        ? "<div class=\"glyph\"><img src=\"data:image/png;base64," + info.icon + "\" alt=\"\" style=\"width:100%;height:100%;display:block;border-radius:9px\"></div>"
        : ATT_GLYPH;
      var sub = (info.label && info.label !== a.pkg) ? "<div class=\"meta\">" + esc(a.pkg) + "</div>" : "";
      return "<div class=\"appcard\">" + glyph +
        "<div style=\"flex:1 1 auto; min-width:0\"><div class=\"pkg\">" + esc(name) + "</div>" + sub +
        "<div class=\"meta\">" + esc(t("att_last_call", {time: tsMs(a.ts) || "-"})) + "</div>" +
        "<div class=\"meta\">" + esc(t("att_calls", {count: a.calls})) + "</div></div></div>";
    }).join("");
  }

  function aboutRow(ic, label, value, url, desc) {
    var cls = url ? "aboutrow link" : "aboutrow";
    var inner = "<span class=\"ic\">" + ic + "</span><div style=\"flex:1 1 auto; min-width:0\">" +
      (label ? "<div class=\"lbl\">" + esc(label) + "</div>" : "") +
      "<div class=\"val\">" + esc(value) + "</div>" +
      (desc ? "<div class=\"desc\">" + esc(desc) + "</div>" : "") + "</div>";
    return url
      ? "<div class=\"" + cls + "\" data-open=\"" + esc(url) + "\" role=\"link\" tabindex=\"0\">" + inner + "</div>"
      : "<div class=\"" + cls + "\">" + inner + "</div>";
  }

  var IC = {
    lock: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"></rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path></svg>",
    person: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"></path><circle cx=\"12\" cy=\"7\" r=\"4\"></circle></svg>",
    code: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 18l6-6-6-6M8 6l-6 6 6 6\"></path></svg>",
    gavel: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 13l-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10M12.8 7.2l4 4M19 11l-4-4M15 3l6 6\"></path></svg>",
    globe: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20\"></path></svg>",
    send: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z\"></path></svg>",
    chat: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"></path></svg>",
    mail: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect><path d=\"M22 6l-10 7L2 6\"></path></svg>",
    forum: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-9 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.5 8.5 0 0 1 12 3a8.38 8.38 0 0 1 9 8.5z\"></path></svg>",
    link: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1\"></path><path d=\"M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1\"></path></svg>",
    open: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"></path><path d=\"M15 3h6v6M10 14L21 3\"></path></svg>"
  };

  function renderAbout() {
    var opts = "<option value=\"\">" + esc(t("lang_system")) + "</option>";
    I18N.AVAILABLE.forEach(function (c) {
      var sel = (localStorageLang() === c) ? " selected" : "";
      opts += "<option value=\"" + c + "\"" + sel + ">" + esc(Shell.langLabel(c)) + "</option>";
    });

    var h = "<div class=\"callout\" style=\"background:var(--secondary-container); color:var(--on-secondary-container); border-left-color:var(--primary)\"><span class=\"ic\" style=\"flex:0 0 auto\">" + IC.lock + "</span><span>" + esc(t("about_no_internet")) + "</span></div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("action_language")) + "</div><div class=\"card\"><div class=\"row\"><div class=\"k\"><div class=\"label\" id=\"langlbl\">" + esc(t("lang_title")) + "</div></div><div class=\"v\"><select id=\"langsel\" aria-labelledby=\"langlbl\" data-cs style=\"font-family:inherit; font-size:14px; background:var(--surface-variant); color:var(--on-surface); border:none; border-radius:8px; padding:6px 8px\">" + opts + "</select></div></div></div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("ui_scale")) + "</div><div class=\"card\"><div class=\"row\"><div class=\"k\"><div class=\"label\">" + esc(t("ui_scale")) + "</div></div><div class=\"v\"><input type=\"range\" aria-label=\"" + esc(t("ui_scale")) + "\" data-scale min=\"0.85\" max=\"1.2\" step=\"0.05\" value=\"" + Shell.getScale() + "\" style=\"width:150px; accent-color:var(--primary)\"> <span data-scale-readout style=\"margin-left:8px; font-size:13px; color:var(--on-surface-variant)\">" + Math.round(Shell.getScale() * 100) + "%</span></div></div></div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("about_project")) + "</div><div class=\"card\">";
    h += aboutRow(IC.person, t("about_developer"), "VD171", "https://github.com/VD171");
    h += aboutRow(IC.code, t("about_source"), "github.com/VD171/VD-Google", "https://github.com/VD171/VD-Google");
    h += aboutRow(IC.gavel, t("about_license"), "GNU AGPL-3.0-or-later", null);
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("about_see_also")) + "</div><div class=\"card\">";
    h += aboutRow(IC.open, null, "VDInfos", "https://github.com/VD171/VD-Infos", t("about_seealso_vdinfos_desc"));
    h += aboutRow(IC.open, null, "VDBackup", "https://github.com/VD171/VD-Backup", t("about_seealso_vdbackup_desc"));
    h += aboutRow(IC.open, null, "COPG-VD", "https://github.com/VD171/COPG-VD", t("about_seealso_copgvd_desc"));
    h += aboutRow(IC.open, null, "VDdropbear", "https://github.com/VD171/VD-dropbear", t("about_seealso_vddropbear_desc"));
    h += aboutRow(IC.open, null, "VDInstaller", "https://github.com/VD171/VD-Installer", t("about_seealso_vdinstaller_desc"));
    h += aboutRow(IC.open, null, "VDLiveUpdate", "https://github.com/VD171/VDLiveUpdate", t("about_seealso_vdliveupdate_desc"));
    h += aboutRow(IC.open, null, "VDModules", "https://github.com/VD171/VD-Modules", t("about_seealso_vdmodules_desc"));
    h += aboutRow(IC.open, null, "build.prop (@VictorGabriel7Dev)", "https://github.com/VictorGabriel7Dev/build.prop", t("about_seealso_buildprop_desc"));
    h += aboutRow(IC.open, null, "mtproto-store (@VictorGabriel7Dev)", "https://github.com/VictorGabriel7Dev/mtproto-store", t("about_seealso_mtprotostore_desc"));
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("about_contacts")) + "</div><div class=\"card\">";
    h += aboutRow(IC.globe, null, "https://vd171.ru", "https://vd171.ru");
    h += aboutRow(IC.globe, null, "https://vd.priv8.ru", "https://vd.priv8.ru");
    h += aboutRow(IC.send, "Telegram", "@VD_Priv8", "https://t.me/VD_Priv8");
    h += aboutRow(IC.chat, "Discord", "@VD.Priv8", "https://discord.com/users/1296831918989639721");
    h += aboutRow(IC.mail, "E-mail", "vd.priv8@pm.me", "mailto:vd.priv8@pm.me");
    h += aboutRow(IC.forum, "XDA", "@VD171", "https://xdaforums.com/m/vd171.4699873/");
    h += aboutRow(IC.forum, "XDA thread", "VD-Google", "https://xdaforums.com/t/VD-Google.4803837/");
    h += aboutRow(IC.link, "GitHub", "@VD171", "https://github.com/VD171");
    h += "</div>";

    h += "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("about_support")) + "</div><div class=\"card\">";
    h += aboutRow(IC.open, null, "github.com/VD171/VD-Google/releases", "https://github.com/VD171/VD-Google/releases");
    h += aboutRow(IC.open, null, "@Priv8_VD on Telegram", "https://t.me/Priv8_VD");
    h += aboutRow(IC.open, null, "@RootDetected on Telegram", "https://t.me/RootDetected");
    h += aboutRow(IC.open, null, "@BlankAssistance on Telegram", "https://t.me/BlankAssistance");
    h += "</div>";
    h += "<p style=\"margin:24px 8px 8px; font-size:0.78rem; color:var(--on-variant); line-height:1.5\">" + esc(t("about_trademarks")) + "</p>";
    return h;
  }

  function localStorageLang() { try { return localStorage.getItem("vdgoogle_lang") || ""; } catch (e) { return ""; } }

  var view = document.getElementById("view");

  function spinner() { view.innerHTML = "<div class=\"spin\"><div></div></div>"; }

  var VDLU_STATE_DIR = STATE + "/vdlu";
  var _vdluInit = null;
  function activeLang() { return document.documentElement.getAttribute("lang") || "en"; }
  function loadVdluI18n(lang) {
    return new Promise(function (resolve) {
      if (!lang || lang === "en") return resolve(null);
      var file = (lang === "pt") ? "pt-BR" : lang;
      var g = "VDLU_I18N_" + file.toUpperCase().replace(/-/g, "_");
      if (typeof window[g] !== "undefined") return resolve(window[g]);
      var s = document.createElement("script");
      s.src = "vdlu-i18n/" + file + ".js";
      s.onload = function () { resolve((typeof window[g] !== "undefined") ? window[g] : null); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
  }
  function initVdlu() {
    if (!window.VDLU) return Promise.reject(new Error("VDLU unavailable"));
    if (_vdluInit) return _vdluInit;
    _vdluInit = loadVdluI18n(activeLang()).then(function (dict) {
      var opts = { exec: ex, moduleDir: MOD, vdluDir: VDLU_STATE_DIR, modid: "vdgoogle", module: "VDGoogle" };
      if (dict) opts.i18n = dict;
      VDLU.init(opts);
      VDLU.onWebUIOpen().catch(function () {});
    });
    _vdluInit.catch(function () { _vdluInit = null; });
    return _vdluInit;
  }
  function openUpdatesPanel() {
    initVdlu().then(function () {
      if (curTab === "updates") VDLU.mountUpdatesPanel("vdlu-updates");
    }).catch(function (e) {
      if (curTab === "updates") view.innerHTML = "<div class=\"note\">" + esc(errText(e)) + "</div>";
    });
  }
  document.addEventListener("webui:i18n-applied", function () {
    if (!_vdluInit) return;
    _vdluInit.then(function () { return loadVdluI18n(activeLang()); })
      .then(function (dict) { VDLU.applyI18n(dict || VDLU.i18n); }).catch(function () {});
  });

  function refreshAttList() {
    var list = document.getElementById("attlist");
    if (list) list.innerHTML = attList((cache.att && cache.att.apps) || []);
  }

  var inflight = {}, readGen = {};
  function fetchTab(key) {
    if (inflight[key]) return inflight[key];
    var gen = readGen[key] = (readGen[key] || 0) + 1;
    var p = (async function () {
      var d = key === "rcs" ? await readRcs() : key === "wallet" ? await readWallet() : await readAtt();
      if (key === "att") resolveAppInfo(d.apps).then(refreshAttList);
      return d;
    })();
    inflight[key] = p;
    p.then(function (d) { if (readGen[key] === gen) { cache[key] = d; delete inflight[key]; } },
      function () { if (readGen[key] === gen) { cache[key] = null; delete inflight[key]; } });
    return p;
  }
  function dropRead(key) { readGen[key] = (readGen[key] || 0) + 1; delete inflight[key]; cache[key] = null; }

  var loadSeq = 0;
  async function loadTab(tab, force) {
    var seq = ++loadSeq;
    curTab = tab;
    revealed = false;
    document.querySelectorAll(".tab").forEach(function (b) {
      var on = b.getAttribute("data-tab") === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on) b.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    view.setAttribute("aria-labelledby", "tab-" + tab);
    if (tab === "about") { view.innerHTML = renderAbout(); if (typeof csEnhance === "function") csEnhance(document.getElementById("langsel"), "cs-langtrig"); return; }
    if (!hasRoot()) { renderNoRoot(); return; }
    if (tab === "updates") { view.innerHTML = "<div id=\"vdlu-updates\"></div>"; openUpdatesPanel(); return; }
    var cacheKey = tab === "droidguard" ? "att" : tab;
    if (tab === "wallet" && resetting) { spinner(); return; }
    if (!force && cache[cacheKey] && !inflight[cacheKey]) { paint(tab); return; }
    spinner();
    try {
      await fetchTab(cacheKey);
      if (seq !== loadSeq) return;
      if (!cache[cacheKey]) { loadTab(tab, true); return; }
    } catch (e) {
      if (seq !== loadSeq) return;
      view.innerHTML = "<div class=\"note\">" + esc(errText(e)) + "</div><button class=\"btn\" data-act=\"retry\">" + esc(t("action_reload")) + "</button>";
      return;
    }
    paint(tab);
  }

  function paint(tab) {
    if (tab === "rcs") view.innerHTML = renderRcs(cache.rcs);
    else if (tab === "wallet") view.innerHTML = renderWallet(cache.wallet);
    else if (tab === "att") view.innerHTML = renderAtt(cache.att);
    else if (tab === "droidguard") view.innerHTML = renderDg(cache.att);
  }

  function renderNoRoot() {
    view.innerHTML = "<div class=\"seclabel\" role=\"heading\" aria-level=\"2\">" + esc(t("root_needed_title")) + "</div>" +
      "<div class=\"card\"><div class=\"row\"><div class=\"k\"><div class=\"meaning\">" + esc(t("root_needed_body")) +
      "</div></div></div></div>" +
      "<div class=\"note\">" + esc(t("root_needed_su")) + "</div>" +
      "<div style=\"margin:14px 4px\"><button class=\"btn\" data-act=\"retry\">" + esc(t("root_retry")) + "</button></div>";
  }

  var toastTimer = 0;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function openDialog(ov, first, buttons) {
    var prev = document.activeElement;
    var focusables = Array.prototype.slice.call(ov.querySelectorAll("button"));
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      e.preventDefault();
      var i = focusables.indexOf(document.activeElement), n = focusables.length;
      focusables[e.shiftKey ? (i <= 0 ? n - 1 : i - 1) : (i + 1) % n].focus();
    }
    var behind = document.querySelectorAll("body > :not(.overlay):not(.toast):not(script)");
    function setInert(on) { Array.prototype.forEach.call(behind, function (el) { el.inert = on; }); }
    function onBack() { close(true); }
    function close(viaBack) {
      ov.classList.remove("show");
      setInert(false);
      ov.onclick = null;
      buttons.forEach(function (b) { b.el.onclick = null; });
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onBack);
      if (viaBack !== true) { try { history.back(); } catch (e) {} }
      if (prev && prev.isConnected) prev.focus();
    }
    buttons.forEach(function (b) { b.el.onclick = function () { close(); if (b.run) b.run(); }; });
    ov.onclick = function (e) { if (e.target === ov) close(); };
    document.addEventListener("keydown", onKey);
    try { history.pushState({ dialog: 1 }, ""); window.addEventListener("popstate", onBack); } catch (e) {}
    ov.classList.add("show");
    setInert(true);
    first.focus();
  }

  function confirmDialog(title, msg, yes, no, onYes) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-msg").textContent = msg;
    var y = document.getElementById("confirm-yes"), n = document.getElementById("confirm-no");
    y.textContent = yes; n.textContent = no;
    openDialog(document.getElementById("confirm-ov"), n, [{ el: y, run: onYes }, { el: n }]);
  }

  function infoDialog(title, msg) {
    document.getElementById("info-title").textContent = title;
    document.getElementById("info-msg").textContent = msg;
    var c = document.getElementById("info-close");
    c.textContent = t("action_close");
    openDialog(document.getElementById("info-ov"), c, [{ el: c }]);
  }

  async function logAction(action, ok) {
    var entry = JSON.stringify({ time: tsMs(Date.now()), action: action, ok: ok, appVersion: APPVER });
    var entry64 = btoa(unescape(encodeURIComponent(entry)));
    try {
      await ex("umask 077; mkdir -p " + STATE + " && { printf '%s' '" + entry64 + "' | base64 -d; printf '\\n'; } >> " + STATE + "/actions.jsonl" +
        " && tail -n 200 " + STATE + "/actions.jsonl > " + STATE + "/actions.jsonl.tmp && mv -f " + STATE + "/actions.jsonl.tmp " + STATE + "/actions.jsonl");
    } catch (e) {}
  }

  async function writeFile(dir, name, text) {
    var bytes = unescape(encodeURIComponent(text)), b64 = btoa(bytes);
    var tmp = STATE + "/.export-" + Date.now().toString(36), out = shq(dir + "/" + name);
    try {
      await ex("umask 077; mkdir -p " + STATE + " && : > " + tmp);
      for (var i = 0; i < b64.length; i += 48000) await ex("printf '%s' '" + b64.slice(i, i + 48000) + "' >> " + tmp);
      var size = (await ex("umask 022; mkdir -p " + shq(dir) + " && base64 -d " + tmp + " > " + out + ".part && wc -c < " + out + ".part")).trim();
      if (Number(size) !== bytes.length) throw "short";
      await ex("mv -f " + out + ".part " + out);
    } finally {
      ex("rm -f " + tmp + " " + out + ".part").catch(function () {});
    }
  }

  var exporting = false;
  async function doExport() {
    if (exporting) return;
    exporting = true;
    var btn = document.getElementById("export");
    btn.setAttribute("aria-busy", "true");
    try {
      var r = await readRcs(), w = await readWallet();
      var dev = kv(await ex(
        "v=$(getprop ro.product.model); echo \"model=$v\"\n" +
        "v=$(getprop ro.product.manufacturer); echo \"man=$v\"\n" +
        "v=$(getprop ro.build.version.release); echo \"android=$v\"\n" +
        "v=$(getprop ro.build.version.sdk); echo \"sdk=$v\"\n"));
      var carrier = carrierLabel(r.simname, r.simmcc, r.simmnc) || propCarrier(r.gsmalpha, r.gsmnum) || domainCarrier(r.mdomain);
      var rh = rcsHealth(r);
      var rcsConn = rh === "connected" ? true : (rh === "off" || rh === "setup") ? false : null;
      var obj = {
        app: "VD Google",
        surface: "webui",
        schemaVersion: 2,
        rcsConnected: rcsConn,
        walletAttested: jb(w.watt),
        paymentAllowlisted: (function () { var p = w.payv || []; return p.length === 0 ? null : p.filter(function (x) { return x.allow; }).length === p.length; })(),
        version: APPVER,
        exportedAt: tsMs(Date.now()),
        timezone: tzLabel(),
        device: { manufacturer: js(dev.man), model: js(dev.model), androidRelease: js(dev.android), sdk: jn(dev.sdk) },
        rcs: {
          carrier: js(carrier),
          connected: rcsHealth(r),
          rcsEnabled: jb(r.rcsenabled),
          engineState: js(r.engine),
          provisioningStatusPev2: jn(r.pev2),
          transportRegistered: truthy(r.tachyon),
          available: jb(r.avail),
          state: jn(r.rcsstate),
          configVersion: jn(r.mversion),
          configState: jn(r.configstate),
          invalidConfigReason: js(r.invalid),
          capableContacts: jn(r.cap),
          featureEnabled: jb(r.flagen),
          markedUnavailable: jb(r.flagun),
          carrierEntitlement: jb(r.ent),
          presenceUce: jb(r.uce),
          imsServicePresent: truthy(r.ims),
          configUpdated: js(tsSecs(r.cfgupd)),
          configValidity: js(durationSecs(r.cfgval)),
          tokenExpiration: js(tsMs(r.tokenexp)),
          lastProvisioning: js(tsSecs(r.provlast)),
          nextProvisioning: js(tsSecs(r.provnext)),
          lastRcsMessage: js(tsMs(r.msglast)),
          capabilitiesRefreshed: js(tsMs(r.caplast)),
          fullSync: js(tsMs(r.fullsync)),
          lastSync: js(tsMs(r.lastsync))
        },
        wallet: {
          deviceAttested: jb(w.watt),
          lastChecked: js(tsMs(w.wattt)),
          nfcHardware: truthy(w.nfc),
          walletInstalled: truthy(w.wpkg),
          payInstalled: truthy(w.paypkg),
          payBlocked: js(w.payblock),
          payBlockedAt: js(blank(w.payblock) ? null : tsSecs(w.paybt)),
          quickAccessWallet: truthy(w.qwpkg),
          paymentAppsAllowlisted: (w.payv || []).filter(function (x) { return x.allow; }).length,
          paymentAppsChecked: (w.payv || []).length,
          walletService: jb(w.wsvc),
          tapAndPay: jb(w.wtap),
          screenLockAccepted: jb(w.wpwd),
          cardEverAdded: jb(w.wtok)
        }
      };
      var prov = provConfig(r.provraw);
      if (Object.keys(prov).length) {
        obj.rcs.provisioning = {};
        Object.keys(prov).forEach(function (k) { obj.rcs.provisioning[k] = jauto(prov[k]); });
      }
      obj.diagnostics = await readDiag();
      var name = "vdgoogle-" + stamp() + ".json";
      await writeFile("/sdcard/Download/VDGoogle", name, JSON.stringify(obj, null, 2));
      await logAction("export_json", true);
      toast("/sdcard/Download/VDGoogle/" + name);
    } catch (e) {
      await logAction("export_json", false);
      toast(errText(e));
    } finally {
      exporting = false;
      btn.removeAttribute("aria-busy");
    }
  }

  var resetting = false;
  async function resetWallet() {
    if (resetting) return;
    resetting = true;
    var ok = false, late = false;
    var tap = "/data/data/com.google.android.gms/shared_prefs/com.google.android.gms.tapandpay.service.TapAndPayServiceStorage.xml";
    if (curTab === "wallet") spinner();
    try {
      var out = await exJob([
        "umask 077; f='" + tap + "'; tmp=\"$f.vdtmp.$$\"",
        "[ -f \"$f\" ] || [ -f \"$f.bak\" ] || { echo VDFAIL; exit 0; }",
        "old=$(grep -o 'last_attestation_result_time\" value=\"[^\"]*\"' \"$f\" 2>/dev/null)",
        "for n in 1 2 3; do",
        "am force-stop com.google.android.gms >/dev/null 2>&1 || { echo VDFAIL; exit 0; }",
        "[ -f \"$f.bak\" ] && mv -f \"$f.bak\" \"$f\"",
        "grep -v 'name=\"last_attestation_result' \"$f\" > \"$tmp\" 2>/dev/null",
        "[ -s \"$tmp\" ] && cat \"$tmp\" > \"$f\"",
        "rm -f \"$tmp\"",
        "am force-stop com.google.android.gms >/dev/null 2>&1 || { echo VDFAIL; exit 0; }",
        "sleep 2",
        "[ -f \"$f\" ] && [ ! -f \"$f.bak\" ] || continue",
        "if [ -n \"$old\" ]; then grep -qF \"$old\" \"$f\"; else grep -q 'name=\"last_attestation_result' \"$f\"; fi || { echo VDOK; exit 0; }",
        "done",
        "echo VDFAIL"
      ].join("\n"));
      ok = (out || "").indexOf("VDOK") >= 0;
    } catch (e) { late = e === "timeout"; }
    await logAction("clear_wallet_last_checked", late ? null : ok);
    toast(late ? t("wallet_reset_btn") + ": " + t("v_unknown") : t(ok ? "wallet_reset_done" : "wallet_reset_failed"));
    resetting = false;
    dropRead("wallet");
    if (curTab === "wallet") await loadTab("wallet", true);
  }

  function applyChrome() {
    I18N.apply(document);
    document.getElementById("refresh").setAttribute("title", t("action_reload"));
    document.getElementById("export").setAttribute("title", t("action_export"));
    document.getElementById("theme").setAttribute("title", t("action_theme"));
  }

  document.getElementById("tabs").addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (b) loadTab(b.getAttribute("data-tab"), false);
  });
  document.getElementById("tabs").addEventListener("keydown", function (e) {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(e.key) < 0) return;
    var tabs = Array.prototype.slice.call(this.querySelectorAll(".tab"));
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    var fwd = (e.key === "ArrowRight") !== (getComputedStyle(this).direction === "rtl");
    var j = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (fwd ? 1 : -1) + tabs.length) % tabs.length;
    tabs[j].focus(); loadTab(tabs[j].getAttribute("data-tab"), false);
  });

  var SWIPE_TABS = ["about", "droidguard", "rcs", "wallet", "att", "updates"];
  (function () {
    var x0 = 0, y0 = 0, t0 = 0, skip = false;
    view.addEventListener("touchstart", function (e) {
      skip = !!e.target.closest("input, select, .cs-trigger");
      var p = e.changedTouches[0]; x0 = p.clientX; y0 = p.clientY; t0 = Date.now();
    }, { passive: true });
    view.addEventListener("touchend", function (e) {
      var p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0;
      if (getComputedStyle(view).direction === "rtl") dx = -dx;
      if (skip || Date.now() - t0 > 600 || Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
      var i = SWIPE_TABS.indexOf(curTab);
      if (i < 0) return;
      if (dx < 0 && i < SWIPE_TABS.length - 1) loadTab(SWIPE_TABS[i + 1], false);
      else if (dx > 0 && i > 0) loadTab(SWIPE_TABS[i - 1], false);
    }, { passive: true });
  })();

  document.getElementById("refresh").addEventListener("click", function () {
    this.classList.remove("spinning"); void this.offsetWidth; this.classList.add("spinning");
    var b = this; setTimeout(function () { b.classList.remove("spinning"); }, 1000);
    if (curTab === "about") return;
    loadTab(curTab, true);
  });

  document.getElementById("export").addEventListener("click", function () {
    if (hasRoot() && !exporting) confirmDialog(t("action_export"), t("export_warning"), t("action_export"), t("wallet_reset_cancel"), doExport);
  });

  document.getElementById("theme").addEventListener("click", function () {
    Shell.cycleTheme();
  });

  function openExt(el) {
    ex("am start -a android.intent.action.VIEW -d '" + el.getAttribute("data-open").replace(/'/g, "") + "'").catch(function () {});
  }

  view.addEventListener("keydown", function (e) {
    if (!e.isTrusted) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    var open = e.target.closest("[data-open]");
    if (open) { e.preventDefault(); openExt(open); }
  });

  view.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { if (!e.isTrusted) return; openExt(open); return; }
    var act = e.target.closest("[data-act]");
    if (!act) return;
    var a = act.getAttribute("data-act");
    if (a === "retry") { loadTab(curTab, true); }
    else if (a === "reveal") { revealed = !revealed; paint("rcs"); view.querySelector(".reveal").focus(); }
    else if (a === "reset") {
      confirmDialog(t("wallet_reset_btn"), t("wallet_reset_msg"), t("wallet_reset_confirm"), t("wallet_reset_cancel"), resetWallet);
    }
    else if (a === "wallet-info") { infoDialog(t("wallet_reset_btn"), t("wallet_reset_info")); }
    else if (a === "att-clear") { attQuery = ""; var inp = document.getElementById("attq"); if (inp) inp.value = ""; refreshAttList(); }
  });

  view.addEventListener("input", function (e) {
    if (e.target.id === "attq") {
      attQuery = e.target.value;
      refreshAttList();
    }
  });

  view.addEventListener("change", function (e) {
    if (e.target.id === "langsel") {
      var v = e.target.value;
      try { if (v) localStorage.setItem("vdgoogle_lang", v); else localStorage.removeItem("vdgoogle_lang"); } catch (ex) {}
      I18N.set(v || browserLang()).then(function () {
        applyChrome();
        loadTab(curTab, false);
        var trigger = view.querySelector(".cs-langtrig") || document.getElementById("langsel");
        if (trigger) trigger.focus();
      });
    }
  });

  function browserLang() {
    var n = (navigator.language || "en").toLowerCase();
    if (I18N.AVAILABLE.indexOf(n) >= 0) return n;
    var base = n.split("-")[0];
    if (base === "in") return "id";
    return I18N.AVAILABLE.indexOf(base) >= 0 ? base : "en";
  }

  (async function init() {
    I18N.primeFromCache();
    await I18N.init(localStorageLang() || browserLang());
    applyChrome();
    if (hasRoot()) {
      ex("grep '^version=' " + MOD + "/module.prop 2>/dev/null | cut -d= -f2")
        .then(function (v) { v = (v || "").trim(); if (v) { document.getElementById("ver").textContent = v; APPVER = v.replace(/^v/, ""); } })
        .catch(function () {});
    }
    loadTab(curTab, false);
    if (hasRoot()) initVdlu().catch(function () {});
  })();
})();
