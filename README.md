# Mainline
Built with Rust, Tauri v2, and React, Mainline scans local workspace directories in sub-second time to surface every nested GitHub repository, its active branch, and working-tree status. Select individual or multiple repositories to safely reset branches back to main and fast-forward updates without leaving a clean, native-feeling desktop UI.

## Download & Install (macOS Release DMG)

Pre-built **universal macOS `.dmg`** installers (supporting both Apple Silicon and Intel Macs) are produced by the [Desktop Release Build](.github/workflows/release.yml) GitHub Actions workflow:

- **From GitHub Releases (recommended):** Open the latest release on the repository's **Releases** page and download `Mainline_<version>_universal.dmg` (and optionally its `.sha256` checksum).
- **From GitHub Actions artifacts (manual / pre-release builds):** Run **Desktop Release Build** via `workflow_dispatch` (enabled with `macos_only: true` by default) and download the `Mainline-macOS-DMG` workflow artifact.

### Installing or Updating on Another Mac

1. Download `Mainline_<version>_universal.dmg` (and optionally verify it):
   ```bash
   shasum -a 256 -c Mainline_*.dmg.sha256
   ```
2. Open the `.dmg` and drag **Mainline.app** into **Applications** (choose **Replace** when updating an existing installation).
3. **Unsigned build note:** Until Apple code-signing and notarization secrets are configured in the repository, macOS Gatekeeper may block the first launch. Right-click **Mainline.app** → **Open**, or clear the quarantine attribute:
   ```bash
   xattr -cr /Applications/Mainline.app
   ```

> **Maintainer note (code signing & notarization):** `.github/workflows/release.yml` automatically uses the following optional GitHub Actions secrets when present and falls back to unsigned builds when omitted: `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, and `APPLE_TEAM_ID`.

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
