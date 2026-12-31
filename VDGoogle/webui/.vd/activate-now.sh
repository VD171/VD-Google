#!/system/bin/sh
# ======================================================================
#  VDGoogle  ::  usable right after the install, no reboot
#
#  Copyright (C) 2026  VD171
#  SPDX-License-Identifier: Apache-2.0
#
#  Licensed under the Apache License, Version 2.0; you may obtain a copy at
#  http://www.apache.org/licenses/LICENSE-2.0
#
#  Site           : https://vd171.ru
#  Site           : https://vd.priv8.ru
#  Site           : https://vd171.github.io/VD-Modules/
#  Source         : https://github.com/VD171/VD-Google
#  GitHub         : @VD171 https://github.com/VD171
#  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
#  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
#  Channel        : @Priv8_VD https://t.me/Priv8_VD
#  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
#  E-mail         : vd.priv8@pm.me
# ======================================================================
#
#
#  Vendored BYTE-IDENTICAL into each module (keeps this shared banner; see the vendor-parity
#  guard). A manager leaves a new module in modules_update/ until the next boot, and until then
#  its action and its WebUI do not open. Source this from customize.sh and call it LAST, when
#  the files, the modes and the migrated data at $MODPATH are final:
#      . "$MODPATH/.vd/activate-now.sh"
#      if vd_activate_now; then ... start what does not need a boot ...; fi
#  Returns 0 when the module is in place, 1 when it waits for the reboot (recovery, no space).
#  sepolicy.rule is applied at once too. Zygisk and system/ still wait for the boot: the module says so.
#
#  - Each file goes in by rename, so one that is running or open is never written over.
#  - system/ of a module already mounted is left for the boot.
#  - "disable" and "remove" go: every manager turns a module back on when it is installed again.
#  - The manager writes "update" after customize.sh ends: a detached loop clears it for a minute.
#  - Then it removes the copy left in modules_update/. The next boot would put it over the module and undo what
#    changed since: data kept in the folder, an update. It stays if either version mounts system/, or if another
#    install came.
# ======================================================================
command -v ui_print >/dev/null 2>&1 || ui_print() { echo "$1"; }

vd_activate_now() {
	_um=$(umask); umask 022   # a manager installs with 0: what is created would be open to every app
	_vd_activate; _rc=$?
	umask "$_um"
	return "$_rc"
}

_vd_activate() {
	[ "$BOOTMODE" = true ] || return 1
	_id="${MODID:-$(sed -n 's/^id=//p' "$MODPATH/module.prop" 2>/dev/null | head -n 1 | tr -d '\r')}"
	case "$_id" in ''|.*|*/*) return 1 ;; esac
	_act="${VD_MODULES_DIR:-/data/adb/modules}/$_id"
	[ -d "$MODPATH" ] && [ "$MODPATH" != "$_act" ] || return 1
	_new="$_act/.vd-new"
	rm -rf "${_act:?}/.vd-new"
	if ! mkdir -p "$_new" || ! cp -af "$MODPATH/." "$_new/" 2>/dev/null; then
		rm -rf "${_act:?}/.vd-new"
		ui_print "  ! No room to activate now: reboot to use the module."
		return 1
	fi
	# cp does not keep the SELinux label a manager gives to a module
	chmod -R go-w "$_new" 2>/dev/null
	chcon -R u:object_r:system_file:s0 "$_new" 2>/dev/null
	rm -f "${_new:?}/update" "${_new:?}/disable" "${_new:?}/remove"
	_up="$MODPATH"
	# what is mounted over the system is the manager's: it finishes that at the boot, from the copy that waits
	for _d in system product vendor system_ext odm; do
		[ -e "$_act/$_d" ] || [ -L "$_act/$_d" ] || [ -e "$_new/$_d" ] || [ -L "$_new/$_d" ] || continue
		_up=""
		if [ -e "$_act/$_d" ] || [ -L "$_act/$_d" ]; then rm -rf "${_new:?}/${_d:?}"; fi
	done
	case "$_up" in */modules_update/"$_id") ;; *) _up="" ;; esac
	_bad=$(cd "$_new" && {
		find . -type d | while IFS= read -r _f; do
			[ -d "$_act/$_f" ] || mkdir -p "$_act/$_f" || echo "$_f"
			chmod "$(stat -c %a "$_f")" "$_act/$_f" 2>/dev/null
		done
		# module.prop last: until then the manager shows the version whose files are there
		{ find . ! -type d ! -path ./module.prop; echo ./module.prop; } | while IFS= read -r _f; do
			[ ! -L "$_act/$_f" ] || rm -f "${_act:?}/${_f:?}"   # mv would follow a link to a folder and land inside it
			mv -f "$_f" "$_act/$_f" 2>/dev/null || echo "$_f"
		done
	})
	rm -rf "${_act:?}/.vd-new"
	if [ -n "$_bad" ]; then
		ui_print "  ! Could not activate now: reboot to use the module."
		return 1
	fi
	# what the new version no longer ships, in the folders that hold only shipped files
	for _d in webroot bin vdlu; do
		[ -d "$_act/$_d" ] && [ -d "$MODPATH/$_d" ] || continue
		(cd "$_act" && find "$_d" ! -type d) | while IFS= read -r _f; do
			[ -e "$MODPATH/$_f" ] || [ -L "$MODPATH/$_f" ] || rm -f "${_act:?}/${_f:?}"
		done
	done
	rm -f "${_act:?}/remove" "${_act:?}/disable" "${_act:?}/update"
	if [ -s "$_act/sepolicy.rule" ]; then
		if [ -x /data/adb/ksud ]; then /data/adb/ksud sepolicy apply "$_act/sepolicy.rule"
		else
			_mp=$(command -v magiskpolicy)
			for _p in /data/adb/ap/bin/magiskpolicy /data/adb/magisk/magiskpolicy; do [ -n "$_mp" ] || [ ! -x "$_p" ] || _mp=$_p; done
			[ -z "$_mp" ] || "$_mp" --live --apply "$_act/sepolicy.rule"
		fi >/dev/null 2>&1
	fi
	# the inode of module.prop tells this copy from the one of a later install
	(unset LD_LIBRARY_PATH; setsid sh -c '
		n=0; while [ $n -lt "$4" ]; do rm -f "${1:?}/update"; sleep 1; n=$((n+1)); done
		[ -n "$2" ] && [ -f "$1/module.prop" ] && [ "$(stat -c %i "$2/module.prop" 2>/dev/null)" = "$3" ] && rm -rf "${2:?}"
	' vd "$_act" "$_up" "$(stat -c %i "$MODPATH/module.prop" 2>/dev/null)" "${VD_ACTIVATE_SECS:-60}" </dev/null >/dev/null 2>&1 &)
	return 0
}
