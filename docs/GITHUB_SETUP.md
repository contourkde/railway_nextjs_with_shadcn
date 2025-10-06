# GitHub Repository Setup Guide

This guide will help you create a GitHub repository for this Next.js Railway Template and connect it to Railway for automatic deployments.

## Step 1: Create GitHub Repository

### Option A: Via GitHub Web Interface (Recommended)

1. **Go to GitHub** and sign in to your account

2. **Create a new repository**:
   - Click the "+" icon in the top right corner
   - Select "New repository"

3. **Configure the repository**:
   - **Repository name**: `nextjs-railway-template` (or your preferred name)
   - **Description**: `Production-ready Next.js template optimized for Railway deployment with Screaming Architecture, TypeScript, and comprehensive documentation`
   - **Visibility**: Choose **Public** or **Private** based on your needs
   - **Initialize repository**: **Do NOT** check any boxes (no README, .gitignore, or license)
   - Click "Create repository"

4. **Copy the repository URL** (you'll need this in Step 2)
   - Example: `https://github.com/your-username/nextjs-railway-template.git`

### Option B: Via GitHub CLI

If you have GitHub CLI installed:

```bash
gh repo create nextjs-railway-template \
  --private \
  --description "Production-ready Next.js template optimized for Railway deployment" \
  --source=. \
  --remote=origin \
  --push
```

## Step 2: Push Code to GitHub

### If you used Option A (Web Interface):

```bash
# Navigate to the project directory
cd /home/your-username/Documents/augment-projects/railway/nextjs_template

# Add the remote repository
git remote add origin https://github.com/your-username/nextjs-railway-template.git

# Verify the remote was added
git remote -v

# Push the code to GitHub
git push -u origin master
```

### If you used Option B (GitHub CLI):

The code is already pushed! Skip to Step 3.

## Step 3: Connect Railway to GitHub Repository

### Via Railway Dashboard

1. **Open Railway Dashboard**:
   - Go to https://railway.app
   - Navigate to your project

2. **Click on your service** (the one you want to deploy)

3. **Go to Settings tab**

4. **Under "Source"**, click "Connect Repo"

5. **Authorize Railway** to access your GitHub account (if not already done)

6. **Select the repository**:
   - Choose `your-username/nextjs-railway-template`

7. **Configure deployment settings**:
   - **Branch**: `main` or `master` (whichever you're using)
   - **Root Directory**: Leave empty (deploy from root)
   - **Build Command**: Will use `railway.json` configuration
   - **Start Command**: Will use `railway.json` configuration

8. **Save changes**

### Via Railway CLI

```bash
# Navigate to the project directory
cd /home/your-username/Documents/augment-projects/railway/nextjs_template

# Link to the Railway service
railway link

# The CLI will prompt you to select:
# 1. Project: your-project-name
# 2. Environment: production
# 3. Service: your-project-name

# Deploy from GitHub
railway up --detach
```

## Step 4: Configure Automatic Deployments

### Enable Auto-Deploy on Push

1. **In Railway Dashboard**, go to your service settings

2. **Under "Deployments"**, ensure these are enabled:
   - **Auto-deploy on push** to the selected branch
   - **Auto-deploy on PR** (optional, for preview deployments)

3. **Configure branch**:
   - Production branch: `master` (or `main`)

### Test Automatic Deployment

1. **Make a small change** to test auto-deployment:

   ```bash
   # Edit README.md or any file
   echo "\n## Test Auto-Deploy" >> README.md

   # Commit and push
   git add README.md
   git commit -m "test: verify auto-deployment"
   git push origin master
   ```

2. **Check Railway Dashboard**:
   - You should see a new deployment triggered automatically
   - Monitor the build logs
   - Verify the deployment succeeds

## Step 5: Set Environment Variables in Railway

1. **Go to Railway Dashboard** → Your Service → **Variables** tab

2. **Add the following variables**:

   ```bash
   # Required
   NODE_ENV=production

   # Recommended (customize these)
   NEXT_PUBLIC_APP_NAME=Next.js Railway Template
   NEXT_PUBLIC_APP_VERSION=1.0.0
   ```

3. **Railway automatically provides** these variables (don't set them):
   - `PORT`
   - `RAILWAY_ENVIRONMENT`
   - `RAILWAY_PROJECT_ID`
   - `RAILWAY_SERVICE_ID`
   - `RAILWAY_DEPLOYMENT_ID`
   - `RAILWAY_GIT_COMMIT_SHA`
   - `RAILWAY_GIT_BRANCH`

4. **Click "Deploy"** to apply the new variables

## Step 6: Update Documentation with Repository URL

Now that you have a GitHub repository, update the documentation files with the correct URL:

```bash
# Run this command to update all documentation files
find . -type f \( -name "*.md" -o -name "*.json" \) \
  -exec sed -i 's|https://github.com/your-username/nextjs-railway-template|https://github.com/your-username/nextjs-railway-template|g' {} +

# Commit the changes
git add .
git commit -m "docs: update repository URLs"
git push origin master
```

## Step 7: Configure Branch Protection (Optional but Recommended)

1. **Go to GitHub Repository** → Settings → Branches

2. **Add branch protection rule**:
   - **Branch name pattern**: `master` (or `main`)
   - **Require pull request reviews before merging**
   - **Require status checks to pass before merging**
   - **Require branches to be up to date before merging**
   - **Include administrators**

3. **Save changes**

## Step 8: Set Up GitHub Actions (Already Configured)

The template includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that will:

- Run on every push and pull request
- Check code formatting (Prettier)
- Run linting (ESLint)
- Type-check TypeScript
- Run tests (Jest)
- Build the application

**Verify it's working**:

1. Go to your GitHub repository
2. Click on the "Actions" tab
3. You should see workflow runs for your commits

## Step 9: Create Railway Template (Optional)

Once everything is working, you can publish this as a Railway template:

1. **Go to Railway Dashboard** → Your Project

2. **Click "Create Template"** (in project settings)

3. **Fill in template details**:
   - **Name**: Next.js Railway Template
   - **Description**: Production-ready Next.js template with TypeScript, Screaming Architecture, and comprehensive documentation
   - **Icon**: Upload a logo (optional)
   - **README**: Use the project README.md
   - **Demo URL**: Your deployed app URL

4. **Configure template variables**:
   - Add `NEXT_PUBLIC_APP_NAME` as a configurable variable
   - Add `NEXT_PUBLIC_APP_VERSION` as a configurable variable

5. **Submit for review**

6. **Once approved**, you'll get a template ID

7. **Update README.md** with the deploy button:

   ```markdown
   [![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/YOUR_TEMPLATE_ID)
   ```

## Troubleshooting

### Issue: "Permission denied" when pushing to GitHub

**Solution**:

```bash
# Check your Git credentials
git config --global user.name
git config --global user.email

# If using HTTPS, you may need a personal access token
# Go to GitHub → Settings → Developer settings → Personal access tokens
# Create a token with 'repo' scope
# Use the token as your password when pushing
```

### Issue: Railway not detecting the repository

**Solution**:

1. Disconnect and reconnect the repository in Railway settings
2. Ensure Railway has access to your GitHub account
3. Check that the repository is not empty (has at least one commit)

### Issue: Build fails after connecting to GitHub

**Solution**:

1. Check the build logs in Railway dashboard
2. Verify `railway.json` is in the repository root
3. Ensure `package-lock.json` is committed
4. Check that all environment variables are set

### Issue: Auto-deploy not working

**Solution**:

1. Check Railway service settings → Deployments
2. Ensure "Auto-deploy" is enabled
3. Verify the correct branch is selected
4. Check GitHub webhook settings (Railway → Settings → Webhooks)

## Verification Checklist

After completing all steps, verify:

- [ ] GitHub repository created and code pushed
- [ ] Railway connected to GitHub repository
- [ ] Auto-deploy enabled and working
- [ ] Environment variables set in Railway
- [ ] Health check endpoint working: `/api/health`
- [ ] Application accessible at Railway URL
- [ ] GitHub Actions workflow passing
- [ ] Documentation updated with correct repository URL

## Next Steps

1. **Customize the template** for your specific needs
2. **Add features** in `src/features/`
3. **Write tests** for your code
4. **Update documentation** as you make changes
5. **Create pull requests** for new features
6. **Monitor deployments** in Railway dashboard

## Useful Commands

```bash
# Check git status
git status

# View commit history
git log --oneline

# Check remote repositories
git remote -v

# Pull latest changes
git pull origin master

# Push changes
git push origin master

# View Railway logs
railway logs

# Check Railway status
railway status

# Open Railway dashboard
railway open
```

## Resources

- [GitHub Documentation](https://docs.github.com)
- [Railway Documentation](https://docs.railway.app)
- [Railway GitHub Integration](https://docs.railway.app/develop/integrations/github)
- [Git Documentation](https://git-scm.com/doc)

---

**Need help?** Open an issue on GitHub or ask in the [Railway Discord](https://discord.gg/railway).
