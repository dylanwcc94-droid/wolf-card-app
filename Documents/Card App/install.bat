@echo off
REM Digital Business Cards - Quick Auto-Setup
REM Minimal version that just installs and launches

setlocal enabledelayedexpansion

cd /d "%~dp0"
set "APP_DIR=%cd%"

cls
echo.
echo ======================================================================
echo.
echo          Digital Business Cards - Automatic Installer
echo.
echo ======================================================================
echo.

REM Check Node.js
where node >nul 2>nul
if !errorlevel! neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please download and install Node.js:
    echo   https://nodejs.org ^(LTS version^)
    echo.
    echo After installing:
    echo   1. Restart your computer
    echo   2. Run this installer again
    echo.
    pause
    exit /b 1
)

echo [1/3] Checking Node.js... OK
echo.

REM Install dependencies
echo [2/3] Installing dependencies...
echo This may take 2-3 minutes...
echo.

REM Clean up old node_modules to prevent conflicts
if exist "%APP_DIR%\apps\desktop\node_modules" (
    echo Cleaning up old packages...
    rmdir /s /q "%APP_DIR%\apps\desktop\node_modules" >nul 2>&1
)

call npm run install:all >nul 2>&1
if !errorlevel! neq 0 (
    echo.
    echo [ERROR] Failed to install!
    echo Running detailed install to see errors...
    echo.
    call npm run install:all
    echo.
    echo If you still see errors, try:
    echo   1. Delete apps\desktop\node_modules folder
    echo   2. Delete apps\web\node_modules folder
    echo   3. Run install.bat again
    echo.
    pause
    exit /b 1
)

echo [2/3] Dependencies... OK
echo.

REM Setup placeholder .env files if they don't exist
echo [3/3] Configuring app...
echo.

if not exist "%APP_DIR%\apps\web\.env" (
    (
        echo PORT=5000
        echo SUPABASE_URL=https://your-supabase-url.supabase.co
        echo SUPABASE_KEY=your-supabase-anon-key
    ) > "%APP_DIR%\apps\web\.env"
    
    echo NOTE: Edit apps\web\.env with your Supabase credentials
)

if not exist "%APP_DIR%\apps\desktop\.env" (
    (
        echo REACT_APP_CARD_URL=http://localhost:5000
    ) > "%APP_DIR%\apps\desktop\.env"
)

echo [3/3] Configuration... OK
echo.

REM Mark setup as complete
echo. > "%APP_DIR%\.setup-complete"

echo ======================================================================
echo ✓ INSTALLATION COMPLETE!
echo ======================================================================
echo.
echo The app is ready to launch!
echo.
echo NEXT STEP - Configure Supabase:
echo   1. Open: apps\web\.env
echo   2. Replace with your Supabase credentials
echo   3. Optionally: Create database tables ^(see SETUP.md^)
echo.
echo Then just double-click launch.bat to start the app!
echo.
pause
