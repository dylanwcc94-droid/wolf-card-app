@echo off
REM Digital Business Cards - Quick Launch Script
REM This script launches both the web server and desktop app

setlocal enabledelayedexpansion

echo.
echo ========================================
echo  Digital Business Cards - Starting...
echo ========================================
echo.

REM Get the directory where this script is located
cd /d "%~dp0"
set "APP_DIR=%cd%"

REM Verify we're in the right directory
if not exist "apps\web" (
    echo Error: Cannot find 'apps' folder!
    echo Expected to find: %APP_DIR%\apps\web
    echo.
    echo This batch file must be in the main "Card App" folder.
    echo.
    pause
    exit /b 1
)

REM Check if Node.js is installed
where node >nul 2>nul
if !errorlevel! neq 0 (
    echo Error: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org
    echo ^(Choose the LTS version^)
    echo.
    echo After installing:
    echo 1. Restart your computer
    echo 2. Try launching this script again
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found

REM Check if npm is available
where npm >nul 2>nul
if !errorlevel! neq 0 (
    echo Error: npm is not working!
    echo.
    echo Please reinstall Node.js and make sure to add it to PATH
    echo.
    pause
    exit /b 1
)

echo ✓ npm found
echo.

REM Check if dependencies need to be installed
if not exist "apps\web\node_modules" (
    echo Installing dependencies (this may take 2-3 minutes on first launch)...
    echo.
    call npm run install:all
    if !errorlevel! neq 0 (
        echo.
        echo Error installing dependencies!
        echo.
        echo Try these steps:
        echo 1. Open PowerShell
        echo 2. Run: cd "%APP_DIR%"
        echo 3. Run: npm run install:all
        echo.
        pause
        exit /b 1
    )
    echo.
)

echo ✓ Dependencies ready
echo.

REM Check .env files exist
if not exist "apps\web\.env" (
    echo Warning: apps/web/.env not found!
    echo Please create it with your Supabase credentials.
    echo See SETUP.md for details.
    echo.
)

if not exist "apps\desktop\.env" (
    echo Warning: apps/desktop/.env not found!
    echo Please create it with REACT_APP_CARD_URL=http://localhost:5000
    echo See SETUP.md for details.
    echo.
)

echo Starting servers...
echo.

REM Start web server in new terminal
echo ✓ Starting Web Server on port 5000...
start "Digital Business Cards - Web Server" cmd /k "title Web Server && cd /d "%APP_DIR%\apps\web" && npm run dev"

REM Wait a moment for web server to start
timeout /t 4 /nobreak

REM Start desktop app in new terminal
echo ✓ Starting Desktop Application...
start "Digital Business Cards - Desktop" cmd /k "title Desktop App && cd /d "%APP_DIR%\apps\desktop" && npm run dev"

echo.
echo ========================================
echo ✓ SERVERS STARTING!
echo ========================================
echo.
echo Two terminal windows will open:
echo.
echo 1. WEB SERVER TERMINAL
echo    - Keep this running in background
echo    - Shows: "Server running on port 5000"
echo.
echo 2. DESKTOP APP TERMINAL  
echo    - Your app will launch in a new window
echo    - You can minimize this terminal
echo.
echo NEXT STEPS:
echo 1. Wait for both to finish starting (30 seconds)
echo 2. Create your first business card
echo 3. Test scanning the QR code
echo 4. Share with others!
echo.
echo If something goes wrong, see TROUBLESHOOTING.md
echo.
echo ========================================
echo.

REM Keep this window open for 8 seconds so user can see messages
timeout /t 8 >nul
