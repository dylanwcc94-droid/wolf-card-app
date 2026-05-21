@echo off
REM Public Network Access Setup - Make cards accessible from any network

echo.
echo ========================================
echo  Digital Business Cards
echo  PUBLIC NETWORK ACCESS SETUP
echo ========================================
echo.

echo This will set up your cards to be accessible from ANY WiFi network.
echo.
echo Options:
echo 1. Use ngrok (free, temporary public URL)
echo 2. Use your public IP (requires port forwarding)
echo 3. Deploy to Vercel (permanent, recommended)
echo.

set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    call :setup_ngrok
) else if "%choice%"=="2" (
    call :setup_public_ip
) else if "%choice%"=="3" (
    call :setup_vercel
) else (
    echo Invalid choice. Exiting.
    exit /b 1
)

goto :end

:setup_ngrok
echo.
echo Setting up ngrok tunnel...
echo.
echo Checking if ngrok is installed...

where ngrok >nul 2>nul
if %errorlevel% neq 0 (
    echo ngrok not found. Installing...
    echo.
    echo To install ngrok:
    echo 1. Go to: https://ngrok.com/download
    echo 2. Download ngrok for Windows
    echo 3. Extract to: C:\ngrok
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo.
echo Starting ngrok tunnel on port 5000...
echo This will create a public URL for your cards.
echo.

start "ngrok" cmd /k "ngrok http 5000"

echo.
echo ngrok is starting...
echo.
echo In the ngrok window, you'll see a URL like: https://xxxx-xx-xxx-xx-xx.ngrok.io
echo Copy that URL and update your QR codes by:
echo.
echo 1. In the desktop app, edit each card and save it
echo 2. New QR codes will use the public ngrok URL
echo.
echo The ngrok URL is temporary and will expire after 8 hours.
echo For permanent public access, use option 3 (Deploy to Vercel).
echo.

pause
goto :end

:setup_public_ip
echo.
echo Setup for Public IP (Port Forwarding)
echo.
echo To make cards accessible via your public IP:
echo.
echo 1. Find your public IP: https://www.whatismyipaddress.com/
echo 2. Log in to your router settings (usually 192.168.1.1 or 192.168.0.1)
echo 3. Set up Port Forwarding:
echo    - External Port: 5000
echo    - Internal IP: 192.168.0.27
echo    - Internal Port: 5000
echo 4. Update your .env file with your public IP
echo.
echo Warning: This exposes your computer to the internet.
echo         Use a firewall and strong passwords.
echo.
echo For safer public access, use ngrok (option 1) or Vercel (option 3).
echo.

set /p public_ip="Enter your public IP (or leave blank to skip): "

if not "%public_ip%"=="" (
    echo REACT_APP_CARD_URL=http://%public_ip%:5000 > apps\desktop\.env.public
    echo Updated: apps\desktop\.env.public
    echo Use this URL in QR codes: http://%public_ip%:5000
)

pause
goto :end

:setup_vercel
echo.
echo Setup for Vercel Deployment
echo.
echo For permanent public access, deploy to Vercel.
echo.
echo Steps:
echo 1. Install Vercel CLI: npm install -g vercel
echo 2. From project directory, run: vercel
echo 3. Follow the prompts
echo 4. Vercel will give you a public URL
echo 5. Update your QR codes with that URL
echo.
echo See: DEPLOYMENT.md for detailed instructions
echo.

pause
goto :end

:end
echo.
echo Setup complete!
echo.
pause
exit /b 0
