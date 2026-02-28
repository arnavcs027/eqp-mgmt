#!/usr/bin/env powershell
<#
.SYNOPSIS
    Push Equipment Management System to GitHub
.DESCRIPTION
    Automates git initialization and pushing to GitHub
#>

param(
    [string]$GitHubUsername = "",
    [string]$RepositoryName = "equipment-mgmt",
    [string]$GitUserName = "",
    [string]$GitUserEmail = ""
)

# Colors for output
$Green = [ConsoleColor]::Green
$Yellow = [ConsoleColor]::Yellow
$Red = [ConsoleColor]::Red
$Cyan = [ConsoleColor]::Cyan

Write-Host "================================================" -ForegroundColor $Cyan
Write-Host "Equipment Management System - GitHub Push" -ForegroundColor $Cyan
Write-Host "================================================" -ForegroundColor $Cyan
Write-Host ""

# Get inputs if not provided
if (-not $GitHubUsername) {
    $GitHubUsername = Read-Host "Enter your GitHub username"
}

if (-not $RepositoryName) {
    $RepositoryName = Read-Host "Enter repository name (default: equipment-mgmt)" 
    if (-not $RepositoryName) { $RepositoryName = "equipment-mgmt" }
}

if (-not $GitUserName) {
    $GitUserName = Read-Host "Enter your Git user name"
}

if (-not $GitUserEmail) {
    $GitUserEmail = Read-Host "Enter your Git email"
}

$ProjectPath = "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt"
$RepositoryUrl = "https://github.com/$GitHubUsername/$RepositoryName.git"

Write-Host ""
Write-Host "Configuration:" -ForegroundColor $Yellow
Write-Host "  GitHub Username: $GitHubUsername"
Write-Host "  Repository Name: $RepositoryName"
Write-Host "  Git User: $GitUserName"
Write-Host "  Repository URL: $RepositoryUrl"
Write-Host ""

$Confirm = Read-Host "Is this correct? (y/n)"
if ($Confirm -ne "y") {
    Write-Host "Aborted by user" -ForegroundColor $Red
    exit 1
}

Write-Host ""

# Navigate to project
Write-Host "Navigating to project directory..." -ForegroundColor $Green
cd $ProjectPath

# Check if git is installed
Write-Host "Checking Git installation..." -ForegroundColor $Green
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Git is not installed!" -ForegroundColor $Red
    Write-Host "Please install Git from: https://git-scm.com/download/win" -ForegroundColor $Red
    exit 1
}

# Initialize git
Write-Host "Initializing Git repository..." -ForegroundColor $Green
git init
git config user.name $GitUserName
git config user.email $GitUserEmail

# Add files
Write-Host "Adding files to staging area..." -ForegroundColor $Green
git add .

# Show status
Write-Host ""
Write-Host "Files to be committed:" -ForegroundColor $Yellow
git status --short

# Commit
Write-Host ""
Write-Host "Creating initial commit..." -ForegroundColor $Green
git commit -m @"
Initial commit: Equipment Management System

- Backend: Spring Boot 3.2.3 with Java 21 LTS
- Frontend: React 18 with Vite 7.3.1
- Database: H2 in-memory with sample data
- Build Tool: Maven 3.9.12
- Package Manager: npm

Features:
- Equipment CRUD operations
- Maintenance tracking
- Equipment type management
- CORS support for frontend integration
- H2 console for database management

How to Run:
- Backend: java -jar backend/target/equipment-mgmt-0.0.1-SNAPSHOT.jar
- Frontend: cd frontend && npm run dev
- Access: http://localhost:5173

Database:
- Type: H2 In-Memory
- Seed Data: 9 equipment types, 5 equipment items, 3 maintenance logs
"@

# Set main branch
Write-Host "Setting main branch..." -ForegroundColor $Green
git branch -M main

# Add remote
Write-Host "Adding remote origin..." -ForegroundColor $Green
git remote add origin $RepositoryUrl

# Push
Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor $Green
Write-Host "You may be prompted to authenticate with GitHub" -ForegroundColor $Yellow
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor $Green
    Write-Host ""
    Write-Host "Repository URL: https://github.com/$GitHubUsername/$RepositoryName" -ForegroundColor $Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Push failed!" -ForegroundColor $Red
    Write-Host "Check your GitHub credentials and try again" -ForegroundColor $Red
    exit 1
}
