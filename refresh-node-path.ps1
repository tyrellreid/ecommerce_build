# Refresh PATH to include Node.js
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Verify Node.js installation
Write-Host "Checking Node.js installation..." -ForegroundColor Cyan
node --version
npm --version

Write-Host "`nIf Node.js is still not found, please close and reopen your terminal/IDE." -ForegroundColor Yellow

