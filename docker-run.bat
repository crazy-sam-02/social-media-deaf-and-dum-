@echo off
echo ========================================
echo  Hearconet Application - Docker Setup
echo ========================================
echo.

echo Checking if Docker is running...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not installed or not running!
    echo Please install Docker Desktop and start it.
    pause
    exit /b 1
)

echo Docker is installed and running.
echo.

echo Choose an option:
echo 1. Start application (Production)
echo 2. Start application (Development with hot-reload)
echo 3. Stop application
echo 4. View logs
echo 5. Clean up (remove all containers and volumes)
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo.
    echo Starting application in PRODUCTION mode...
    docker-compose up --build -d
    echo.
    echo Application started!
    echo Frontend: http://localhost:8081
    echo Backend:  http://localhost:5000
    echo.
    echo To view logs, run: docker-compose logs -f
) else if "%choice%"=="2" (
    echo.
    echo Starting application in DEVELOPMENT mode...
    docker-compose -f docker-compose.dev.yml up --build
) else if "%choice%"=="3" (
    echo.
    echo Stopping application...
    docker-compose down
    docker-compose -f docker-compose.dev.yml down
    echo Application stopped.
) else if "%choice%"=="4" (
    echo.
    echo Showing logs (Press Ctrl+C to exit)...
    docker-compose logs -f
) else if "%choice%"=="5" (
    echo.
    echo WARNING: This will remove all containers and data!
    set /p confirm="Are you sure? (y/n): "
    if /i "%confirm%"=="y" (
        docker-compose down -v
        docker-compose -f docker-compose.dev.yml down -v
        echo Cleanup complete.
    )
) else (
    echo Invalid choice!
)

echo.
pause
