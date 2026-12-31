# Mainline
Built with Rust, Tauri v2, and React, Mainline scans local workspace directories in sub-second time to surface every nested GitHub repository, its active branch, and working-tree status. Select individual or multiple repositories to safely reset branches back to main and fast-forward updates without leaving a clean, native-feeling desktop UI.

## Download & Install (macOS Release DMG)

Pre-built **Apple Silicon (`aarch64` / M1–M4) macOS `.dmg`** installers are produced by the [Desktop Release Build](.github/workflows/release.yml) GitHub Actions workflow:

- **From GitHub Releases (recommended):** Open the latest release on the repository's **Releases** page and download `Mainline_<version>_aarch64.dmg` (and optionally its `.sha256` checksum).
- **From GitHub Actions artifacts (manual / pre-release builds):** Run **Desktop Release Build** via `workflow_dispatch` and download the `Mainline-macOS-arm64-DMG` workflow artifact.

> **Note:** Only Apple Silicon (`aarch64-apple-darwin`) `.dmg` builds are built and stored by CI. Intel macOS, Linux, and Windows builds are disabled.

### Installing or Updating on Another Mac

1. Download `Mainline_<version>_aarch64.dmg` (and optionally verify it):
   ```bash
   shasum -a 256 -c Mainline_*.dmg.sha256
   ```
2. Open the `.dmg` and drag **Mainline.app** into **Applications** (choose **Replace** when updating an existing installation).
3. **Unsigned build note:** Until Apple code-signing and notarization secrets are configured in the repository, macOS Gatekeeper may block the first launch. Right-click **Mainline.app** → **Open**, or clear the quarantine attribute:
   ```bash
   xattr -cr /Applications/Mainline.app
   ```

> **Maintainer note (code signing & notarization):** `.github/workflows/release.yml` automatically uses the following optional GitHub Actions secrets when present and falls back to unsigned builds when omitted: `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, and `APPLE_TEAM_ID`.

## In-App Auto-Updates

Mainline integrates Tauri v2's `tauri-plugin-updater` and `tauri-plugin-process` plugins to check for, verify, download, install, and relaunch new Apple Silicon releases directly from GitHub Releases (`latest.json`).

### For End Users

- Mainline performs a non-blocking update check on startup. When a newer signed release is available, an **Update** indicator appears in the toolbar and sidebar version pill.
- You can check manually at any time via **About (info icon) → Check for Updates**.
- Updates display the target version, release notes, and download progress before prompting to **Restart Now** (or **Restart Later**).

### Maintainer Setup (Updater Signing Keys)

1. Generate a Tauri updater Ed25519 signing keypair locally (keep the private key out of git):
   ```bash
   pnpm tauri signer generate -w ~/.tauri/mainline.key
   ```
2. Copy the entire contents of `~/.tauri/mainline.key.pub` into `src-tauri/tauri.conf.json` under `plugins.updater.pubkey`.
3. Add the following GitHub Actions repository secrets (**Settings → Secrets and variables → Actions**):
   - `TAURI_SIGNING_PRIVATE_KEY`: contents of `~/.tauri/mainline.key`
   - `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`: password chosen when generating the key (if any)

Once `TAURI_SIGNING_PRIVATE_KEY` is configured, `.github/workflows/release.yml` automatically generates signed updater artifacts (`.app.tar.gz` + `.sig`) and uploads `latest.json` alongside the Apple Silicon `.dmg` to each GitHub Release. When the secret is absent, CI still builds and publishes the `.dmg` with `createUpdaterArtifacts` disabled.

Local release builds (`make release`, `make install-app`, `make update-app`) also automatically disable updater artifact signing when `TAURI_SIGNING_PRIVATE_KEY` is not set in your shell.

## Local macOS Installation & Updating

- **Initial install** (defaults to `~/Applications`, or pass `INSTALL_DIR=/Applications`):
  ```bash
  make install-app
  ```
- **Update an existing local installation** (rebuilds a fresh release bundle, auto-detects an existing `Mainline.app` in `~/Applications` or `/Applications` unless `INSTALL_DIR` is specified, gracefully quits any running `Mainline` instance, replaces the bundle via `ditto`, and prints the previous and updated versions from `Info.plist`):
  ```bash
  make update-app
  ```
- **Update and relaunch** automatically after replacing the bundle:
  ```bash
  make update-app RELAUNCH=1
  ```
