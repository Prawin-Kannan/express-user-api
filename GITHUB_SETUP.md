# GitHub Setup Instructions

## Quick Setup

### Step 1: Create Repository on GitHub

1. Go to https://github.com
2. Click the "+" icon in the top right → "New repository"
3. Repository name: (e.g., "express-user-api")
4. Choose Public or Private
5. **IMPORTANT:** Do NOT initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Add GitHub Remote and Push

**Option A: HTTPS (Recommended for beginners)**

```powershell
# Add remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push code
git push -u origin master
```

**If GitHub uses 'main' branch (newer repos):**
```powershell
git branch -M main
git push -u origin main
```

**Option B: SSH (If you have SSH keys set up)**

```powershell
# Add remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git

# Push code
git branch -M main
git push -u origin main
```

## GitHub URL Format

**HTTPS:**
```
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**SSH:**
```
git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

**Web URL (to view in browser):**
```
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME
```

## Authentication

### For HTTPS:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your account password)
  - Go to: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  - Generate new token with `repo` scope
  - Use this token as your password when pushing

### For SSH:
- Make sure you have SSH keys added to your GitHub account
- Go to: GitHub → Settings → SSH and GPG keys

## Current Repository Status

- ✅ Git repository initialized
- ✅ All files committed
- ✅ Git user: Prawin (prawinkannan99@gmail.com)
- ✅ Ready to push to GitHub

## Verify After Pushing

1. Visit your repository on GitHub
2. Check that all files are visible
3. Verify README.md displays correctly
4. Check that the code structure is intact

## Quick Command Reference

```powershell
# Check current remotes
git remote -v

# Remove existing remote (if needed)
git remote remove origin

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin master
# OR
git branch -M main
git push -u origin main
```

