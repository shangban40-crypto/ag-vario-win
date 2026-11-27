@echo off
setlocal
title ag-vario-win Restore

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js ^>= 22.13.0 is required. Download from https://nodejs.org/
    pause
    exit /b 1
)

echo [ag-vario-win] Restoring original Antigravity app.asar...
node "%~dp0scripts\restore.js" %*

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Restore failed. If Antigravity is running, close it completely and retry,
    echo         or run: restore-windows.bat --kill
    pause
    exit /b 1
)

echo.
echo [OK] Original app.asar restored!
pause
