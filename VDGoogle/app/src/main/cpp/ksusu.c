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
#define _GNU_SOURCE
#include <linux/ioctl.h>
#include <sys/ioctl.h>
#include <sys/prctl.h>
#include <sys/syscall.h>
#include <sched.h>
#include <signal.h>
#include <fcntl.h>
#include <unistd.h>

#ifndef CLONE_NEWNS
#define CLONE_NEWNS 0x00020000
#endif

#define KSU_PRCTL_OPTION 0xDEADBEEF
#define KSU_PRCTL_GRANT_ROOT 0
#define KSU_INSTALL_MAGIC1 0xDEADBEEF
#define KSU_INSTALL_MAGIC2 0xCAFEBABE
#define KSU_IOCTL_GRANT_ROOT _IOC(_IOC_NONE, 'K', 1, 0)

static void exec_root_shell(void) {
    int fd = open("/proc/1/ns/mnt", O_RDONLY | O_CLOEXEC);
    if (fd >= 0) {
        (void) setns(fd, CLONE_NEWNS);
        close(fd);
    }
    char *const sh[] = {"sh", 0};
    execv("/system/bin/sh", sh);
    execvp("sh", sh);
    _exit(127);
}

static void exit_denied(int sig) {
    (void) sig;
    _exit(127);
}

int main(void) {
    long reply = 0;
    prctl(KSU_PRCTL_OPTION, KSU_PRCTL_GRANT_ROOT, 0, 0, (unsigned long) &reply);
    if (getuid() == 0) exec_root_shell();

    char *const su[] = {"su", "--mount-master", 0};
    execv("/system/bin/su", su);
    execv("/system/xbin/su", su);
    execvp("su", su);

    int driver = -1;
    signal(SIGSYS, exit_denied);
    syscall(SYS_reboot, KSU_INSTALL_MAGIC1, KSU_INSTALL_MAGIC2, 0, &driver);
    signal(SIGSYS, SIG_DFL);
    if (driver >= 0) {
        ioctl(driver, KSU_IOCTL_GRANT_ROOT, 0);
        close(driver);
        if (getuid() == 0) exec_root_shell();
    }
    _exit(127);
}
