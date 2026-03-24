@echo off
cd /d "%~dp0"
echo Starting Nestora Studio on http://127.0.0.1:4173/
echo Keep this window open while previewing the site.
echo.
npm.cmd run dev -- --host 127.0.0.1 --port 4173
echo.
echo The dev server stopped. Press any key to close this window.
pause >nul
