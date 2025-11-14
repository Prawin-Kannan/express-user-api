# Quick GitHub Push Script for Prawin-Kannan
Write-Host "=== Push to GitHub ===" -ForegroundColor Cyan
Write-Host ""

$username = "Prawin-Kannan"
Write-Host "GitHub Username: $username" -ForegroundColor Green
Write-Host ""

# Ask for repository name
$repoName = Read-Host "Enter your repository name (e.g., express-user-api)"

if (-not $repoName) {
    Write-Host "Repository name is required. Exiting." -ForegroundColor Red
    exit
}

$repoUrl = "https://github.com/$username/$repoName.git"
Write-Host ""
Write-Host "Repository URL: $repoUrl" -ForegroundColor Yellow
Write-Host ""

# Check if remote exists
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "Remote 'origin' already exists: $remoteExists" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to replace it? (y/n)"
    if ($overwrite -eq "y") {
        git remote remove origin
    } else {
        Write-Host "Keeping existing remote." -ForegroundColor Green
        Write-Host "You can push manually with: git push -u origin master" -ForegroundColor Yellow
        exit
    }
}

# Add remote
Write-Host "Adding remote 'origin'..." -ForegroundColor Yellow
git remote add origin $repoUrl

# Verify
Write-Host "Verifying remote..." -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "=== Ready to Push ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "IMPORTANT: Make sure the repository '$repoName' exists on GitHub!" -ForegroundColor Yellow
Write-Host "If not, create it at: https://github.com/$username?tab=repositories" -ForegroundColor Yellow
Write-Host ""
Write-Host "Choose branch to push:" -ForegroundColor Yellow
Write-Host "1. master (default)" -ForegroundColor White
Write-Host "2. main" -ForegroundColor White
$branchChoice = Read-Host "Enter choice (1 or 2)"

if ($branchChoice -eq "2") {
    Write-Host ""
    Write-Host "Renaming branch to 'main'..." -ForegroundColor Yellow
    git branch -M main
    Write-Host ""
    Write-Host "Run this command to push:" -ForegroundColor Green
    Write-Host "git push -u origin main" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "Run this command to push:" -ForegroundColor Green
    Write-Host "git push -u origin master" -ForegroundColor White
}

Write-Host ""
Write-Host "Note: You'll need a Personal Access Token for authentication." -ForegroundColor Yellow
Write-Host "Get it from: GitHub → Settings → Developer settings → Personal access tokens" -ForegroundColor Gray

