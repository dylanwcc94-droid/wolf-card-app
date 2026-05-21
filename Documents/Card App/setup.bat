@echo off
REM Digital Business Cards - Automated First-Time Setup
REM This script sets up everything automatically for first-time users

setlocal enabledelayedexpansion

REM Get the directory where this script is located
cd /d "%~dp0"
set "APP_DIR=%cd%"
set "SETUP_MARKER=%APP_DIR%\.setup-complete"

REM Clear screen for cleaner output
cls

echo.
echo ======================================================================
echo.
echo   Digital Business Cards App - Automatic Setup
echo.
echo ======================================================================
echo.

REM Check if already setup
if exist "%SETUP_MARKER%" (
    echo Setup already completed!
    echo.
    echo Launching app...
    timeout /t 2 >nul
    call "%APP_DIR%\launch.bat"
    exit /b 0
)

echo This script will automatically:
echo   1. Verify Node.js is installed
echo   2. Install all dependencies
echo   3. Configure your Supabase connection
echo   4. Launch the application
echo.
echo The first run may take 2-3 minutes.
echo Subsequent launches will be instant!
echo.
pause

cls
echo.
echo ======================================================================
echo Step 1: Checking Node.js Installation
echo ======================================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if !errorlevel! neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo The app needs Node.js to run.
    echo.
    echo Next Steps:
    echo   1. Click the link below to download Node.js:
    echo      https://nodejs.org ^(Download LTS version^)
    echo   2. Run the installer with default settings
    echo   3. Restart your computer
    echo   4. Run this setup script again
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js %NODE_VERSION% is installed
echo.

where npm >nul 2>nul
if !errorlevel! neq 0 (
    echo [ERROR] npm is not working!
    echo.
    echo Please reinstall Node.js from https://nodejs.org
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm %NPM_VERSION% is installed
echo.

pause

cls
echo.
echo ======================================================================
echo Step 2: Installing Dependencies
echo ======================================================================
echo.
echo This may take 2-3 minutes on first run...
echo Please wait...
echo.

REM Clean up old node_modules to prevent conflicts
if exist "%APP_DIR%\apps\desktop\node_modules" (
    echo Cleaning up old packages...
    rmdir /s /q "%APP_DIR%\apps\desktop\node_modules" >nul 2>&1
)

call npm run install:all

if !errorlevel! neq 0 (
    echo.
    echo [ERROR] Failed to install dependencies!
    echo.
    echo Try these steps:
    echo   1. Delete the "node_modules" folders in apps\desktop and apps\web
    echo   2. Run this setup script again
    echo.
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully!
echo.
pause

cls
echo.
echo ======================================================================
echo Step 3: Configure Supabase Connection
echo ======================================================================
echo.
echo The app needs your Supabase credentials to work.
echo.
echo Do you have a Supabase account with API credentials?
echo.
echo   [Y] Yes, I have my credentials
echo   [N] No, I need to create one first
echo.
set /p CHOICE="Choose (Y/N): "

if /i "!CHOICE!"=="N" (
    cls
    echo.
    echo To get Supabase credentials:
    echo.
    echo   1. Go to: https://supabase.com
    echo   2. Click "Sign Up"
    echo   3. Create a new project
    echo   4. Go to Settings ^> API
    echo   5. Copy "Project URL" and "anon public" key
    echo   6. Come back and run this script again
    echo.
    pause
    exit /b 0
)

REM Create web .env file
cls
echo.
echo ======================================================================
echo Configuring Web Server
echo ======================================================================
echo.
echo Enter your Supabase credentials:
echo.

set /p SUPABASE_URL="Supabase Project URL (https://xxxxx.supabase.co): "
set /p SUPABASE_KEY="Supabase anon public key (starts with 'eyJ'): "

if "!SUPABASE_URL!"=="" (
    echo.
    echo Error: Supabase URL cannot be empty!
    pause
    exit /b 1
)

if "!SUPABASE_KEY!"=="" (
    echo.
    echo Error: Supabase key cannot be empty!
    pause
    exit /b 1
)

echo.
echo Creating .env file...
echo.

(
    echo PORT=5000
    echo SUPABASE_URL=!SUPABASE_URL!
    echo SUPABASE_KEY=!SUPABASE_KEY!
) > "%APP_DIR%\apps\web\.env"

echo [OK] Web server configured
echo.

REM Create desktop .env file
(
    echo REACT_APP_CARD_URL=http://localhost:5000
) > "%APP_DIR%\apps\desktop\.env"

echo [OK] Desktop app configured
echo.

pause

cls
echo.
echo ======================================================================
echo Step 4: Creating Database Tables
echo ======================================================================
echo.
echo Creating tables in Supabase...
echo.
echo Instructions:
echo   1. Go to your Supabase project dashboard
echo   2. Click "SQL Editor" on the left
echo   3. Click "New Query"
echo   4. Copy and paste this SQL code:
echo.
echo (SQL script will be displayed below)
echo.
pause

cls
echo.
echo Copy everything below and paste it into Supabase SQL Editor:
echo.
echo ========== COPY FROM HERE ==========
echo.
echo CREATE TABLE cards (
echo   id TEXT PRIMARY KEY,
echo   name TEXT NOT NULL,
echo   title TEXT,
echo   company TEXT,
echo   email TEXT,
echo   phone TEXT,
echo   website TEXT,
echo   background_color TEXT DEFAULT '#ffffff',
echo   logo_url TEXT,
echo   card_url TEXT UNIQUE NOT NULL,
echo   created_at TIMESTAMP DEFAULT NOW(^),
echo   updated_at TIMESTAMP DEFAULT NOW(^)
echo ^);
echo.
echo CREATE TABLE scans (
echo   id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
echo   card_id TEXT NOT NULL REFERENCES cards(id^) ON DELETE CASCADE,
echo   count INTEGER DEFAULT 1,
echo   UNIQUE(card_id^)
echo ^);
echo.
echo CREATE INDEX idx_cards_card_url ON cards(card_url^);
echo.
echo ========== COPY TO HERE ==========
echo.
echo After running this SQL in Supabase, press any key to continue...
echo.
pause

cls
echo.
echo ======================================================================
echo ✓ SETUP COMPLETE!
echo ======================================================================
echo.
echo Your app is ready to use!
echo.
echo Next time you open the app, just double-click:
echo   launch.bat
echo.
echo Press any key to launch the app now...
echo.
pause

REM Mark setup as complete
echo. > "%SETUP_MARKER%"

REM Launch the app
call "%APP_DIR%\launch.bat"
