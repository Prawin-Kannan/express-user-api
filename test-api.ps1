# API Testing Script
Write-Host "=== Testing Express User API ===" -ForegroundColor Cyan
Write-Host ""

# Test 1: Health Check
Write-Host "1. Testing Health Check..." -ForegroundColor Yellow
$health = Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing
Write-Host "   Status: $($health.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($health.Content)" -ForegroundColor Gray
Write-Host ""

# Test 2: Get User (First Request - Cache Miss)
Write-Host "2. Testing GET /users/1 (First Request - Cache Miss)..." -ForegroundColor Yellow
$startTime = Get-Date
$user1 = Invoke-WebRequest -Uri "http://localhost:3000/users/1" -UseBasicParsing
$endTime = Get-Date
$duration = ($endTime - $startTime).TotalMilliseconds
Write-Host "   Status: $($user1.StatusCode)" -ForegroundColor Green
Write-Host "   Response Time: $([math]::Round($duration, 2))ms" -ForegroundColor Gray
Write-Host "   Response: $($user1.Content)" -ForegroundColor Gray
Write-Host ""

# Test 3: Get User (Second Request - Cache Hit)
Write-Host "3. Testing GET /users/1 (Second Request - Cache Hit)..." -ForegroundColor Yellow
$startTime = Get-Date
$user2 = Invoke-WebRequest -Uri "http://localhost:3000/users/1" -UseBasicParsing
$endTime = Get-Date
$duration = ($endTime - $startTime).TotalMilliseconds
Write-Host "   Status: $($user2.StatusCode)" -ForegroundColor Green
Write-Host "   Response Time: $([math]::Round($duration, 2))ms (should be < 10ms)" -ForegroundColor Gray
Write-Host "   Response: $($user2.Content)" -ForegroundColor Gray
Write-Host ""

# Test 4: Get Non-Existent User (404)
Write-Host "4. Testing GET /users/999 (Non-Existent User)..." -ForegroundColor Yellow
try {
    $user404 = Invoke-WebRequest -Uri "http://localhost:3000/users/999" -UseBasicParsing
} catch {
    $user404 = $_.Exception.Response
    $statusCode = [int]$user404.StatusCode
    Write-Host "   Status: $statusCode (Expected 404)" -ForegroundColor Green
    $reader = New-Object System.IO.StreamReader($user404.GetResponseStream())
    $responseBody = $reader.ReadToEnd()
    Write-Host "   Response: $responseBody" -ForegroundColor Gray
}
Write-Host ""

# Test 5: Get Cache Status
Write-Host "5. Testing GET /cache/status..." -ForegroundColor Yellow
$cacheStatus = Invoke-WebRequest -Uri "http://localhost:3000/cache/status" -UseBasicParsing
Write-Host "   Status: $($cacheStatus.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($cacheStatus.Content)" -ForegroundColor Gray
Write-Host ""

# Test 6: Create New User
Write-Host "6. Testing POST /users (Create New User)..." -ForegroundColor Yellow
$body = @{
    name = "Test User"
    email = "test@example.com"
} | ConvertTo-Json
$newUser = Invoke-WebRequest -Uri "http://localhost:3000/users" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
Write-Host "   Status: $($newUser.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($newUser.Content)" -ForegroundColor Gray
Write-Host ""

# Test 7: Test Rate Limiting (Send 6 rapid requests)
Write-Host "7. Testing Rate Limiting (Sending 6 rapid requests)..." -ForegroundColor Yellow
$rateLimitResults = @()
for ($i = 1; $i -le 6; $i++) {
    try {
        $result = Invoke-WebRequest -Uri "http://localhost:3000/users/2" -UseBasicParsing
        $rateLimitResults += "Request $i : Status $($result.StatusCode)"
    } catch {
        $statusCode = [int]$_.Exception.Response.StatusCode
        $rateLimitResults += "Request $i : Status $statusCode (Rate Limited)"
    }
    Start-Sleep -Milliseconds 100
}
$rateLimitResults | ForEach-Object { Write-Host "   $_" -ForegroundColor Gray }
Write-Host ""

# Test 8: Get Cache Status Again
Write-Host "8. Testing GET /cache/status (After Operations)..." -ForegroundColor Yellow
$cacheStatus2 = Invoke-WebRequest -Uri "http://localhost:3000/cache/status" -UseBasicParsing
Write-Host "   Status: $($cacheStatus2.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($cacheStatus2.Content)" -ForegroundColor Gray
Write-Host ""

# Test 9: Clear Cache
Write-Host "9. Testing DELETE /cache..." -ForegroundColor Yellow
$clearCache = Invoke-WebRequest -Uri "http://localhost:3000/cache" -Method DELETE -UseBasicParsing
Write-Host "   Status: $($clearCache.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($clearCache.Content)" -ForegroundColor Gray
Write-Host ""

# Test 10: Verify Cache is Cleared
Write-Host "10. Testing GET /cache/status (After Clear)..." -ForegroundColor Yellow
$cacheStatus3 = Invoke-WebRequest -Uri "http://localhost:3000/cache/status" -UseBasicParsing
Write-Host "   Status: $($cacheStatus3.StatusCode)" -ForegroundColor Green
Write-Host "   Response: $($cacheStatus3.Content)" -ForegroundColor Gray
Write-Host ""

Write-Host "=== All Tests Completed ===" -ForegroundColor Cyan

