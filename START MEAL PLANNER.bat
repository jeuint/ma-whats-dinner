@echo off
title Ma What's Dinner server
cd /d "%~dp0"

for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8766" ^| findstr LISTENING') do taskkill /PID %%a /F >nul 2>&1

start "MaWhatsDinnerServer" /MIN powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0StaticServer.ps1"

timeout /t 2 /nobreak >nul

start "" "http://127.0.0.1:8766/"

echo.
echo Ma What's Dinner should open in your browser.
echo If not, copy this into Edge or Chrome:
echo    http://127.0.0.1:8766/
echo.
echo Leave the minimized server window running.
pause