# PowerShell script to push to GitHub
# Update the $repoUrl variable with your GitHub repository URL

$repoUrl = "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"

Write-Host "Adding remote origin..." -ForegroundColor Green
git remote add origin $repoUrl

Write-Host "Renaming branch to main..." -ForegroundColor Green
git branch -M main

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git push -u origin main

Write-Host "Done! Your code is now on GitHub." -ForegroundColor Green

