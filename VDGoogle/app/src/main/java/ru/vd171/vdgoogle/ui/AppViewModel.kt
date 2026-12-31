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
package ru.vd171.vdgoogle.ui

import kotlinx.coroutines.cancelAndJoin
import android.app.Application
import android.content.pm.PackageManager
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import ru.vd171.vdgoogle.data.AttData
import ru.vd171.vdgoogle.data.AttReader
import ru.vd171.vdgoogle.data.DiagReader
import ru.vd171.vdgoogle.data.RcsData
import ru.vd171.vdgoogle.data.RcsReader
import ru.vd171.vdgoogle.data.Root
import ru.vd171.vdgoogle.data.WalletData
import ru.vd171.vdgoogle.data.WalletReader
import ru.vd171.vdgoogle.root.RootRepo
import ru.vd171.vdgoogle.util.ActionLog
import ru.vd171.vdgoogle.util.Export

enum class RootGate { CHECKING, GRANTED, DENIED }

data class UiState(
    val gate: RootGate = RootGate.CHECKING,
    val loading: Boolean = false,
    val rcs: RcsData? = null,
    val wallet: WalletData? = null,
    val att: AttData? = null,
    val diag: Map<String, Any?>? = null,
    val rcsFailed: Boolean = false,
    val walletFailed: Boolean = false,
    val attFailed: Boolean = false,
)

class AppViewModel(app: Application) : AndroidViewModel(app) {

    private val _state = MutableStateFlow(UiState())
    val state: StateFlow<UiState> = _state.asStateFlow()

    private var refreshJob: Job? = null
    private var resetJob: Job? = null

    private val hasNfc: Boolean =
        app.packageManager.hasSystemFeature(PackageManager.FEATURE_NFC)

    init {
        openGate()
    }

    fun openGate() {
        _state.value = UiState(gate = RootGate.CHECKING)
        viewModelScope.launch {
            val ok = RootRepo.bind(getApplication())
            if (!ok) {
                _state.value = UiState(gate = RootGate.DENIED)
                return@launch
            }
            _state.value = _state.value.copy(gate = RootGate.GRANTED, loading = true)
            refresh()
        }
    }

    fun refresh() {
        refreshJob?.cancel()
        refreshJob = viewModelScope.launch {
            resetJob?.join()
            if (!rootReady()) return@launch
            _state.value = _state.value.copy(loading = true)
            Root.invalidatePkgCache()
            val rcs = attempt { RcsReader.load() }
            val wallet = attempt { WalletReader.load(hasNfc) }
            val att = attempt { AttReader.load() }
            val diag = attempt { DiagReader.load() }
            RootRepo.dropCopies()
            _state.value = _state.value.copy(
                loading = false,
                rcs = rcs, wallet = wallet, att = att, diag = diag,
                rcsFailed = rcs == null, walletFailed = wallet == null, attFailed = att == null,
            )
        }
    }

    fun reloadAtt() {
        viewModelScope.launch {
            if (!rootReady()) return@launch
            _state.value = _state.value.copy(att = null, attFailed = false)
            val att = attempt { AttReader.load() }
            RootRepo.dropCopies()
            _state.value = _state.value.copy(att = att, attFailed = att == null)
        }
    }

    fun resetWalletCheck(onDone: (Boolean) -> Unit) {
        if (resetJob?.isActive == true) return
        resetJob = viewModelScope.launch {
            val interrupted = refreshJob?.isActive == true
            refreshJob?.cancelAndJoin()
            if (!rootReady()) return@launch
            _state.value = _state.value.copy(loading = true)
            val ok = attempt { WalletReader.resetAttestation() } ?: false
            ActionLog.record(getApplication(), "clear_wallet_last_checked", ok)
            onDone(ok)
            if (interrupted) {
                refresh()
                return@launch
            }
            val wallet = attempt { WalletReader.load(hasNfc) }
            RootRepo.dropCopies()
            _state.value = _state.value.copy(loading = false, wallet = wallet, walletFailed = wallet == null)
        }
    }

    fun saveReport(uri: Uri, onDone: (Boolean) -> Unit) {
        viewModelScope.launch {
            val text = report()
            val ok = text != null && withContext(Dispatchers.IO) { Export.writeTo(getApplication(), uri, text) }
            ActionLog.record(getApplication(), "export_json", ok)
            onDone(ok)
        }
    }

    fun withReport(use: (String) -> Boolean, onDone: (Boolean) -> Unit) {
        viewModelScope.launch {
            val ok = report()?.let(use) ?: false
            ActionLog.record(getApplication(), "export_json", ok)
            onDone(ok)
        }
    }

    private suspend fun report(): String? {
        if (state.first { it.gate != RootGate.CHECKING }.gate == RootGate.DENIED) return null
        refresh()
        refreshJob?.join()
        val s = state.first { !it.loading }
        if (s.gate != RootGate.GRANTED) return null
        return Export.buildReport(s.rcs, s.wallet, s.diag)
    }

    private suspend fun rootReady(): Boolean {
        if (RootRepo.connected || RootRepo.bind(getApplication())) return true
        _state.value = UiState(gate = RootGate.DENIED)
        return false
    }

    private suspend fun <T> attempt(block: suspend () -> T): T? = try {
        block()
    } catch (e: CancellationException) {
        throw e
    } catch (e: Exception) {
        null
    }
}
