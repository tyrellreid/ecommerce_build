# Push to GitHub - Instructions

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., "ecommerce-platform")
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

## Step 2: Copy Your Repository URL

After creating the repository, GitHub will show you a URL like:
- `https://github.com/yourusername/ecommerce-platform.git` (HTTPS)
- `git@github.com:yourusername/ecommerce-platform.git` (SSH)

## Step 3: Run These Commands

Replace `YOUR_REPO_URL` with your actual repository URL:

```bash
git remote add origin YOUR_REPO_URL
git branch -M main
git push -u origin main
```

## Alternative: Use the Script Below

If you prefer, you can run the PowerShell script `push-to-github.ps1` after updating it with your repository URL.

