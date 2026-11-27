@echo off
setlocal
title ag-vario-win Installer

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js ^>= 22.13.0 is required. Download from https://nodejs.org/
    pause
    exit /b 1
)

echo [ag-vario-win] Installing HUD into Antigravity...
node "%~dp0scripts\install.js" %*

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed. If Antigravity is running, close it completely and retry,
    echo         or run: install-windows.bat --kill
    pause
    exit /b 1
)

echo.
echo [OK] Installation complete! Launch Antigravity to see the HUD.
pause
