@echo off
REM Diagnostic tool to test if both servers are running and cards are accessible

echo.
echo ========================================
echo  Card App Diagnostic Tool
echo ========================================
echo.

REM Test web server
echo [1/3] Testing web server on port 5000...
powershell -Command "$result = try { Invoke-WebRequest -Uri 'http://localhost:5000/api/health' -TimeoutSec 2 -ErrorAction Stop } catch { $null }; if ($result) { Write-Host '✓ Web server is running' -ForegroundColor Green } else { Write-Host '✗ Web server not responding' -ForegroundColor Red }"

echo.

REM Test desktop API
echo [2/3] Testing desktop API on port 3001...
powershell -Command "$result = try { Invoke-WebRequest -Uri 'http://localhost:3001/api/health' -TimeoutSec 2 -ErrorAction Stop } catch { $null }; if ($result) { Write-Host '✓ Desktop API is running' -ForegroundColor Green } else { Write-Host '✗ Desktop API not responding' -ForegroundColor Red }"

echo.

REM Test getting all cards
echo [3/3] Testing card retrieval...
powershell -Command "$result = try { (Invoke-WebRequest -Uri 'http://localhost:3001/api/cards/all' -TimeoutSec 2 -ErrorAction Stop).Content | ConvertFrom-Json } catch { @() }; if ($result -and $result.Length -gt 0) { Write-Host ('✓ Found ' + $result.Length + ' card(s)' ) -ForegroundColor Green; foreach ($card in $result) { Write-Host ('  - ' + $card.name + ' (URL: ' + $card.card_url + ')') } } else { Write-Host '✗ No cards found in database' -ForegroundColor Red }"

echo.
echo ========================================
echo.
echo If Desktop API is not running:
echo   1. Make sure launch.bat completed
echo   2. Check that the Electron window opened
echo   3. Try restarting launch.bat
echo.
echo If cards are not found:
echo   1. Create a card in the desktop app
echo   2. Make sure it appears in the card list
echo   3. Run this diagnostic again
echo.

pause
