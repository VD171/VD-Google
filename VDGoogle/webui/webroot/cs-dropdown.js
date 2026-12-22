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
/* VDLU fleet :: custom themed dropdown (cs-dropdown) - CANONICAL REFERENCE
 *
 * Themed replacement for the native <select> popup (see cs-dropdown.css). The <select> stays the
 * data model (value / options / change events); this only overlays a trigger + a body-appended
 * panel, so the existing fetch/config logic is unchanged.
 *
 * VENDORED SHARED (STANDARDS 20, $SHARED): each module carries its own copy, vendored BYTE-IDENTICAL
 * in the body from this canonical; it loads ONCE as its own <script> (load order: after i18n.js,
 * before vdlu.js) and exposes csEnhance/csSync/csEnhanceAll globally. On load it AUTO-ENHANCES every
 * static <select data-cs> (baseClass = the data-cs value, default 'version-select'), so a module cannot
 * ship an unenhanced themed select by forgetting the wiring; csEnhance is idempotent (re-sync if already
 * on, and a later explicit baseClass still wins). A select valued ASYNC after load needs the module to
 * csSync(sel) after setting .value (a programmatic .value fires no change/childList). Dynamically-built
 * selects are enhanced by their builder's csEnhance call. Do not diverge the body; change the canonical
 * and re-vendor.
 *
 * baseClass = the module's base control class the trigger should reuse (default 'version-select'; the
 * VDLU widget passes 'vdlu-sel'). The VDLU widget (vdlu.js) CALLS this shared csEnhance -- it does NOT
 * ship its own copy (a second top-level `let csPanel` would collide). The widget guards the call
 * (`if (typeof csEnhance === 'function')`) for a module that ships vdlu.js but not yet this $SHARED file.
 */
let csPanel = null;
function csClose() {
    if (!csPanel) return;
    csPanel.trig.classList.remove('cs-open');
    csPanel.panel.remove();
    csPanel = null;
}
function csSync(sel) {
    const trig = sel && sel._csTrig;
    if (!trig) return;
    const o = sel.options[sel.selectedIndex];
    trig.textContent = o ? o.textContent : '';
}
function csEnhance(sel, baseClass) {
    if (!sel) return;
    if (sel.dataset.csOn) {                           // already enhanced: resync, and (migration-safe) let a
        if (baseClass && sel._csTrig) {               // later EXPLICIT baseClass update the trigger's class, so
            const open = sel._csTrig.classList.contains('cs-open');   // a module that still passes it in JS wins
            sel._csTrig.className = baseClass + ' cs-trigger' + (open ? ' cs-open' : '');  // over the auto-enhance default
        }
        csSync(sel); return;
    }
    sel.dataset.csOn = '1';
    sel.style.display = 'none';
    const trig = document.createElement('button');
    trig.type = 'button';
    trig.className = (baseClass || 'version-select') + ' cs-trigger';
    sel.parentNode.insertBefore(trig, sel);
    sel._csTrig = trig;
    trig.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = csPanel && csPanel.sel === sel;
        csClose();
        if (!wasOpen) csOpen(sel, trig);
    });
    sel.addEventListener('change', () => csSync(sel));          // sync on any change (ours or code's)
    new MutationObserver(() => csSync(sel)).observe(sel, { childList: true });  // sync on repopulate
    csSync(sel);
}
function csOpen(sel, trig) {
    const panel = document.createElement('div');
    panel.className = 'cs-panel';
    panel.addEventListener('click', (e) => e.stopPropagation());
    Array.from(sel.options).forEach((o, i) => {
        const el = document.createElement('div');
        el.className = 'cs-opt' + (i === sel.selectedIndex ? ' cs-sel' : '');
        el.textContent = o.textContent;
        el.addEventListener('click', () => {
            if (sel.value !== o.value) {
                sel.value = o.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            csSync(sel);
            csClose();
        });
        panel.appendChild(el);
    });
    document.body.appendChild(panel);
    const r = trig.getBoundingClientRect();
    panel.style.minWidth = r.width + 'px';
    const pw = panel.offsetWidth, ph = panel.offsetHeight;
    let left = r.left;
    if (left + pw > window.innerWidth - 8) left = window.innerWidth - pw - 8;
    panel.style.left = Math.max(8, left) + 'px';
    const below = window.innerHeight - r.bottom;
    panel.style.top = (below < ph + 8 && r.top > below ? r.top - ph - 4 : r.bottom + 4) + 'px';
    trig.classList.add('cs-open');
    csPanel = { sel, trig, panel };
    const cur = panel.querySelector('.cs-sel');
    if (cur) cur.scrollIntoView({ block: 'nearest' });
}
document.addEventListener('click', csClose);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') csClose(); });
window.addEventListener('scroll', (e) => { if (csPanel && csPanel.panel.contains(e.target)) return; csClose(); }, true);
window.addEventListener('resize', csClose);

// Canonical auto-enhance: enhance every static <select data-cs> on load, so a module CANNOT ship an
// unenhanced themed select by forgetting to wire csEnhance (a native <select> breaks the theme, STANDARDS
// 20). Idempotent, so a module that also calls csEnhance explicitly is unaffected and an explicit baseClass
// still wins. The baseClass is the data-cs VALUE (data-cs="vdlu-sel"), default 'version-select'. A select
// whose options/value are set ASYNC (after load) still needs the module to re-sync AFTER the update:
// csEnhance observes childList (repopulation) and 'change', but a programmatic `.value =` fires neither, so
// the module must call csSync(sel) (or csEnhance(sel)) after setting the value. Dynamically-built selects
// (e.g. the VDLU widget's) are enhanced by their builder's own csEnhance call, not this static pass.
function csEnhanceAll(root) {
    (root || document).querySelectorAll('select[data-cs]').forEach((s) => csEnhance(s, s.dataset.cs || undefined));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => csEnhanceAll());
else csEnhanceAll();
