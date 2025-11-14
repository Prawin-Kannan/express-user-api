# Bitbucket Setup Script
Write-Host "=== Bitbucket Repository Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if remote already exists
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "Remote 'origin' already exists: $remoteExists" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to change it? (y/n)"
    if ($overwrite -eq "y") {
        git remote remove origin
    } else {
        Write-Host "Keeping existing remote." -ForegroundColor Green
        exit
    }
}

Write-Host "Please provide your Bitbucket repository URL." -ForegroundColor Yellow
Write-Host "Examples:" -ForegroundColor Gray
Write-Host "  HTTPS: https://bitbucket.org/username/repository-name.git" -ForegroundColor Gray
Write-Host "  SSH:   git@bitbucket.org:username/repository-name.git" -ForegroundColor Gray
Write-Host ""

$repoUrl = Read-Host "Enter your Bitbucket repository URL"

if ($repoUrl) {
    Write-Host ""
    Write-Host "Adding remote 'origin'..." -ForegroundColor Yellow
    git remote add origin $repoUrl
    
    Write-Host "Verifying remote..." -ForegroundColor Yellow
    $verify = git remote -v
    Write-Host $verify -ForegroundColor Green
    
    Write-Host ""
    Write-Host "=== Next Steps ===" -ForegroundColor Cyan
    Write-Host "1. Make sure your Bitbucket repository exists and is empty (or you're okay with force push)" -ForegroundColor Yellow
    Write-Host "2. Run the following command to push your code:" -ForegroundColor Yellow
    Write-Host "   git push -u origin master" -ForegroundColor White
    Write-Host ""
    Write-Host "   Or if your default branch is 'main':" -ForegroundColor Yellow
    Write-Host "   git branch -M main" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "No URL provided. Exiting." -ForegroundColor Red
}

