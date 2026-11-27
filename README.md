# ag-vario-win

**English** · [简体中文](README.zh-CN.md)

[![Windows](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-blue.svg)](#quick-start)
[![Antigravity](https://img.shields.io/badge/Antigravity-v2.35.1%2B-7db8e8.svg)](#quick-start)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.13.0-68c28c.svg)](#quick-start)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)](#highlights)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A lightweight, read-only observability HUD for **Antigravity 2.0 on Windows** (ported from [Staaaying/ag-vario](https://github.com/Staaaying/ag-vario), with cross-platform core support).

`vario` is named after a glider's *variometer* — giving you instant peripheral awareness of session cost, context waterline, subagent status, quota pools, and 30-day usage without leaving your workflow.

---

## Highlights

- **Windows-First Support**: Auto-detects Antigravity's Windows installation via `%LOCALAPPDATA%\Programs\antigravity`, Windows Registry Uninstall keys, `Program Files`, or `ANTIGRAVITY_INSTALL_DIR`.
- **Windows File-Lock & SQLite URI Fixes**:
  - Converts Windows paths cleanly with `pathToFileURL` for `node:sqlite` read-only `file:///C:/...` URIs.
  - Uses `%LOCALAPPDATA%\ag-vario` for backups and caches instead of macOS `~/Library/Application Support`.
  - Guards against `Antigravity.exe` locking `app.asar` on Windows (with optional `--kill` flag and atomic retry).
- **Zero Dependencies**: Pure Node.js (`>=22.13.0`), no `npm install` required, includes one-click `.bat` scripts and lossless restore.
- **Strictly Read-Only**: All session, context, and usage analytics run locally without modifying prompts, model config, or host requests.

---

## Quick Start (Windows)

**Requirements**: Windows 10/11 · Antigravity 2.0 desktop app (`v2.35.1+`) · Node.js `>= 22.13.0`

### Option 1: One-Click Batch Scripts
1. **Close Antigravity completely** (including any system tray process).
2. Double-click **`install-windows.bat`** (or run `install-windows.bat --kill` to close Antigravity automatically).
3. Launch Antigravity.

To uninstall and restore the original `app.asar`:
- Close Antigravity completely and double-click **`restore-windows.bat`**.

### Option 2: CLI
```powershell
git clone https://github.com/<your-username>/ag-vario-win.git
cd ag-vario-win
node scripts/install.js
```

Useful flags:
- `--target "<path\to\app.asar>"`: Specify `app.asar` manually.
- `--kill`: Automatically close running `Antigravity.exe` before patching/restoring.
- `--clean-source "<path\to\original-app.asar>"`: Provide a clean official `app.asar` if the current one was modified by another tool.

To restore:
```powershell
node scripts/restore.js
```

---

## Windows Notes & Troubleshooting

- **Auto-Updates**: Antigravity on Windows may silently update `resources\app.asar` on exit. Re-run `install-windows.bat` (or `node scripts/install.js`) after an update.
- **Permissions (`EPERM` / `EACCES`)**: If Antigravity is installed under `C:\Program Files\Antigravity`, run Command Prompt / PowerShell **as Administrator** when installing or restoring.
- **Local State Directory**: Backups and caches are stored in `%LOCALAPPDATA%\ag-vario`.

---

## Testing

```powershell
node --test test/*.test.js
```

---

## Credits & License

- Ported to Windows from **[Staaaying/ag-vario](https://github.com/Staaaying/ag-vario)** (MIT License).
- Original `loadHubWindowUrl` anchor, `BaseWindow`/`contentView` discovery, ASAR integrity verification, and loopback RPC conventions reference **[antigravity-context-viewer](https://github.com/elviscjn-cjn/antigravity-context-viewer)** (MIT License).
- Licensed under the [MIT License](LICENSE).
