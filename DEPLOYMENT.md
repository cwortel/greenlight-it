# GitHub Pages Deployment Guide

Your Greenlight-IT website is deployed on **GitHub Pages** with automatic deployments on every push to `main`.

## ✅ What's Already Set Up

- ✅ GitHub Actions workflow configured (`.github/workflows/deploy.yml`)
- ✅ Automatic builds on every push
- ✅ Automatic deployment to GitHub Pages
- ✅ HTTPS enabled with free SSL certificate
- ✅ Custom domain `greenlight-it.nl` configured
- ✅ DNS records pointing to GitHub Pages
- ✅ Email forwarding handled by domain registrar

## Automatic Deployment Process

```
You push to main branch
         ↓
GitHub Actions triggers build
         ↓
Astro builds site (outputs dist/)
         ↓
Deploy to GitHub Pages
         ↓
Site live at greenlight-it.nl
         ↓
(Usually takes 1-3 minutes)
```

## Making Changes

### Edit & Deploy

```bash
# 1. Make your changes
# Edit any files in src/

# 2. Test locally (optional)
npm run dev

# 3. Commit and push
git add .
git commit -m "Describe your changes"
git push origin main

# 4. Watch it deploy
# Go to: https://github.com/cwortel/greenlight-it/actions
```

### Monitor Deployment

1. Go to: https://github.com/cwortel/greenlight-it/actions
2. Click the latest workflow run
3. **Green checkmark** ✅ = Successfully deployed to greenlight-it.nl
4. **Red X** ❌ = Build failed (fix errors and push again)

## Troubleshooting

### Build Failed

**Check the error:**
1. Go to Actions tab
2. Click the failed run
3. Click "Build & Deploy to GitHub Pages"
4. Scroll to see the error message

**Common causes:**
- Syntax error in `src/content.ts` (missing comma, unclosed string)
- Missing import or file
- TypeScript type error

**Fix:**
```bash
# Test locally
npm run build

# Fix the error shown
# Then push again
git add .
git commit -m "Fix build error"
git push origin main
```

### Changes not appearing on site

**Checklist:**
1. ✅ Check Actions tab - is build successful (green)?
2. ✅ Wait 2-3 minutes for GitHub Pages to update
3. ✅ Hard refresh browser: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
4. ✅ Try incognito/private mode
5. ✅ Check that you pushed to `main` branch (not a different branch)

### DNS Issues

Your DNS is managed at **Hostnet** (domain registrar):

**Current setup:**
- Nameservers: Hostnet defaults
- A records: Point to GitHub Pages IPs
- CNAME (www): Points to `cwortel.github.io`

**Verify DNS:**
```bash
nslookup greenlight-it.nl
```

Should show GitHub IPs:
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

If wrong IPs show, DNS hasn't propagated yet. Wait 1-24 hours.

## GitHub Pages Settings

### View Current Configuration

1. Go to: https://github.com/cwortel/greenlight-it/settings/pages
2. **Build and deployment:**
   - Source: GitHub Actions ✅
   - Branch: main ✅
3. **Custom domain:** greenlight-it.nl ✅
4. **Enforce HTTPS:** Checked ✅

### HTTPS & SSL Certificate

✅ Automatically managed by GitHub Pages:
- Free SSL certificate (Let's Encrypt)
- Auto-renewed every 90 days
- All HTTP traffic redirected to HTTPS
- No action needed

## Dependabot (Automated Updates)

Every week, Dependabot creates PRs for dependency updates:

1. **PR appears** in GitHub
2. **Review changes** (GitHub shows diff)
3. **Click "Merge"** when ready
4. **Site auto-deploys** with updates

You can safely merge most updates. GitHub will warn if breaking changes detected.

## Maintenance & Backups

### Git History is Your Backup

Every commit is saved:

```bash
# View recent commits
git log --oneline -10

# Rollback to previous version if needed
git revert COMMIT_HASH
git push origin main
```

### Monthly Checklist

- [ ] Check Actions for failed builds
- [ ] Review and merge Dependabot PRs
- [ ] Test site at greenlight-it.nl
- [ ] Verify email forwarding works

## For More Details

See [MAINTENANCE.md](MAINTENANCE.md) for:
- Common editing tasks
- Troubleshooting guide
- Performance monitoring
- Adding analytics
