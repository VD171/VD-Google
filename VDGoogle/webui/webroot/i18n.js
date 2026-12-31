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
// ======================================================================
//  webui/i18n.js :: canonical WebUI i18n engine (SSOT).
//
//  Vendored into each module's webroot. The logic is byte-identical across
//  modules; the module's own banner header replaces this one on vendor, and
//  webui-parity.sh compares banner-stripped. No per-module content lives here:
//  the localStorage namespace is window.__WEBUI_NS (set by the module's boot
//  script before this file loads), and the English fallback is window.__I18N_EN
//  (lang/en.js, loaded first).
//
//  Features: ${var} named interpolation, data-i18n / data-i18n-ph / data-i18n-title /
//  data-i18n-aria (aria-label), RTL direction (ar/fa), flash-free paint from localStorage cache (primeFromCache)
//  before the async refetch, language detect+persist (legacy in->id, iw->he).
//
//  SPDX-License-Identifier: Apache-2.0
//  Licensed under the Apache License, Version 2.0; a copy is at
//  http://www.apache.org/licenses/LICENSE-2.0
//
//  Identity-neutral: this shared engine carries no account name.
// ======================================================================
(function (w) {
  "use strict";
  var NS = w.__WEBUI_NS || "webui";
  var AVAILABLE = ["en", "ar", "cs", "de", "es", "fa", "fr", "hi", "id", "it", "ja",
                   "ko", "nl", "pl", "pt", "ru", "sv", "th", "tr", "uk", "vi", "zh"];
  var RTL = { ar: 1, fa: 1 };
  var EN = w.__I18N_EN || {};
  var strings = Object.assign({}, EN);
  var shown = "en";   // the language on screen
  var reqSeq = 0;   // language-switch sequence: only the latest-REQUESTED locale may paint, not the latest to RESOLVE

  var mem = {};   // storage can be blocked or full: the choice still holds until the page closes
  function lsGet(k) { try { return k in mem ? mem[k] : localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { mem[k] = String(v); try { localStorage.setItem(k, v); } catch (e) {} }

  function t(key, vars) {
    var s = (strings[key] != null && strings[key] !== "") ? strings[key]
          : (EN[key] != null && EN[key] !== "") ? EN[key] : key;   // empty value falls back to EN, then to the key
    if (!vars) return s;
    // In a right-to-left language an inserted value (an app name, a path, "1.2 GB", a phone number) can be drawn
    // out of order beside the text around it. Each one goes in as its own run (U+2068 ... U+2069), unless it
    // lands inside a tag, where it is an attribute and not text on screen.
    var iso = !!RTL[shown];
    for (var k in vars) {
      var v = vars[k] == null ? "" : String(vars[k]), parts = s.split("${" + k + "}"), out = parts[0];   // missing var -> "", never the literal "undefined"
      for (var i = 1; i < parts.length; i++) {
        var plain = !iso || v === "" || out.lastIndexOf("<") > out.lastIndexOf(">");
        out += (plain ? v : "\u2068" + v + "\u2069") + parts[i];
      }
      s = out;
    }
    return s;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = t(e.getAttribute("data-i18n")); });
    root.querySelectorAll("[data-i18n-ph]").forEach(function (e) { e.setAttribute("placeholder", t(e.getAttribute("data-i18n-ph"))); });
    root.querySelectorAll("[data-i18n-title]").forEach(function (e) { e.setAttribute("title", t(e.getAttribute("data-i18n-title"))); });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.getAttribute("data-i18n-aria"))); });
    // Notify embedded widgets (e.g. the VDLU updater) that the language repainted, so they re-render
    // their own nodes without a re-init. Full-document apply only (a scoped root apply is a sub-paint).
    // A module's glue listens and maps the shell strings to the widget: e.g.
    //   document.addEventListener("webui:i18n-applied", function(){ if (window.VDLU) VDLU.applyI18n(vdluStrings()); });
    if (root === document) { try { document.dispatchEvent(new CustomEvent("webui:i18n-applied")); } catch (e) {} }
  }

  function setDir(code) {
    var el = document.documentElement;
    el.setAttribute("lang", code);
    el.setAttribute("dir", RTL[code] ? "rtl" : "ltr");
  }

  function systemLang() {
    var n = (navigator.language || "en").split(/[-_]/)[0].toLowerCase();   // the whole code: "kok" is not "ko"
    if (n === "in") n = "id";
    if (n === "iw") n = "he";
    return AVAILABLE.indexOf(n) >= 0 ? n : "en";
  }
  function detect() {   // the language last shown, else the system one
    var last = lsGet(NS + "_i18n_last");
    return (last && AVAILABLE.indexOf(last) >= 0) ? last : systemLang();
  }

  function set(code) {
    // "auto" follows the SYSTEM language (not the last one shown, or "auto" could never leave an earlier
    // manual choice). Any other unknown code means detect(), never a silent English fallback.
    if (code === "auto") code = systemLang();
    else if (AVAILABLE.indexOf(code) < 0) code = detect();
    var myReq = ++reqSeq;   // every switch supersedes the pending ones, English included
    if (code === "en") {
      strings = Object.assign({}, EN); shown = "en"; setDir("en"); lsSet(NS + "_i18n_last", "en"); apply();
      return Promise.resolve();
    }
    var cached = lsGet(NS + "_i18n_" + code), painted = false;
    if (cached) {
      try {
        strings = Object.assign({}, EN, JSON.parse(cached)); painted = true; shown = code;
        setDir(code); lsSet(NS + "_i18n_last", code);   // before apply(): its listeners read detect()
        apply();
      } catch (e) {}
    }
    return fetch("lang/" + code + ".json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) {
        if (myReq !== reqSeq) return;   // a newer language was requested meanwhile: drop this stale result
        var fresh = JSON.stringify(j);
        if (painted && fresh === cached) return;   // already on screen: no second repaint
        strings = Object.assign({}, EN, j); shown = code; setDir(code);
        lsSet(NS + "_i18n_" + code, fresh); lsSet(NS + "_i18n_last", code); apply();
      })
      // nothing to show for it: stay on the language already on screen
      .catch(function () { if (myReq !== reqSeq) return; if (!painted) { setDir(shown); apply(); } });
  }

  function primeFromCache() {
    var last = lsGet(NS + "_i18n_last");
    if (!last || last === "en" || AVAILABLE.indexOf(last) < 0) return;
    var cached = lsGet(NS + "_i18n_" + last);
    if (cached) { try { strings = Object.assign({}, EN, JSON.parse(cached)); shown = last; setDir(last); apply(); } catch (e) {} }
  }

  function init(code) { return set(code || detect()); }

  w.I18N = {
    AVAILABLE: AVAILABLE, RTL: RTL,
    t: t, apply: apply, set: set, init: init, primeFromCache: primeFromCache, detect: detect
  };
})(window);
