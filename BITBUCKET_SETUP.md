# Bitbucket Setup Instructions

## Quick Setup

### Option 1: Using the Setup Script (Recommended)

1. **Create a new repository on Bitbucket:**
   - Go to https://bitbucket.org
   - Click "Create" → "Repository"
   - Name it (e.g., "express-user-api")
   - Choose "Private" or "Public"
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

2. **Run the setup script:**
   ```powershell
   powershell -ExecutionPolicy Bypass -File setup-bitbucket.ps1
   ```

3. **Follow the prompts** to enter your Bitbucket repository URL

4. **Push your code:**
   ```powershell
   git push -u origin master
   ```
   
   Or if Bitbucket uses `main` as default branch:
   ```powershell
   git branch -M main
   git push -u origin main
   ```

### Option 2: Manual Setup

1. **Create a new repository on Bitbucket** (same as above)

2. **Add the remote:**
   ```powershell
   git remote add origin https://bitbucket.org/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```
   
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual values.

3. **Push your code:**
   ```powershell
   git push -u origin master
   ```

### Option 3: Using SSH (If you have SSH keys set up)

1. **Add SSH remote:**
   ```powershell
   git remote add origin git@bitbucket.org:YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

2. **Push your code:**
   ```powershell
   git push -u origin master
   ```

## Authentication

### HTTPS Authentication:
- You'll be prompted for your Bitbucket username and password
- For App Passwords (recommended): Go to Bitbucket → Personal Settings → App Passwords
- Create an app password with repository read/write permissions

### SSH Authentication:
- Make sure you have SSH keys added to your Bitbucket account
- Go to Bitbucket → Personal Settings → SSH Keys

## Verify Your Setup

After pushing, verify your repository:
```powershell
git remote -v
git log --oneline
```

## Current Repository Status

- ✅ Git repository initialized
- ✅ All files committed
- ✅ Git user configured: Prawin (prawinkannan99@gmail.com)
- ⏳ Waiting for Bitbucket remote setup

## Next Steps After Pushing

1. Verify all files are on Bitbucket
2. Check that README.md displays correctly
3. Share the repository URL with your team/instructor

