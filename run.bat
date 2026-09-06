@echo off
title Ceylon Weaves - Dev Launcher

:: 1. Start the Next.js dev server in a new window
start "Next.js App" cmd /k "npm run dev"

:: 2. Wait 3 seconds to let Next.js spin up, then start Stripe Listen
timeout /t 3 /nobreak >nul
start "Stripe Listener" cmd /k "stripe listen --forward-to localhost:3000/api/webhooks"

:: 3. Keep this main window open as your testing/trigger terminal
cls
echo ========================================================
echo   Ceylon Weaves Dev Environment Running!
echo ========================================================
echo.
echo   [1] Next.js dev server running on port 3000
echo   [2] Stripe CLI listener forwarding to /api/webhooks
echo.
echo   Press any key to send a test webhook:
echo   stripe trigger checkout.session.completed
echo ========================================================
echo.

:loop
pause >nul
echo Triggering checkout.session.completed...
call stripe trigger checkout.session.completed
echo Done! Press any key to trigger again...
goto loop