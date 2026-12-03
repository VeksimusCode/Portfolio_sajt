@echo off
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js nije pronadjen. Instalirajte ga pa ponovo otvorite ovu datoteku.
  pause
  exit /b 1
)
echo Ostavite ovaj prozor otvoren dok pregledate sajt.
node.exe scripts\pregled.mjs --otvori
if errorlevel 1 pause
