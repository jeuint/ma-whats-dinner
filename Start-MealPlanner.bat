@echo off
cd /d "%~dp0"

rem Opens index.html with your default browser (Edge/Chrome)
rundll32.exe url.dll,FileProtocolHandler "%~dp0index.html"
if %ERRORLEVEL% NEQ 0 (
  echo Could not open Ma What's Dinner.
  echo Try double-clicking: Open-MealPlanner.ps1
  pause
)