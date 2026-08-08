@echo off
REM =========================================================
REM start.bat
REM Double-click this file to start both the backend and
REM frontend servers at once. Opens two separate windows so
REM you can see each server's logs.
REM
REM Requirements: Node.js must already be installed, and you
REM must have run "npm install" once in both backend/ and
REM frontend/ folders before using this.
REM =========================================================

echo Starting Karigar App...
echo.

REM Get the folder this .bat file is sitting in (the project root)
set ROOT=%~dp0

REM Start the backend server in its own window
start "Karigar Backend" cmd /k "cd /d %ROOT%backend && npm run dev"

REM Small delay so the backend has a moment to boot up first
timeout /t 2 /nobreak >nul

REM Start the frontend server in its own window
start "Karigar Frontend" cmd /k "cd /d %ROOT%frontend && npm run dev"

echo.
echo Both servers are starting in separate windows.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo You can close THIS window now -- the two server windows will keep running.
pause
