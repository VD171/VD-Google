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
package ru.vd171.vdgoogle.data

import ru.vd171.vdgoogle.root.RootRepo

private const val MSG = "/data/data/com.google.android.apps.messaging"
private const val BUGLE = "$MSG/databases/bugle_db"
private const val PREFS = "$MSG/shared_prefs"
private const val GMS = "/data/data/com.google.android.gms"
private const val TAP = "$GMS/shared_prefs/com.google.android.gms.tapandpay.service.TapAndPayServiceStorage.xml"
private const val TAP_SET = "$GMS/shared_prefs/com.google.android.gms.tapandpay.settings.TapAndPaySettingsStorage.xml"
private const val DG_DB = "$GMS/databases/dg.db"
private const val ANDROID_PAY = "$GMS/databases/android_pay"
private const val VENDING = "/data/data/com.android.vending/shared_prefs"
private const val DEVVERIFY = "/data/data/com.android.vending/files/finsky/shared/device_verification_valuestore.pb"
private const val TELEPHONY = "/data/user_de/0/com.android.providers.telephony/databases/telephony.db"

private fun longPref(xml: String?, name: String): Long? =
    xml?.let { Regex("name=\"" + Regex.escape(name) + "\"\\s+value=\"(-?\\d+)\"").find(it)?.groupValues?.get(1)?.toLongOrNull() }

private fun boolPref(xml: String?, name: String): String? =
    xml?.let { Regex("name=\"" + Regex.escape(name) + "\"\\s+value=\"(true|false)\"").find(it)?.groupValues?.get(1) }

private fun intPref(xml: String?, name: String): String? =
    xml?.let { Regex("name=\"" + Regex.escape(name) + "\"\\s+value=\"(-?\\d+)\"").find(it)?.groupValues?.get(1) }

private fun strPref(xml: String?, name: String): String? =
    xml?.let { Regex("<string name=\"" + Regex.escape(name) + "\">([^<]*)</string>").find(it)?.groupValues?.get(1)?.takeIf { s -> s.isNotBlank() } }

private fun hasPref(xml: String?, name: String): Boolean =
    xml?.let { Regex("name=\"" + Regex.escape(name) + "\"").containsMatchIn(it) } ?: false

private fun jsonInt(xml: String?, field: String): String? =
    xml?.let { Regex("&quot;" + Regex.escape(field) + "&quot;:(-?\\d+)").find(it)?.groupValues?.get(1) }

private fun jsonStr(xml: String?, field: String): String? =
    xml?.let { Regex("&quot;" + Regex.escape(field) + "&quot;:&quot;([^&]*)&quot;").find(it)?.groupValues?.get(1)?.takeIf { s -> s.isNotBlank() } }

private val SENSITIVE_KEY = Regex("password|secret|token|user|identity|phone|iccid|msisdn|imsi|imei|cred|digest|cookie|acs|sip|uri|email|display", RegexOption.IGNORE_CASE)
private val SENSITIVE_VALUE = Regex("cookie|secret|token|password|credential|@", RegexOption.IGNORE_CASE)

private fun unescapeUnicode(s: String): String =
    if (!s.contains("\\u")) s
    else Regex("\\\\u([0-9a-fA-F]{4})").replace(s) { m -> m.groupValues[1].toInt(16).toChar().toString() }

private fun provConfig(prov: String?): Map<String, String> {
    if (prov == null) return emptyMap()
    val out = LinkedHashMap<String, String>()
    Regex("&quot;(\\w+)&quot;:(?:&quot;([^&]*)&quot;|(-?\\d+)|(true|false))").findAll(prov).forEach { m ->
        val key = m.groupValues[1]
        if (key.length < 2 || SENSITIVE_KEY.containsMatchIn(key)) return@forEach
        val raw = m.groupValues[2].ifEmpty { m.groupValues[3].ifEmpty { m.groupValues[4] } }
        if (raw.isBlank() || key in out || SENSITIVE_VALUE.containsMatchIn(raw)) return@forEach
        val value = unescapeUnicode(raw)
        out[key] = if (value.count { it.isDigit() } >= 8) "[redacted]" else value
    }
    return out
}

private fun firstCell(rows: List<String>): String? =
    rows.firstOrNull()?.substringBefore('\t')?.takeIf { it.isNotBlank() }

private fun carrierLabel(name: String?, mcc: String?, mnc: String?): String? {
    val nm = name?.trim()?.takeIf { it.isNotBlank() && !it.equals("null", true) }
    val mc = mcc?.trim()?.takeIf { it.isNotBlank() }
    val mn = mnc?.trim()?.takeIf { it.isNotBlank() }
    return when {
        nm != null && mc != null -> "$nm ($mc/${mn.orEmpty()})"
        nm != null -> nm
        mc != null -> "$mc/${mn.orEmpty()}"
        else -> null
    }
}

private fun propCarrier(nameRaw: String?, numericRaw: String?): String? {
    val name = nameRaw?.substringBefore(',')?.trim()?.takeIf { it.isNotBlank() }
    val num = numericRaw?.substringBefore(',')?.trim()?.takeIf { it.length >= 5 }
    return carrierLabel(name, num?.take(3), num?.drop(3))
}

private fun domainCarrier(domain: String?): String? {
    val head = domain?.substringBefore(".rcs.")?.takeIf { it.isNotBlank() } ?: return null
    val token = head.substringAfterLast('-').substringAfterLast('.').takeIf { it.isNotBlank() } ?: return null
    return token.replaceFirstChar { it.uppercase() }
}

object Root {
    @Volatile private var pkgList: List<String>? = null

    fun invalidatePkgCache() { pkgList = null }

    suspend fun text(path: String): String? = RootRepo.readText(path)

    suspend fun glob(pattern: String): String? =
        RootRepo.exec("ls -1 $pattern 2>/dev/null")?.lineSequence()?.map { it.trim() }?.firstOrNull { it.isNotEmpty() }

    suspend fun present(pkg: String): Boolean? {
        val list = pkgList ?: RootRepo.exec("pm list packages --user 0")
            ?.lineSequence()?.mapNotNull { it.removePrefix("package:").trim().ifEmpty { null } }?.toList()
            ?.takeIf { it.isNotEmpty() }?.also { pkgList = it }
            ?: return null
        return pkg in list
    }

    suspend fun enabled(pkg: String): Boolean? {
        suspend fun listed(state: String): Boolean =
            RootRepo.exec("pm list packages $state --user 0 $pkg")?.lineSequence()?.any { it.trim() == "package:$pkg" } == true
        return if (listed("-e")) true else if (listed("-d")) false else null
    }

    suspend fun apkMap(): Map<String, String> {
        val out = HashMap<String, String>()
        val ls = RootRepo.exec("ls -d /data/app/*/base.apk /data/app/*/*/base.apk 2>/dev/null") ?: return out
        ls.lineSequence().map { it.trim() }.filter { it.endsWith("/base.apk") }.forEach { path ->
            val dir = path.removeSuffix("/base.apk").substringAfterLast('/')
            val pkg = dir.substringBefore('-')
            if (pkg.isNotEmpty() && pkg !in out) out[pkg] = path
        }
        return out
    }
}

object RcsReader {
    suspend fun load(): RcsData {
        val self = RootRepo.queryDb(BUGLE, "SELECT p.is_rcs_available, p.normalized_destination FROM self_participants s JOIN participants p ON p._id=s.participant_id")
        val selfRow = self.firstOrNull()?.split('\t')
        val cap = firstCell(RootRepo.queryDb(BUGLE, "SELECT COUNT(*) FROM rcs_remote_capabilities_cache WHERE instr(rcs_capabilities, x'33677070')>0"))
        val msgLast = firstCell(RootRepo.queryDb(BUGLE, "SELECT MAX(max(IFNULL(received_timestamp,0), IFNULL(sent_timestamp,0))) FROM messages WHERE message_protocol=3"))?.toLongOrNull()
        val capLast = firstCell(RootRepo.queryDb(BUGLE, "SELECT MAX(last_refresh_timestamp) FROM rcs_remote_capabilities_cache"))?.toLongOrNull()
        val dataSub = RootRepo.exec("settings get global multi_sim_data_call")?.trim()?.toIntOrNull()?.takeIf { it > 0 }
        val simRow = dataSub?.takeIf { firstCell(RootRepo.queryDb(TELEPHONY, "SELECT COUNT(*) FROM siminfo WHERE _id=$it")) == "1" }
            ?.let { "WHERE _id=$it" }.orEmpty()
        suspend fun sim(column: String): String? = firstCell(RootRepo.queryDb(TELEPHONY, "SELECT $column FROM siminfo $simRow LIMIT 1"))
        val uce = sim("ims_rcs_uce_enabled")?.takeIf { it.isNotBlank() }
        val carrierSim = carrierLabel(sim("carrier_name"), sim("mcc_string"), sim("mnc_string"))

        val prov = (dataSub?.let { Root.text("$PREFS/provisioning_engine_state_cache_$it.pref.xml") }
            ?: Root.glob("$PREFS/provisioning_engine_state_cache_*.pref.xml")?.let { Root.text(it) })
        val bugleXml = Root.text("$PREFS/bugle.xml")
        val carrier = carrierSim
            ?: propCarrier(RootRepo.exec("getprop gsm.sim.operator.alpha"), RootRepo.exec("getprop gsm.sim.operator.numeric"))
            ?: domainCarrier(jsonStr(prov, "mDomain"))
        val entitlement = Root.enabled("com.android.imsserviceentitlement")?.toString()

        var flagEnabled: String? = null
        var flagUnavailable: String? = null
        var magicCompose: String? = null
        Root.text("$PREFS/PhenotypePrefs.xml")?.let { x ->
            flagEnabled = Regex("RcsFlags__rcs_enabled\"\\s+value=\"(true|false)\"").find(x)?.groupValues?.get(1)
            flagUnavailable = Regex("notify_backend_rcs_is_unavailable\"\\s+value=\"(true|false)\"").find(x)?.groupValues?.get(1)
            magicCompose = Regex("enable_magic_compose_conv_2\"\\s+value=\"(true|false)\"").find(x)?.groupValues?.get(1)
        }

        return RcsData(
            available = selfRow?.getOrNull(0)?.takeIf { it.isNotBlank() },
            selfNumber = selfRow?.getOrNull(1)?.takeIf { it.isNotBlank() },
            mVersion = jsonInt(prov, "mVersion"),
            rcsState = jsonInt(prov, "rcsState"),
            capableContacts = cap,
            flagEnabled = flagEnabled,
            flagUnavailable = flagUnavailable,
            cfgUpdSecs = jsonInt(prov, "mLastUpdateSecs")?.toLongOrNull(),
            cfgValiditySecs = jsonInt(prov, "mValiditySecs")?.toLongOrNull(),
            tokenExpMs = jsonInt(prov, "mExpirationTime")?.toLongOrNull(),
            provLastSecs = longPref(prov, "last_provisioning_attempt_time_seconds_key"),
            provNextSecs = longPref(prov, "next_provisioning_attempt_time_seconds_key"),
            msgLastMs = msgLast,
            capRefreshMs = capLast,
            fullSyncMs = longPref(bugleXml, "last_full_sync_time_millis"),
            lastSyncMs = longPref(bugleXml, "last_sync_time_millis"),
            entitlement = entitlement,
            uce = uce,
            imsPkgPresent = Root.present("com.google.android.ims"),
            carrier = carrier,
            invalidConfigReason = jsonStr(prov, "invalidConfigReason"),
            configState = jsonInt(prov, "mConfigState"),
            rcsEnabled = boolPref(bugleXml, "enable_rcs"),
            engineState = strPref(prov, "provisioning_engine_state_key"),
            provStatusPev2 = intPref(bugleXml, "rcs_provisioning_status_pev2"),
            tachyonRegistered = bugleXml?.let { hasPref(it, "tachyon_registration_id") },
            magicCompose = magicCompose,
            aicorePresent = Root.present("com.google.android.aicore"),
            provConfig = provConfig(prov),
        )
    }
}

object WalletReader {
    private suspend fun payBlock(): Pair<String, Long?>? =
        RootRepo.exec(
            "f=\$(ls -t /data/data/com.google.android.apps.nbu.paisa.user/files/.mfca/sessions/*/protoDataStore/account_state.pb 2>/dev/null | head -1); " +
                "[ -z \"\$f\" ] || { grep -aoE 'PaisaErrorDetails[.]ErrorType[.][A-Z_]+' \"\$f\" | head -1; stat -c %Y \"\$f\"; }",
        )?.lines()?.takeIf { it.first().startsWith("PaisaErrorDetails.") }
            ?.let { it.first().trim().substringAfterLast('.') to it.getOrNull(1)?.trim()?.toLongOrNull() }

    suspend fun load(hasNfc: Boolean): WalletData {
        val tap = Root.text(TAP)
        val tapSet = Root.text(TAP_SET)
        val block = payBlock()
        return WalletData(
            hasNfc = hasNfc,
            walletPkgPresent = Root.present("com.google.android.apps.walletnfcrel"),
            attested = boolPref(tap, "last_attestation_result"),
            attestedTimeMs = longPref(tap, "last_attestation_result_time"),
            serviceEnabled = boolPref(tap, "wallet_service_enabled"),
            tapAndPayEnabled = boolPref(tap, "tap_and_pay_enabled"),
            passwordSufficient = boolPref(tap, "was_password_sufficient"),
            hadToken = boolPref(tapSet, "device_had_token"),
            payPkgPresent = Root.present("com.google.android.apps.nbu.paisa.user"),
            payBlock = block?.first,
            payBlockTimeSecs = block?.second,
            quickWalletPresent = Root.present("com.android.systemui.plugin.globalactions.wallet"),
            paymentApps = payVerdicts(),
        )
    }

    private suspend fun payVerdicts(): List<PayVerdict> =
        RootRepo.queryDb(
            ANDROID_PAY,
            "SELECT package_name, hex(package_allowlist_verdict), hex(response_proto) FROM WhitelistVerdicts",
        ).mapNotNull { row ->
            val c = row.split('\t')
            val pkg = c.getOrNull(0)?.takeIf { it.isNotBlank() } ?: return@mapNotNull null
            val f = protoVarints(c.getOrNull(1)?.takeIf { it.isNotBlank() } ?: c.getOrNull(2))
            val verdict = f[1] ?: return@mapNotNull null
            PayVerdict(pkg, verdict == 1L, f[3])
        }.sortedBy { it.pkg }

    private fun protoVarints(hex: String?): Map<Int, Long> {
        if (hex.isNullOrEmpty()) return emptyMap()
        val b = ByteArray(hex.length / 2) { hex.substring(it * 2, it * 2 + 2).toInt(16).toByte() }
        val out = HashMap<Int, Long>()
        var i = 0
        while (i < b.size) {
            var tag = 0L; var s = 0
            while (i < b.size) { val x = b[i].toInt() and 0xff; i++; tag = tag or ((x.toLong() and 0x7f) shl s); s += 7; if (x and 0x80 == 0) break }
            val field = (tag ushr 3).toInt()
            when ((tag and 7).toInt()) {
                0 -> { var v = 0L; var sh = 0; while (i < b.size) { val x = b[i].toInt() and 0xff; i++; v = v or ((x.toLong() and 0x7f) shl sh); sh += 7; if (x and 0x80 == 0) break }; if (field !in out) out[field] = v }
                2 -> { var ln = 0; var sh = 0; while (i < b.size) { val x = b[i].toInt() and 0xff; i++; ln = ln or ((x and 0x7f) shl sh); sh += 7; if (x and 0x80 == 0) break }; if (ln < 0 || ln > b.size - i) return out; i += ln }
                5 -> i += 4
                1 -> i += 8
                else -> return out
            }
        }
        return out
    }

    suspend fun resetAttestation(): Boolean =
        RootRepo.exec(
            """
            umask 077; f='$TAP'; tmp="${'$'}f.vdtmp.${'$'}${'$'}"
            [ -f "${'$'}f" ] || [ -f "${'$'}f.bak" ] || { echo VDFAIL; exit 0; }
            old=${'$'}(grep -o 'last_attestation_result_time" value="[^"]*"' "${'$'}f" 2>/dev/null)
            for n in 1 2 3; do
              am force-stop com.google.android.gms >/dev/null 2>&1 || { echo VDFAIL; exit 0; }
              [ -f "${'$'}f.bak" ] && mv -f "${'$'}f.bak" "${'$'}f"
              grep -v 'name="last_attestation_result' "${'$'}f" > "${'$'}tmp" 2>/dev/null
              [ -s "${'$'}tmp" ] && cat "${'$'}tmp" > "${'$'}f"
              rm -f "${'$'}tmp"
              am force-stop com.google.android.gms >/dev/null 2>&1 || { echo VDFAIL; exit 0; }
              sleep 2
              [ -f "${'$'}f" ] && [ ! -f "${'$'}f.bak" ] || continue
              if [ -n "${'$'}old" ]; then grep -qF "${'$'}old" "${'$'}f"; else grep -q 'name="last_attestation_result' "${'$'}f"; fi || { echo VDOK; exit 0; }
            done
            echo VDFAIL
            """.trimIndent(),
            timeoutSeconds = 40,
        )?.contains("VDOK") == true
}

object AttReader {
    suspend fun load(): AttData = AttData(loadApps(), certState(), dgFlows())

    private suspend fun dgFlows(): List<DgFlow> =
        RootRepo.queryDb(DG_DB, "SELECT a, b, h FROM main ORDER BY b DESC").mapNotNull { row ->
            val c = row.split('\t')
            val a = c.getOrNull(0)?.takeIf { it.isNotBlank() } ?: return@mapNotNull null
            val b = c.getOrNull(1)?.toLongOrNull() ?: return@mapNotNull null
            val h = c.getOrNull(2)?.toLongOrNull() ?: return@mapNotNull null
            DgFlow(a.substringBefore('/'), b, h)
        }.distinctBy { it.flow }

    private suspend fun loadApps(): List<AttApp>? {
        val tsFile = "$VENDING/integrity_service_sharedprefs_timestamp_of_last_call.xml"
        val tsXml = Root.text(tsFile) ?: return emptyList<AttApp>().takeIf {
            RootRepo.exec("[ -d '$VENDING' ] && [ ! -e '$tsFile' ] && echo VDNONE")?.contains("VDNONE") == true
        }
        val cntXml = Root.text("$VENDING/integrity_service_sharedprefs_number_of_calls_in_throttling_window.xml")
        val calls = HashMap<String, String>()
        cntXml?.let {
            Regex("<long name=\"([^\"]+)\" value=\"(\\d+)\"").findAll(it).forEach { m -> calls[m.groupValues[1]] = m.groupValues[2] }
        }
        val apks = Root.apkMap()
        val out = ArrayList<AttApp>()
        Regex("<long name=\"([^\"]+)\" value=\"(\\d+)\"").findAll(tsXml).forEach { m ->
            val pkg = m.groupValues[1]
            val ts = m.groupValues[2].toLongOrNull() ?: return@forEach
            out.add(AttApp(pkg = pkg, apkPath = apks[pkg], lastCallMs = ts, calls = calls[pkg] ?: "-"))
        }
        out.sortByDescending { it.lastCallMs }
        return out
    }

    private suspend fun certState(): String? {
        val out = RootRepo.exec("od -An -tu1 -N2 '$DEVVERIFY' 2>/dev/null")?.trim() ?: return null
        val t = out.split(Regex("\\s+")).filter { it.isNotEmpty() }
        if (t.size < 2 || t[0] != "8") return null
        return if (t[1] == "1") "true" else "false"
    }
}

object DiagReader {
    private fun cells(rows: List<String>): List<String>? = rows.firstOrNull()?.split('\t')

    private val HEXRUN = Regex("[0-9a-f]{16,}")

    private suspend fun names(db: String, sql: String): List<String> =
        RootRepo.queryDb(db, sql).mapNotNull { r -> r.substringBefore('\t').takeIf { it.isNotBlank() }?.replace(HEXRUN, "*") }

    private suspend fun pkgVer(pkg: String): String? =
        RootRepo.exec("dumpsys package $pkg 2>/dev/null | grep -m1 versionName")?.substringAfter('=')?.trim()?.takeIf { it.isNotBlank() }

    suspend fun load(): Map<String, Any?> {
        val out = LinkedHashMap<String, Any?>()
        out["sqliteVersion"] = firstCell(RootRepo.queryDb(TELEPHONY, "SELECT sqlite_version()"))

        val md = LinkedHashMap<String, Any?>()
        val tables = names(BUGLE, "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
        md["opened"] = tables.isNotEmpty()
        md["tables"] = tables
        cells(RootRepo.queryDb(BUGLE, "SELECT COUNT(*), SUM(is_rcs_available=1) FROM participants"))?.let {
            md["participants"] = linkedMapOf("total" to it.getOrNull(0)?.toLongOrNull(), "rcsAvailable1" to it.getOrNull(1)?.toLongOrNull())
        }
        val d30 = System.currentTimeMillis() - 2_592_000_000L
        cells(RootRepo.queryDb(BUGLE, "SELECT COUNT(*), SUM(instr(rcs_capabilities,x'33677070')>0), SUM(last_refresh_timestamp>$d30), MIN(length(rcs_capabilities)), MAX(length(rcs_capabilities)) FROM rcs_remote_capabilities_cache"))?.let {
            md["capabilitiesCache"] = linkedMapOf(
                "total" to it.getOrNull(0)?.toLongOrNull(),
                "withRcsTag3gpp" to it.getOrNull(1)?.toLongOrNull(),
                "freshLast30d" to it.getOrNull(2)?.toLongOrNull(),
                "blobMin" to it.getOrNull(3)?.toLongOrNull(),
                "blobMax" to it.getOrNull(4)?.toLongOrNull(),
            )
        }
        md["rcsMessages"] = firstCell(RootRepo.queryDb(BUGLE, "SELECT COUNT(*) FROM messages WHERE message_protocol=3"))?.toLongOrNull()
        md["columns"] = linkedMapOf(
            "participants" to names(BUGLE, "SELECT name FROM pragma_table_info('participants')"),
            "rcs_remote_capabilities_cache" to names(BUGLE, "SELECT name FROM pragma_table_info('rcs_remote_capabilities_cache')"),
            "messages" to names(BUGLE, "SELECT name FROM pragma_table_info('messages')"),
            "self_participants" to names(BUGLE, "SELECT name FROM pragma_table_info('self_participants')"),
        )
        out["messagesDb"] = md

        Root.text("$PREFS/PhenotypePrefs.xml")?.let { ph ->
            val flags = LinkedHashMap<String, Any?>()
            Regex("name=\"(RcsFlags__[A-Za-z0-9_]+|notify_backend_rcs_is_unavailable)\"\\s+value=\"(true|false)\"").findAll(ph).forEach { flags[it.groupValues[1]] = it.groupValues[2] == "true" }
            out["phenotypeRcsFlags"] = flags
        }

        out["telephonyDb"] = linkedMapOf(
            "siminfoRows" to firstCell(RootRepo.queryDb(TELEPHONY, "SELECT COUNT(*) FROM siminfo"))?.toLongOrNull(),
            "dataSub" to RootRepo.exec("settings get global multi_sim_data_call")?.trim()?.toIntOrNull(),
            "columns" to linkedMapOf("siminfo" to names(TELEPHONY, "SELECT name FROM pragma_table_info('siminfo')")),
        )

        out["droidguardDb"] = linkedMapOf(
            "tables" to names(DG_DB, "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"),
            "mainColumns" to names(DG_DB, "SELECT name FROM pragma_table_info('main')"),
            "mainCount" to firstCell(RootRepo.queryDb(DG_DB, "SELECT COUNT(*) FROM main"))?.toLongOrNull(),
        )

        out["packages"] = linkedMapOf(
            "messages" to pkgVer("com.google.android.apps.messaging"),
            "gms" to pkgVer("com.google.android.gms"),
            "vending" to pkgVer("com.android.vending"),
        )
        return out
    }
}
