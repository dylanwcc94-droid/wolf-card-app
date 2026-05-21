@echo off
REM Create Desktop Shortcut for Digital Business Cards
REM Run this script ONCE to create a shortcut on your desktop

setlocal enabledelayedexpansion

REM Get the full path of this script's directory
cd /d "%~dp0"
set "APP_DIR=%cd%"

echo.
echo ===============================================
echo  Creating Desktop Shortcut
echo ===============================================
echo.

REM Create the shortcut using VBScript
set "TEMP_VBS=%temp%\create_shortcut_%RANDOM%.vbs"

(
echo Set oWS = WScript.CreateObject("WScript.Shell"^)
echo sDesktop = oWS.SpecialFolders("Desktop"^)
echo sLinkFile = sDesktop ^& "\Digital Business Cards.lnk"
echo Set oLink = oWS.CreateShortcut(sLinkFile^)
echo oLink.TargetPath = "%APP_DIR%\launch-app.bat"
echo oLink.WorkingDirectory = "%APP_DIR%"
echo oLink.Description = "Launch Digital Business Cards Application"
echo oLink.WindowStyle = 1
echo oLink.Save
echo WScript.Echo "Success"
) > "%TEMP_VBS%"

REM Run the VBScript
cscript.exe //nologo "%TEMP_VBS%"

REM Check if shortcut was created
if errorlevel 1 (
    echo.
    echo ✗ Error creating shortcut with VBScript
    echo.
    echo Trying alternative method...
    REM Try using PowerShell as fallback
    powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut([System.IO.Path]::Combine($WshShell.SpecialFolders('Desktop'), 'Digital Business Cards.lnk')); $Shortcut.TargetPath = '%APP_DIR%\launch-app.bat'; $Shortcut.WorkingDirectory = '%APP_DIR%'; $Shortcut.Description = 'Launch Digital Business Cards Application'; $Shortcut.Save()" 2>nul
    
    if errorlevel 1 (
        echo ✗ Failed to create shortcut automatically
        echo.
        echo Manual Solution:
        echo ================
        echo 1. Right-click your Desktop
        echo 2. Click "New" ^> "Shortcut"
        echo 3. Paste this path:
        echo    %APP_DIR%\launch-app.bat
        echo 4. Click Next
        echo 5. Name it: Digital Business Cards
        echo 6. Click Finish
        echo.
        pause
        exit /b 1
    )
)

REM Clean up temp file
if exist "%TEMP_VBS%" del "%TEMP_VBS%"

echo.
echo ===============================================
echo ✓ SUCCESS!
echo ===============================================
echo.
echo Shortcut created on your Desktop!
echo.
echo Next Steps:
echo 1. Find "Digital Business Cards.lnk" on your Desktop
echo 2. Double-click it to launch the app
echo.
echo The app will:
echo - Start the web server (background)
echo - Launch the desktop application
echo - Be ready for you to create cards!
echo.
pause
