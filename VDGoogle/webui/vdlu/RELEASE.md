<!--
  ======================================================================
   VD GOOGLE  ::  your Google services, read on-device
   RCS, Google Wallet and Play Integrity attestations, read on-device via root.

   Copyright (C) 2026  VD171
   SPDX-License-Identifier: AGPL-3.0-or-later

   Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
   modified version, even as a service, and you MUST offer its source.

   Site           : https://vd171.ru
   Site           : https://vd.priv8.ru
   Site           : https://vd171.github.io/VD-Modules/
   Source         : https://github.com/VD171/VD-Google
   GitHub         : @VD171 https://github.com/VD171
   XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
   XDA thread     : https://xdaforums.com/t/VD-Google.4803837/
   Telegram       : @VD_Priv8 https://t.me/VD_Priv8
   Channel        : @Priv8_VD https://t.me/Priv8_VD
   Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
   E-mail         : vd.priv8@pm.me
  ======================================================================
-->

# VDLU release step: VD Google

The VD Google WebUI module carries the vendored [VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)
(VDLU) engine (`webui/vdlu/`, profile `hardened`). Besides the flashable `.zip`, each release publishes a
content-addressed feed (`manifest.json` + `blobs/`) so installed devices update **flashlessly and
incrementally**, fetching only the files that changed and applying them live, no reflash. The `.zip` stays
the first-install and fallback path; VDLU is additive and never replaces it. The app `.apk` is unaffected
and keeps its zero-permission, offline reads.

The private signing key stays with the release operator, never in the repo, on a device, or in CI
(`VDLiveUpdate/keys/vd-2026.pem`, gitignored). Only the public half is embarked, as the RAW 32-byte
`vd-2026.pub` in `webui/vdlu/keyring/`. On-device verification uses the embedded `ed25519-mini`
(per-ABI under `webui/vdlu/verify/`), not openssl. Contract: `VDLiveUpdate/INTERFACES.md` §3/§6;
architecture: `MODULO_VDLU.md` §12/§13.

## Prerequisites

- `python3` and `openssl` (3.x) on the build host (the producer tools, not the device).
- The private key `VD/Sources/VDLiveUpdate/keys/vd-2026.pem` (`key_id` `vd-2026`; its public half is
  already embarked at `webui/vdlu/keyring/vd-2026.pub`). **PC-only, off-CI** (HARD).
- The exact tree the `.zip` ships: the WebUI stage `package.sh` builds. Pack the feed from that same tree
  so every published blob reverifies against what users flash. `vdlu-pack` already skips the flash-time
  scaffolding (`.vd/`, `*.sha256`, `META-INF/`, `customize.sh`, `vdlu/baseline.json`), so an unzip of the
  release zip is a valid pack source.

## Steps (per release, after the `.zip` is built, on the PC)

```sh
VDLU=../../../VDLiveUpdate            # VD/Sources/VDLiveUpdate
OUT=./vdlu-feed                       # manifest.json + blobs/ land here
VER=101801                            # module.prop versionCode (monotonic; hardened blocks downgrade)
NAME=v1.18.1                          # module.prop versionName

# 0. stage the SHIPPED tree (unzip the built release zip; vdlu-pack skips flash-time files).
rm -rf _shipped && mkdir _shipped && ( cd _shipped && unzip -q ../../../dist/VDGoogle-WebUI-$NAME.zip )

# 1. pack into a content-addressed feed (dedup; --prev computes delete[]).
"$VDLU/producer/vdlu-pack" _shipped "$OUT" vdgoogle "$VER" --version-name "$NAME" --channel stable \
    [--prev ./prev-feed/manifest.json]

# 2. sign the manifest in place (ed25519; key_id must match the embarked pubkey).
"$VDLU/producer/vdlu-sign" "$OUT/manifest.json" "$VDLU/keys/vd-2026.pem" vd-2026
```

The install seed (`vdlu/baseline.json`) is NOT produced here: `package.sh` already stamps a keyless,
content-addressed baseline into the zip (vendored `.github/scripts/vdlu-pack`, hash + gzip only, never
signs), so a fresh install is born current and its first self-update is an incremental diff, not a from:0
re-fetch. The private key never touches CI and signs only the feed above.

## Publish (VD-Modules, off-CI)

Push `manifest.json` + `blobs/` to the orphan `vdlu-feed` branch of `VD171/VD-Modules`, under `VD-Google/`
(the path the `source` in `config.default` serves: `https://vd171.github.io/VD-Modules/VD-Google`). Then
dispatch the VD-Modules deploy and verify the feed is live:

```sh
gh workflow run sync_build_deploy.yml --repo VD171/VD-Modules -f run_sync=Yes   # GITHUB_AUTORIZADO=1
# VD-Modules side verifies: verify-live-feed.sh VD-Google 101801   (exit 0 is the proof)
```

## Retention (prune orphan blobs) - REQUIRED every release

Blobs are content-addressed and immutable: the packer only ever ADDS, so `blobs/` grows every release.
Archive each signed manifest first (version history), then prune with `vdlu-gc` (dry-run by default,
`--apply` to delete; keeps the last N manifests). Skipping it lets the Pages feed grow without bound.

```sh
"$VDLU/producer/vdlu-gc" "$OUT" --keep-last 3 [--apply]
```
