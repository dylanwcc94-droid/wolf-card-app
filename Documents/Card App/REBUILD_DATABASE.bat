@echo off
REM This script deletes the existing database so it can be rebuilt fresh
REM This is useful if you're testing new features

echo.
echo ============================================================
echo  REBUILD DATABASE - Remove old cards and reset
echo ============================================================
echo.
echo This will DELETE all your cards from the desktop app.
echo The web server database (Supabase) will NOT be affected.
echo.
pause

REM Get the AppData directory
set APPDATA_DIR=%APPDATA%\digital-business-cards-desktop

if not exist "%APPDATA_DIR%" (
    echo Database folder not found at: %APPDATA_DIR%
    echo Nothing to delete.
    pause
    exit /b 1
)

if not exist "%APPDATA_DIR%\cards.db" (
    echo Database file not found: %APPDATA_DIR%\cards.db
    echo Nothing to delete.
    pause
    exit /b 1
)

echo.
echo Deleting database at: %APPDATA_DIR%\cards.db
del "%APPDATA_DIR%\cards.db" /Q

if exist "%APPDATA_DIR%\cards.db" (
    echo ERROR: Could not delete database file.
    echo Make sure the desktop app is NOT running.
    pause
    exit /b 1
)

echo.
echo ✓ Database deleted successfully!
echo.
echo Next steps:
echo 1. Start the desktop app (it will create a new empty database)
echo 2. Create your cards fresh with the new features
echo.
pause
