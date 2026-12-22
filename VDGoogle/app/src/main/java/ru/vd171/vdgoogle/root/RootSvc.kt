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

import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.IBinder
import android.os.ParcelFileDescriptor
import com.topjohnwu.superuser.ipc.RootService
import java.io.File
import java.io.IOException
import java.util.concurrent.TimeUnit

class RootSvc : RootService() {
    override fun onCreate() {
        super.onCreate()
        runCatching { File(cacheDir, "qdb").deleteRecursively() }
    }

    override fun onBind(intent: Intent): IBinder = RootIpc(this)
}

private class RootIpc(private val ctx: Context) : IRootIpc.Stub() {

    private val dbCopies = HashMap<String, Pair<Long, Long>>()
    private companion object { const val CMD_TIMEOUT_S = 13L }

    override fun openRead(path: String): ParcelFileDescriptor? =
        runCatching { ParcelFileDescriptor.open(File(path), ParcelFileDescriptor.MODE_READ_ONLY) }.getOrNull()

    override fun exists(path: String): Boolean =
        runCatching { File(path).exists() }.getOrDefault(false)

    override fun exec(cmd: String): String? = runCatching {
        val p = ProcessBuilder("sh", "-c", cmd).redirectErrorStream(true).start()
        p.outputStream.close()
        val out = StringBuilder()
        val reader = Thread { runCatching { p.inputStream.bufferedReader().use { out.append(it.readText()) } } }.apply { start() }
        if (!p.waitFor(CMD_TIMEOUT_S, TimeUnit.SECONDS)) {
            p.destroyForcibly(); reader.join(1000)
            throw IOException("exec timed out")
        }
        reader.join(2000)
        out.toString()
    }.getOrNull()

    @Synchronized
    override fun queryDb(dbPath: String, sql: String): List<String> {
        val sq = sqlite3Bin ?: return emptyList()
        return runCatching {
            val copy = cachedCopy(dbPath, withWal = true) ?: return emptyList()
            runQuery(sq, copy, sql)
        }.recoverCatching {
            val copy = cachedCopy(dbPath, withWal = false) ?: return emptyList()
            runQuery(sq, copy, sql)
        }.getOrDefault(emptyList())
    }

    @Synchronized
    private fun cachedCopy(dbPath: String, withWal: Boolean): File? {
        val src = File(dbPath)
        if (!src.exists()) return null
        val dir = File(ctx.cacheDir, "qdb").apply { mkdirs() }
        val base = "db" + Integer.toHexString(dbPath.hashCode())
        val copy = File(dir, "$base.db")
        val wal = File(dir, "$base.db-wal")
        val prev = dbCopies[dbPath]
        val fresh = prev != null && prev.first == src.lastModified() && prev.second == src.length() && copy.exists()
        if (!fresh) {
            copyIfExists(src, copy)
            if (!copy.exists()) return null
            File(dir, "$base.db-shm").delete()
            wal.delete()
            if (withWal) copyIfExists(File("$dbPath-wal"), wal)
            dbCopies[dbPath] = src.lastModified() to src.length()
        } else if (!withWal) {
            wal.delete()
        }
        return copy
    }

    private fun runQuery(sq: File, dbCopy: File, sql: String): List<String> {
        val pb = ProcessBuilder(sq.absolutePath, "-separator", "\t", dbCopy.absolutePath, sql)
        pb.environment()["LD_LIBRARY_PATH"] = File(sq.parentFile, "lib").absolutePath
        val p = pb.start()
        p.outputStream.close()
        val out = StringBuilder()
        val outReader = Thread { runCatching { p.inputStream.bufferedReader().use { out.append(it.readText()) } } }.apply { start() }
        val errDrain = Thread { runCatching { p.errorStream.bufferedReader().use { it.readText() } } }.apply { start() }
        if (!p.waitFor(CMD_TIMEOUT_S, TimeUnit.SECONDS)) {
            p.destroyForcibly(); outReader.join(1000); errDrain.join(1000)
            throw IOException("sqlite3 timed out")
        }
        outReader.join(2000); errDrain.join(2000)
        if (p.exitValue() != 0) throw IOException("sqlite3 exit ${p.exitValue()}")
        val s = out.toString()
        if (s.isEmpty()) return emptyList()
        val rows = s.split("\n")
        return if (rows.isNotEmpty() && rows.last().isEmpty()) rows.dropLast(1) else rows
    }

    private val sqlite3Bin: File? by lazy {
        runCatching {
            val abi = Build.SUPPORTED_ABIS.firstOrNull {
                it == "arm64-v8a" || it == "armeabi-v7a" || it == "x86_64" || it == "x86"
            } ?: return@runCatching null
            val dst = File(ctx.cacheDir, "bin/sqlite3").apply { parentFile?.mkdirs() }
            ctx.assets.open("bin/$abi/sqlite3").use { i -> dst.outputStream().use { o -> i.copyTo(o) } }
            dst.setExecutable(true, false)
            val libDir = File(dst.parentFile, "lib").apply { mkdirs() }
            for (lib in ctx.assets.list("bin/$abi/lib").orEmpty()) {
                val lf = File(libDir, lib)
                ctx.assets.open("bin/$abi/lib/$lib").use { i -> lf.outputStream().use { o -> i.copyTo(o) } }
                lf.setReadable(true, false)
            }
            dst
        }.getOrNull()
    }

    private fun copyIfExists(from: File, to: File) {
        if (from.exists()) from.inputStream().use { i -> to.outputStream().use { o -> i.copyTo(o) } }
    }
}
