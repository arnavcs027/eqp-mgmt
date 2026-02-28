#!/usr/bin/env powershell
# Equipment Management System - Startup Script

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Equipment Management System - Starting..." -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

# Set Java Home
$env:JAVA_HOME = "C:\Users\win11\.jdk\jdk-21.0.8(1)"

# Stop any existing Java processes
Write-Host "Stopping any existing Java processes..." -ForegroundColor Yellow
Stop-Process -Name "java" -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Start Backend
Write-Host ""
Write-Host "Starting Backend (Spring Boot)..." -ForegroundColor Green
Write-Host "Backend will run on: http://localhost:8080" -ForegroundColor Green
Write-Host "H2 Console: http://localhost:8080/h2-console" -ForegroundColor Green
Write-Host ""

$backendJar = "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt\backend\target\equipment-mgmt-0.0.1-SNAPSHOT.jar"

if (-not (Test-Path $backendJar)) {
    Write-Host "ERROR: Backend JAR not found. Please run build first:" -ForegroundColor Red
    Write-Host "cd backend && mvn clean package -DskipTests" -ForegroundColor Red
    exit 1
}

# Start backend in background
$backendProcess = Start-Process -FilePath "$env:JAVA_HOME\bin\java.exe" `
    -ArgumentList "-jar", $backendJar `
    -PassThru `
    -NoNewWindow

Write-Host "Backend started (PID: $($backendProcess.Id))" -ForegroundColor Green
Start-Sleep -Seconds 8

# Start Frontend
Write-Host ""
Write-Host "Starting Frontend (React + Vite)..." -ForegroundColor Green
Write-Host "Frontend will run on: http://localhost:5173" -ForegroundColor Green
Write-Host ""

cd "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt\frontend"

Write-Host "Open your browser and visit:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Backend API: http://localhost:8080" -ForegroundColor Cyan
Write-Host "  H2 Console: http://localhost:8080/h2-console" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the frontend (backend will continue running)" -ForegroundColor Yellow
Write-Host ""

# Start frontend
npm run dev

# Cleanup
Write-Host ""
Write-Host "Stopping backend..." -ForegroundColor Yellow
Stop-Process -Id $backendProcess.Id -Force -ErrorAction SilentlyContinue
Write-Host "Application stopped" -ForegroundColor Yellow
