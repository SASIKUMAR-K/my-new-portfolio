@echo off
setlocal EnableExtensions
title Sasikumar Portfolio - Full-Stack Launcher

:: Always execute from the project root directory
cd /d "%~dp0"

echo ==============================================================
echo   SASIKUMAR.NEXUS // FULL-STACK SERVER LAUNCHER
echo ==============================================================
echo.

:: 1. Verify Node.js / npm & Frontend dependencies
where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js / npm was not found in your PATH.
    echo         Please install Node.js 20+ from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules\" (
    echo [1/4] Installing frontend dependencies ^(npm install^)...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Frontend npm install failed.
        pause
        exit /b 1
    )
) else (
    echo [1/4] Frontend dependencies ready ^(node_modules^).
)

:: 2. Verify Python & Backend virtual environment
if not exist "backend\.venv\Scripts\python.exe" (
    echo [2/4] Setting up Python virtual environment ^(backend\.venv^)...
    py -3.11 --version >nul 2>nul
    if not errorlevel 1 (
        py -3.11 -m venv "backend\.venv"
    ) else (
        python -m venv "backend\.venv"
    )
    if not exist "backend\.venv\Scripts\python.exe" (
        echo [ERROR] Could not create backend\.venv. Please install Python 3.11+.
        pause
        exit /b 1
    )
    echo       Installing FastAPI backend packages...
    "backend\.venv\Scripts\python.exe" -m pip install --upgrade pip >nul 2>nul
    "backend\.venv\Scripts\python.exe" -m pip install -r "backend\requirements.txt"
    if errorlevel 1 (
        echo [ERROR] Failed to install backend\requirements.txt.
        pause
        exit /b 1
    )
) else (
    echo [2/4] Backend virtual environment ready ^(backend\.venv^).
)

:: 3. Launch FastAPI Backend Server (Port 8000)
echo [3/4] Starting FastAPI Backend on http://127.0.0.1:8000 ...
start "Sasikumar Portfolio - Backend API [8000]" /D "%~dp0backend" cmd /k ".venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"

:: 4. Launch Vite React Frontend Server (Port 5173)
echo [4/4] Starting Vite React Frontend on http://localhost:5173 ...
start "Sasikumar Portfolio - Frontend UI [5173]" /D "%~dp0" cmd /k "npm run dev -- --host 127.0.0.1 --port 5173"

:: Wait until Frontend port 5173 is accepting TCP connections, then open default browser
echo.
echo Waiting for Frontend dev server to be ready...
powershell -NoProfile -ExecutionPolicy Bypass -Command "for ($i = 0; $i -lt 35; $i++) { try { $c = New-Object System.Net.Sockets.TcpClient('127.0.0.1', 5173); $c.Close(); break } catch { Start-Sleep -Milliseconds 350 } }"

echo Opening http://localhost:5173 in your browser...
start "" "http://localhost:5173"

echo.
echo ==============================================================
echo   SERVERS LAUNCHED SUCCESSFULLY!
echo   Frontend UI  : http://localhost:5173
echo   Backend API  : http://127.0.0.1:8000
echo   Swagger Docs : http://127.0.0.1:8000/docs
echo ==============================================================
timeout /t 4 >nul
exit /b 0
