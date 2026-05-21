@echo off
REM View the application logs to diagnose issues

echo.
echo ========================================
echo  Application Log Viewer
echo ========================================
echo.

REM Get the AppData path for current user
for /f "tokens=*" %%i in ('echo %APPDATA%') do set APPDATA=%%i

REM Look for the log file in Electron userData directory
set LOGFILE=%APPDATA%\digital-business-cards-desktop\app.log

if not exist "%LOGFILE%" (
    echo No log file found yet. Run launch.bat first.
    echo.
    echo Expected location: %LOGFILE%
    echo.
) else (
    echo Showing latest log entries:
    echo.
    powershell -Command "Get-Content '%LOGFILE%' -Tail 50"
    echo.
    echo.
    echo Full log path: %LOGFILE%
)

pause
