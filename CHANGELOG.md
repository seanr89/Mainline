# Changelog

All notable changes to **Mainline** will be documented in this file.

## [0.5.0] - 2027-01-02

### Features
- **workspace**: add initial pnpm workspace configuration (520f2c6)

## [0.4.1] - 2027-01-01

### Bug Fixes
- **updater**: remove unsigned release tarballs and harden error/modal handling (#9) (41147dc)

## [0.4.0] - 2026-12-31

### Features
- add in-app auto-updater and restrict releases to Apple Silicon DMG (#9) (45577c7)

### Bug Fixes
- **ci**: guard optional Apple signing secrets and disable wasted retries (#11) (93a94c4)

## [0.3.1] - 2026-12-31

### Maintenance & Docs
- build and publish universal macOS DMG to GitHub Releases (#8) (af401f6)

## [0.3.0] - 2026-11-29

### Features
- review and prune defunct local branches missing from origin (#2) (8ba826a)

### Bug Fixes
- harden defunct branch pruning and HEAD merge detection (#2) (65f0070)

## [0.2.0] - 2026-11-24

### Features
- add automated versioning on main merges, bundled changelog, and About modal (#3) (bd34617)

## [0.1.0] - 2026-11-21

### Features
- High-performance Rust + Tauri v2 + React macOS Git workspace manager
- Sub-second parallel workspace scanning with submodule toggle and live file-system watcher
- Virtualized repository table with branch switching, ahead/behind indicators, and dirty working-tree safety modal
- Batch Fetch, Fast-Forward Pull, and Reset to Main operations with real-time Git execution console
- Local macOS `Mainline.app` install and `update-app` Makefile workflow
