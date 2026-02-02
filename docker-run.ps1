# Hearconet Application - Docker Quick Start
# Run this script to manage Docker containers

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Hearconet Application - Docker Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Docker is running
try {
    docker --version | Out-Null
    Write-Host "✓ Docker is installed and running" -ForegroundColor Green
}
catch {
    Write-Host "✗ ERROR: Docker is not installed or not running!" -ForegroundColor Red
    Write-Host "  Please install Docker Desktop and start it." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Choose an option:" -ForegroundColor Yellow
Write-Host "1. Start application (Production)" -ForegroundColor White
Write-Host "2. Start application (Development with hot-reload)" -ForegroundColor White
Write-Host "3. Stop application" -ForegroundColor White
Write-Host "4. View logs" -ForegroundColor White
Write-Host "5. Restart application" -ForegroundColor White
Write-Host "6. Clean up (remove all containers and volumes)" -ForegroundColor White
Write-Host "7. Build images only" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-7)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Starting application in PRODUCTION mode..." -ForegroundColor Green
        docker-compose up --build -d
        Write-Host ""
        Write-Host "✓ Application started!" -ForegroundColor Green
        Write-Host "  Frontend: http://localhost:8081" -ForegroundColor Cyan
        Write-Host "  Backend:  http://localhost:5000" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "To view logs, run: docker-compose logs -f" -ForegroundColor Yellow
    }
    "2" {
        Write-Host ""
        Write-Host "Starting application in DEVELOPMENT mode..." -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
        docker-compose -f docker-compose.dev.yml up --build
    }
    "3" {
        Write-Host ""
        Write-Host "Stopping application..." -ForegroundColor Yellow
        docker-compose down
        docker-compose -f docker-compose.dev.yml down
        Write-Host "✓ Application stopped" -ForegroundColor Green
    }
    "4" {
        Write-Host ""
        Write-Host "Showing logs (Press Ctrl+C to exit)..." -ForegroundColor Yellow
        docker-compose logs -f
    }
    "5" {
        Write-Host ""
        Write-Host "Restarting application..." -ForegroundColor Yellow
        docker-compose restart
        Write-Host "✓ Application restarted" -ForegroundColor Green
    }
    "6" {
        Write-Host ""
        Write-Host "WARNING: This will remove all containers and data!" -ForegroundColor Red
        $confirm = Read-Host "Are you sure? (y/n)"
        if ($confirm -eq 'y') {
            docker-compose down -v
            docker-compose -f docker-compose.dev.yml down -v
            Write-Host "✓ Cleanup complete" -ForegroundColor Green
        }
        else {
            Write-Host "Cancelled" -ForegroundColor Yellow
        }
    }
    "7" {
        Write-Host ""
        Write-Host "Building Docker images..." -ForegroundColor Yellow
        docker-compose build
        Write-Host "✓ Build complete" -ForegroundColor Green
    }
    default {
        Write-Host "Invalid choice!" -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
