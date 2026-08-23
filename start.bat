@echo off
echo Starting Enterprise AI Research Assistant...
echo.

REM Run docker-compose up in detached mode. Redirect output to a temp file.
docker-compose up -d > temp_docker_output.txt 2>&1

REM Check if there was an error
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to start containers! Here is the error log:
    echo.
    type temp_docker_output.txt
    del temp_docker_output.txt
    pause
    exit /b %errorlevel%
)

REM Clean up the temp file on success
del temp_docker_output.txt

echo.
echo =======================================================
echo     APPLICATION STARTED SUCCESSFULLY
echo =======================================================
echo.
echo [Frontend URL]  http://localhost:5173
echo [Backend API]   http://localhost:8000/docs
echo [Database]      localhost:5432 (User: postgres, Pass: postgres)
echo.
echo Opening frontend in your browser...

REM Open the frontend URL in the default web browser
start http://localhost:5173

echo.
echo Showing live logs (press Ctrl+C to stop tracking)...
echo.
docker-compose logs -f
