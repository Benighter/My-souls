# Firebase Storage CORS Setup Script
# This script helps you configure CORS for Firebase Storage

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Firebase Storage CORS Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if gcloud is installed
Write-Host "Checking for Google Cloud SDK..." -ForegroundColor Yellow
$gcloudInstalled = Get-Command gcloud -ErrorAction SilentlyContinue

if (-not $gcloudInstalled) {
    Write-Host "❌ Google Cloud SDK is not installed." -ForegroundColor Red
    Write-Host ""
    Write-Host "To fix the CORS issue, you need to install Google Cloud SDK:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Download the installer:" -ForegroundColor White
    Write-Host "   https://cloud.google.com/sdk/docs/install" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "2. Run the installer and follow the wizard" -ForegroundColor White
    Write-Host ""
    Write-Host "3. Restart PowerShell/Terminal" -ForegroundColor White
    Write-Host ""
    Write-Host "4. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "Press any key to open the download page..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    Start-Process "https://cloud.google.com/sdk/docs/install"
    exit
}

Write-Host "✅ Google Cloud SDK is installed" -ForegroundColor Green
Write-Host ""

# Check if authenticated
Write-Host "Checking authentication..." -ForegroundColor Yellow
$authCheck = gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>&1

if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($authCheck)) {
    Write-Host "❌ Not authenticated with Google Cloud" -ForegroundColor Red
    Write-Host ""
    Write-Host "Authenticating..." -ForegroundColor Yellow
    gcloud auth login
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Authentication failed" -ForegroundColor Red
        exit 1
    }
}

Write-Host "✅ Authenticated as: $authCheck" -ForegroundColor Green
Write-Host ""

# Set project
Write-Host "Setting Firebase project..." -ForegroundColor Yellow
$projectId = "soul-tracker-efa01"
gcloud config set project $projectId

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to set project" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Project set to: $projectId" -ForegroundColor Green
Write-Host ""

# Check if cors.json exists
if (-not (Test-Path "cors.json")) {
    Write-Host "❌ cors.json file not found" -ForegroundColor Red
    Write-Host "Creating cors.json..." -ForegroundColor Yellow
    
    $corsConfig = @"
[
  {
    "origin": ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization", "Content-Length", "User-Agent", "X-Requested-With"]
  }
]
"@
    
    $corsConfig | Out-File -FilePath "cors.json" -Encoding UTF8
    Write-Host "✅ cors.json created" -ForegroundColor Green
    Write-Host ""
}

# Apply CORS configuration
Write-Host "Applying CORS configuration to Firebase Storage..." -ForegroundColor Yellow
$bucketName = "gs://soul-tracker-efa01.firebasestorage.app"

gsutil cors set cors.json $bucketName

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to apply CORS configuration" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "1. Make sure you have permission to access the Firebase project" -ForegroundColor White
    Write-Host "2. Verify the bucket name is correct" -ForegroundColor White
    Write-Host "3. Check that you're authenticated with the correct Google account" -ForegroundColor White
    exit 1
}

Write-Host "✅ CORS configuration applied successfully!" -ForegroundColor Green
Write-Host ""

# Verify CORS configuration
Write-Host "Verifying CORS configuration..." -ForegroundColor Yellow
gsutil cors get $bucketName

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ CORS Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Refresh your app at http://localhost:5173" -ForegroundColor White
Write-Host "2. Go to Settings page" -ForegroundColor White
Write-Host "3. Try uploading a profile picture" -ForegroundColor White
Write-Host "4. It should work without CORS errors!" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

