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
package ru.vd171.vdgoogle.util

import android.content.res.Resources
import android.app.LocaleManager
import android.content.Context
import android.content.res.Configuration
import android.os.Build
import android.os.LocaleList
import java.util.Locale

object LocalePrefs {

    private const val PREF = "settings"
    private const val KEY_LANG = "lang"
    private const val KEY_CHOSEN = "lang_chosen"

    val LANGUAGES: List<Pair<String, String>> = listOf(
        "" to "",
        "en" to "English",
        "ar" to "العربية",
        "cs" to "Čeština",
        "de" to "Deutsch",
        "es" to "Español",
        "fa" to "فارسی",
        "fr" to "Français",
        "hi" to "हिन्दी",
        "id" to "Bahasa Indonesia",
        "it" to "Italiano",
        "ja" to "日本語",
        "ko" to "한국어",
        "nl" to "Nederlands",
        "pl" to "Polski",
        "pt" to "Português",
        "ru" to "Русский",
        "sv" to "Svenska",
        "th" to "ไทย",
        "tr" to "Türkçe",
        "uk" to "Українська",
        "vi" to "Tiếng Việt",
        "zh" to "中文",
    )

    private fun sp(c: Context) = c.getSharedPreferences(PREF, Context.MODE_PRIVATE)

    private fun manager(c: Context): LocaleManager? =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) c.getSystemService(LocaleManager::class.java) else null

    private fun saved(c: Context): String =
        normalize(runCatching { sp(c).getString(KEY_LANG, "") ?: "" }.getOrDefault(""))

    private fun normalize(code: String) = if (code == "in") "id" else code

    fun lang(c: Context): String {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return saved(c)
        val locales = manager(c)?.applicationLocales ?: return ""
        return if (locales.isEmpty) "" else normalize(locales[0].language)
    }

    fun setLang(c: Context, code: String) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            manager(c)?.applicationLocales = LocaleList.forLanguageTags(code)
        } else {
            sp(c).edit().putString(KEY_LANG, code).apply()
        }
    }

    fun migrate(c: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return
        val code = saved(c)
        if (code.isEmpty()) return
        sp(c).edit().remove(KEY_LANG).apply()
        if (lang(c).isEmpty()) setLang(c, code)
    }

    fun chosen(c: Context): Boolean = runCatching { sp(c).getBoolean(KEY_CHOSEN, false) }.getOrDefault(false)

    fun markChosen(c: Context) = runCatching { sp(c).edit().putBoolean(KEY_CHOSEN, true).apply() }.let {}

    fun wrap(base: Context): Context {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) return base
        val code = saved(base)
        if (code.isEmpty()) {
            Locale.setDefault(Resources.getSystem().configuration.locales[0])
            return base
        }
        val locale = Locale(code)
        Locale.setDefault(locale)
        val cfg = Configuration(base.resources.configuration)
        cfg.setLocale(locale)
        return base.createConfigurationContext(cfg)
    }
}
