@echo off
:: Redirect all output to log.txt so the AI can read it
> "%~dp0log.txt" 2>&1 (
    echo ===================================================
    echo   Medisphere - Full Stack Startup Script (Debug Mode)
    echo ===================================================
    echo This script will start both the backend and frontend.

    :: Get the directory of this script
    cd /d "%~dp0"

    echo.
    echo [1] Setting up and starting Backend API Server...
    cd ..\..\medisphere-backend\medisphere-backend

    echo Installing required Python dependencies...
    python -m pip install -r requirements.txt
    
    :: Instead of starting in a new window, we will try to run backend in background 
    :: or just start it and let the user see. But wait, if we start in a new window, 
    :: we can't capture its output easily.
    echo Starting backend...
    start "Medisphere Backend" cmd /c "python app.py > backend_log.txt 2>&1 || pause"

    echo.
    echo [2] Starting Frontend Web Server...
    cd ..\..\medisphere-frontend\medisphere-frontend

    timeout /t 3

    start http://localhost:8000

    echo Starting frontend server on port 8000...
    python -m http.server 8000
    
    echo npx fallback...
    call npx --yes http-server -p 8000 -c-1
)

:: Show a message to the user
echo I have recorded the errors. Please tell the AI that you ran the file.
pause
