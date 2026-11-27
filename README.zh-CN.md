# ag-vario-win

[English](README.md) · **简体中文**

[![Windows](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-blue.svg)](#快速开始)
[![Antigravity](https://img.shields.io/badge/Antigravity-v2.35.1%2B-7db8e8.svg)](#快速开始)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.13.0-68c28c.svg)](#快速开始)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)](#特性)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

面向 **Windows Antigravity 2.0 桌面端**的轻量、只读运行信息观测插件（基于开源项目 [Staaaying/ag-vario](https://github.com/Staaaying/ag-vario) 进行 Windows 适配移植）。

`vario` 取自滑翔机仪表 *Variometer（升降速度表）*——在使用 Antigravity 时以极低视觉侵入代价，实时展示当前会话费用、上下文占用水位、子代理状态、账号额度池与 30 天用量热力图。

---

## 特性

- **Windows 全自动探测**：自动通过 `%LOCALAPPDATA%\Programs\antigravity`、Windows 注册表卸载项、`Program Files` 及 `ANTIGRAVITY_INSTALL_DIR` 定位 `app.asar`。
- **针对 Windows 的核心适配**：
  - 修复 `node:sqlite` 在 Windows 盘符路径（含空格）下的 `file:///C:/...` 只读 URI 构造问题。
  - 将状态与备份目录迁移至 `%LOCALAPPDATA%\ag-vario`（替代 macOS 专属的 `~/Library/Application Support`）。
  - 增加 `Antigravity.exe` 文件锁检测与重试机制，支持 `--kill` 自动关闭占用进程，防止写入 `app.asar` 时报错损坏。
- **零第三方依赖**：纯 Node.js（`>= 22.13.0`）原生实现，无需 `npm install`，提供一键 `.bat` 安装与无损还原脚本。
- **纯只读观测**：所有统计均在本地完成，不上传对话、不修改提示词、不干扰官方请求。

---

## 快速开始

**环境要求**：Windows 10/11 · Antigravity 2.0 桌面端（已验证 `v2.35.1` / `v2.35.2`）· Node.js `>= 22.13.0`

### 方式一：双击脚本（推荐）
1. **完全退出 Antigravity**（确认系统托盘无残留进程）。
2. 双击运行 **`install-windows.bat`**（如果想自动关闭运行中的客户端，可在命令行运行 `install-windows.bat --kill`）。
3. 重新打开 Antigravity 即可在顶栏与输入栏看到观测面板。

**卸载并无损还原原版**：
- 完全退出 Antigravity 后，双击运行 **`restore-windows.bat`** 即可逐字节还原原始 `app.asar`。

### 方式二：命令行
```powershell
git clone https://github.com/<your-username>/ag-vario-win.git
cd ag-vario-win
node scripts/install.js
```

常用参数：
- `--target "<app.asar 路径>"`：手动指定 `app.asar`。
- `--kill`：安装/还原前自动关闭正在运行的 `Antigravity.exe`。
- `--clean-source "<原版 app.asar 路径>"`：当目标文件已被其他插件修改时，指定洁净原版包路径。

还原命令：
```powershell
node scripts/restore.js
```

---

## 常见问题

- **Windows 更新后插件失效**：Antigravity 在退出时可能会静默升级覆盖 `resources\app.asar`，更新后重新运行一次 `install-windows.bat` 即可。
- **权限不足（`EPERM` / `EACCES`）**：若 Antigravity 安装在 `C:\Program Files\Antigravity`，请使用**管理员身份**运行命令行或批处理脚本。
- **备份与缓存路径**：默认保存在 `%LOCALAPPDATA%\ag-vario`，不污染 Antigravity 原有目录。

---

## 运行测试

```powershell
node --test test/*.test.js
```

---

## 致谢与协议

- 本项目基于 **[Staaaying/ag-vario](https://github.com/Staaaying/ag-vario)**（MIT License）移植并适配 Windows 平台。
- 底层窗口注入锚点、ASAR 校验与本地 RPC 约定参考自 **[antigravity-context-viewer](https://github.com/elviscjn-cjn/antigravity-context-viewer)**（MIT License）。
- 本项目采用 [MIT License](LICENSE) 开源。
