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
package ru.vd171.vdgoogle.root

import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.sync.Mutex
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.ServiceConnection
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.ParcelFileDescriptor
import com.topjohnwu.superuser.Shell
import com.topjohnwu.superuser.ipc.RootService
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull

object RootRepo {

    @Volatile private var ipc: IRootIpc? = null
    @Volatile private var pending: CompletableDeferred<Boolean>? = null
    private val binding = Mutex()

    val connected: Boolean get() = ipc != null

    private val conn = object : ServiceConnection {
        override fun onServiceConnected(name: ComponentName?, service: IBinder?) {
            ipc = IRootIpc.Stub.asInterface(service)
            pending?.complete(ipc != null)
        }
        override fun onServiceDisconnected(name: ComponentName?) { ipc = null }
        override fun onBindingDied(name: ComponentName?) { ipc = null; pending?.complete(false) }
        override fun onNullBinding(name: ComponentName?) { ipc = null; pending?.complete(false) }
    }

    suspend fun bind(ctx: Context): Boolean = binding.withLock { connect(ctx) }

    private suspend fun connect(ctx: Context): Boolean = withContext(Dispatchers.IO) {
        if (ipc != null) return@withContext true
        runCatching { Shell.getCachedShell()?.takeIf { !it.isRoot }?.close() }
        if (!runCatching { Shell.getShell().isRoot }.getOrDefault(false)) return@withContext false
        val def = CompletableDeferred<Boolean>()
        pending = def
        val app = ctx.applicationContext
        Handler(Looper.getMainLooper()).post {
            runCatching { RootService.bind(Intent(app, RootSvc::class.java), conn) }
                .onFailure { def.complete(false) }
        }
        (withTimeoutOrNull(20_000) { def.await() } ?: false).also { pending = null }
    }

    suspend fun readText(path: String): String? = withContext(Dispatchers.IO) {
        val c = ipc ?: return@withContext null
        withTimeoutOrNull(15_000) {
            runCatching {
                c.openRead(path)?.let { pfd ->
                    ParcelFileDescriptor.AutoCloseInputStream(pfd).use { it.bufferedReader().readText() }
                }
            }.getOrNull()
        }
    }
    suspend fun exists(path: String): Boolean = onIpc { it.exists(path) } ?: false
    suspend fun exec(cmd: String, timeoutSeconds: Int = 13): String? =
        onIpc((timeoutSeconds + 2) * 1000L) { it.exec(cmd, timeoutSeconds) }
    suspend fun queryDb(dbPath: String, sql: String): List<String> =
        onIpc { it.queryDb(dbPath, sql) } ?: emptyList()

    suspend fun dropCopies() { onIpc { it.dropCopies() } }

    private suspend fun <T> onIpc(timeoutMs: Long = 15_000, block: (IRootIpc) -> T): T? = withContext(Dispatchers.IO) {
        ipc?.let { c -> withTimeoutOrNull(timeoutMs) { runCatching { block(c) }.getOrNull() } }
    }
}
