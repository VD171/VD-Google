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

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.DocumentsContract
import androidx.activity.result.contract.ActivityResultContracts
import org.json.JSONObject
import ru.vd171.vdgoogle.BuildConfig
import ru.vd171.vdgoogle.data.RcsData
import ru.vd171.vdgoogle.data.RcsHealth
import ru.vd171.vdgoogle.data.WalletData
import java.util.Locale

object Export {

    private fun jb(raw: String?): Any = when (raw?.trim()?.lowercase()) {
        "1", "true", "yes", "enabled", "available" -> true
        "0", "false", "no", "disabled" -> false
        null, "" -> JSONObject.NULL
        else -> raw
    }

    private fun jn(raw: String?): Any =
        raw?.trim()?.toLongOrNull() ?: (raw?.takeIf { it.isNotBlank() } ?: JSONObject.NULL)

    private fun js(raw: String?): Any = raw?.takeIf { it.isNotBlank() } ?: JSONObject.NULL

    private fun jauto(v: String): Any = when (v) {
        "true" -> true
        "false" -> false
        else -> v.toLongOrNull() ?: v
    }

    private fun toJson(v: Any?): Any = when (v) {
        null -> JSONObject.NULL
        is Map<*, *> -> JSONObject().also { o -> for ((k, vv) in v) o.put(k.toString(), toJson(vv)) }
        is List<*> -> org.json.JSONArray().also { a -> for (e in v) a.put(toJson(e)) }
        else -> v
    }

    fun buildReport(rcs: RcsData?, wallet: WalletData?, diag: Map<String, Any?>? = null): String {
        val root = JSONObject()
        root.put("app", "VD Google")
        root.put("surface", "app")
        root.put("schemaVersion", 2)
        root.put(
            "rcsConnected",
            when (rcs?.health) {
                RcsHealth.CONNECTED -> true
                RcsHealth.OFF, RcsHealth.SETUP -> false
                else -> JSONObject.NULL
            },
        )
        root.put("walletAttested", jb(wallet?.attested))
        root.put(
            "paymentAllowlisted",
            when {
                wallet == null || wallet.paymentApps.isEmpty() -> JSONObject.NULL
                wallet.paymentApps.all { it.allowlisted } -> true
                else -> false
            },
        )
        root.put("version", BuildConfig.VERSION_NAME)
        root.put("exportedAt", js(Fmt.tsMs(System.currentTimeMillis(), Locale.US)))
        root.put(
            "device",
            JSONObject()
                .put("manufacturer", Build.MANUFACTURER)
                .put("model", Build.MODEL)
                .put("androidRelease", Build.VERSION.RELEASE)
                .put("sdk", Build.VERSION.SDK_INT),
        )
        root.put("timezone", Fmt.timezoneLabel(Locale.US))

        rcs?.let {
            val r = JSONObject()
            r.put("carrier", js(it.carrier))
            r.put("connected", it.health.name.lowercase())
            r.put("rcsEnabled", jb(it.rcsEnabled))
            r.put("engineState", js(it.engineState))
            r.put("provisioningStatusPev2", jn(it.provStatusPev2))
            r.put("transportRegistered", it.tachyonRegistered ?: JSONObject.NULL)
            r.put("available", jb(it.available))
            r.put("state", jn(it.rcsState))
            r.put("configVersion", jn(it.mVersion))
            r.put("configState", jn(it.configState))
            r.put("invalidConfigReason", js(it.invalidConfigReason))
            r.put("capableContacts", jn(it.capableContacts))
            r.put("featureEnabled", jb(it.flagEnabled))
            r.put("markedUnavailable", jb(it.flagUnavailable))
            r.put("carrierEntitlement", jb(it.entitlement))
            r.put("presenceUce", jb(it.uce))
            r.put("imsServicePresent", it.imsPkgPresent ?: JSONObject.NULL)
            r.put("configUpdated", js(Fmt.tsSecs(it.cfgUpdSecs, Locale.US)))
            r.put("configValidity", js(Fmt.durationSecs(it.cfgValiditySecs)))
            r.put("tokenExpiration", js(Fmt.tsMs(it.tokenExpMs, Locale.US)))
            r.put("lastProvisioning", js(Fmt.tsSecs(it.provLastSecs, Locale.US)))
            r.put("nextProvisioning", js(Fmt.tsSecs(it.provNextSecs, Locale.US)))
            r.put("lastRcsMessage", js(Fmt.tsMs(it.msgLastMs, Locale.US)))
            r.put("capabilitiesRefreshed", js(Fmt.tsMs(it.capRefreshMs, Locale.US)))
            r.put("fullSync", js(Fmt.tsMs(it.fullSyncMs, Locale.US)))
            r.put("lastSync", js(Fmt.tsMs(it.lastSyncMs, Locale.US)))
            if (it.provConfig.isNotEmpty()) {
                val prov = JSONObject()
                for ((k, v) in it.provConfig) prov.put(k, jauto(v))
                r.put("provisioning", prov)
            }
            root.put("rcs", r)
        }

        wallet?.let {
            val w = JSONObject()
            w.put("deviceAttested", jb(it.attested))
            w.put("lastChecked", js(Fmt.tsMs(it.attestedTimeMs, Locale.US)))
            w.put("nfcHardware", it.hasNfc)
            w.put("walletInstalled", it.walletPkgPresent ?: JSONObject.NULL)
            w.put("payInstalled", it.payPkgPresent ?: JSONObject.NULL)
            w.put("payBlocked", js(it.payBlock))
            w.put("payBlockedAt", js(if (it.payBlock != null) Fmt.tsSecs(it.payBlockTimeSecs, Locale.US) else null))
            w.put("quickAccessWallet", it.quickWalletPresent ?: JSONObject.NULL)
            w.put("paymentAppsAllowlisted", it.paymentApps.count { it.allowlisted })
            w.put("paymentAppsChecked", it.paymentApps.size)
            w.put("walletService", jb(it.serviceEnabled))
            w.put("tapAndPay", jb(it.tapAndPayEnabled))
            w.put("screenLockAccepted", jb(it.passwordSufficient))
            w.put("cardEverAdded", jb(it.hadToken))
            root.put("wallet", w)
        }

        if (diag != null) root.put("diagnostics", toJson(diag))

        return root.toString(2)
    }

    object SaveInDownloads : ActivityResultContracts.CreateDocument("application/json") {
        override fun createIntent(context: Context, input: String): Intent =
            super.createIntent(context, input).putExtra(
                DocumentsContract.EXTRA_INITIAL_URI,
                DocumentsContract.buildDocumentUri("com.android.externalstorage.documents", "primary:${Environment.DIRECTORY_DOWNLOADS}"),
            )
    }

    fun share(ctx: Context, text: String): Boolean {
        val send = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, "VD Google export")
            putExtra(Intent.EXTRA_TEXT, text)
        }
        return runCatching { ctx.startActivity(Intent.createChooser(send, null)) }.isSuccess
    }

    fun writeTo(ctx: Context, uri: Uri, text: String): Boolean =
        runCatching { ctx.contentResolver.openOutputStream(uri)?.use { it.write(text.toByteArray()) } != null }
            .getOrDefault(false)
}
