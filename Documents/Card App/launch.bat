@echo off
REM Simple Direct Launcher - No Shortcuts Needed
REM Just run this batch file directly to launch the app

setlocal enabledelayedexpansion

REM Get the directory where this script is located
cd /d "%~dp0"
set "APP_DIR=%cd%"
set "SETUP_MARKER=%APP_DIR%\.setup-complete"

REM Check if setup has been completed - if not, run setup first
if not exist "%SETUP_MARKER%" (
    echo.
    echo First-time setup required!
    echo.
    echo Starting automatic setup...
    echo.
    timeout /t 2 >nul
    call "%APP_DIR%\setup.bat"
    exit /b !errorlevel!
)

echo.
echo ========================================
echo  Digital Business Cards Launcher
echo ========================================
echo.
echo Checking prerequisites...
echo.

REM Check Node.js
where node >nul 2>nul
if !errorlevel! neq 0 (
    echo [ERROR] Node.js not found!
    echo.
    echo Please install from: https://nodejs.org ^(LTS version^)
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do echo [OK] Node.js %%i

REM Check npm
where npm >nul 2>nul
if !errorlevel! neq 0 (
    echo [ERROR] npm not found!
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do echo [OK] npm %%i

REM Check app structure
if not exist "%APP_DIR%\apps\web" (
    echo [ERROR] Cannot find apps\web folder
    pause
    exit /b 1
)

if not exist "%APP_DIR%\apps\desktop" (
    echo [ERROR] Cannot find apps\desktop folder
    pause
    exit /b 1
)

echo [OK] App structure found
echo.

REM Install dependencies if needed
if not exist "%APP_DIR%\apps\web\node_modules" (
    echo Installing dependencies ^(first time only, may take 2-3 minutes^)...
    echo.
    call npm run install:all
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo.
)

echo [OK] Dependencies ready
echo.
echo ========================================
echo  Starting Application
echo ========================================
echo.

REM Start web server completely in background (no window)
echo [1/2] Starting Web Server...
start "" /b cmd /c "cd /d "%APP_DIR%\apps\web" && npm run dev >nul 2>&1"

REM Wait for web server to start (React dev server usually takes 8-10 seconds)
echo Waiting for servers to start... this may take 10-15 seconds
timeout /t 12 /nobreak

REM Start desktop app completely in background (no window)
echo.
echo [2/2] Starting Desktop Application...
start "" /b cmd /c "cd /d "%APP_DIR%\apps\desktop" && npm run dev >nul 2>&1"

echo.
echo ========================================
echo  App Launching
echo ========================================
echo.
echo Desktop app is starting...
echo All services running in background ^(completely hidden^)
echo.
echo The app window will open momentarily.
echo Do not close this window until you're done.
echo.
echo ========================================
echo [SUCCESS] Application launching!
echo ========================================
echo.

timeout /t 3 >nul
