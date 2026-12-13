# GitHub to Hosting Provider Deployment Guide

## Overview
This setup automatically builds and deploys your Astro site to your hosting provider whenever you push to the `main` branch on GitHub.

## Prerequisites
- Repository on GitHub (private or public)
- Hosting provider with SFTP/SSH access (most providers support this)
- WordPress currently running on your domain (we'll replace it)

## Step 1: Prepare Your Hosting Provider

### 1a. Backup WordPress
Before deploying, backup your WordPress installation:
```bash
# Ask your hosting provider to backup:
# 1. WordPress database (via phpMyAdmin or hosting control panel)
# 2. WordPress files (via file manager or FTP)
```

### 1b. Get Your SFTP Credentials
You need:
- **SFTP Host**: Your domain or IP (e.g., `greenlight-it.nl` or `123.45.67.89`)
- **SFTP Port**: Usually `22` for SFTP, sometimes `2222` or custom
- **Username**: Your hosting account username (or dedicated SFTP user)
- **Password**: Your hosting account password
- **Remote Directory**: Usually `/public_html` or `/www` (ask provider, don't include trailing slash)

> 💡 **Tip**: Check your hosting provider's control panel or contact support for exact paths

### 1c. Clear WordPress (Optional but Recommended)
You have two options:

**Option A: Replace completely** (recommended for clean start)
- Use your hosting provider's file manager to delete the web root contents
- Or connect via FTP and delete `wp-admin`, `wp-content`, `wp-includes`, etc.
- Keep `.htaccess` - our new one will override it

**Option B: Keep WordPress backup**
- Rename WordPress folder to `wordpress_backup`
- Our site deploys to root with its own `.htaccess` redirects

## Step 2: Set GitHub Secrets

GitHub Actions will use encrypted secrets to safely connect to your host.

### Add these secrets to your GitHub repository:

1. Go to: **Settings** → **Secrets and variables** → **Actions**
2. Click **"New repository secret"** and add each:

| Secret Name | Value | Example |
|-------------|-------|---------|
| `SFTP_HOST` | Your domain or IP | `greenlight-it.nl` |
| `SFTP_PORT` | Usually `22` | `22` |
| `SFTP_USERNAME` | Your hosting account username | `greenlight` |
| `SFTP_PASSWORD` | Your hosting password | `your_password` |
| `SFTP_REMOTE_DIR` | Path to public_html | `/public_html` |

**Important**: These secrets are encrypted and never exposed in logs.

### Example setup:
```
SFTP_HOST: greenlight-it.nl
SFTP_PORT: 22
SFTP_USERNAME: greenlight_user
SFTP_PASSWORD: super_secret_password
SFTP_REMOTE_DIR: /public_html
```

## Step 3: First Deployment

### 3a. Push to main branch
```bash
git push origin main
```

### 3b. Monitor deployment
1. Go to GitHub repository
2. Click **Actions** tab
3. Watch the "Build & Deploy" workflow
4. See real-time build and deployment logs

### 3c. Verify on your domain
1. Wait 1-2 minutes for the workflow to complete
2. Open your domain in browser: `https://greenlight-it.nl`
3. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
4. You should see the new Astro site!

## Step 4: Verify Setup

### Check these items:
- [ ] Homepage loads at `https://greenlight-it.nl/`
- [ ] All pages load: `/feedback/`, `/design/`, `/teamwork/`, `/about/`, `/contact/`
- [ ] Images load correctly
- [ ] No 404 errors
- [ ] Old WordPress URLs redirect (e.g., `/home/effective-teams/` → `/teamwork/`)
- [ ] Security headers are in place (check at https://securityheaders.com)

### Troubleshooting:

**"Build & Deploy" action failed?**
- Click on the failed action to see logs
- Common issues:
  - `SFTP_HOST` is incorrect - verify domain/IP
  - `SFTP_USERNAME` or `SFTP_PASSWORD` wrong - test manually with SFTP client
  - `SFTP_REMOTE_DIR` wrong - check with hosting provider's file manager
  - Connection timeout - ask host if they block automated SFTP, may need to use FTP

**Site shows "Index of /" or old WordPress?**
- Our files didn't upload to the right location
- Check `SFTP_REMOTE_DIR` - it should point to web root
- Manually verify files are in correct directory via file manager
- Ensure `.htaccess` was uploaded (hidden file)

**Site shows only 404 pages?**
- `.htaccess` might not be working
- Check if Apache has `mod_rewrite` enabled (ask host)
- May need to contact hosting provider to enable it

**Still seeing WordPress after upload?**
- Browser cache - clear it completely
- DNS cache - wait 5-10 minutes and try again
- Old WordPress files still there - delete them manually

## Step 5: Enable Automatic Updates

Now every time you:
1. Edit content in `src/content.ts`
2. Update styling in `src/styles.css`
3. Add images to `src/assets/`
4. Update layouts in `src/layouts/`

Just commit and push to `main` and **GitHub automatically builds and deploys** your changes!

```bash
# Example: Update content
git add src/content.ts
git commit -m "Update experience section"
git push origin main
# 🚀 Automatically deployed in ~2-3 minutes
```

## Maintenance

### Regular tasks:

**Weekly**: 
- Nothing needed! Dependabot will create update PRs for dependencies

**After content changes**:
- Just push to `main`
- GitHub Actions builds and deploys automatically

**Monitoring**:
- Check **Actions** tab if builds fail
- Logs show exactly what went wrong

### Stopping deployment:
To prevent automatic deployment:
1. Disable the workflow in Actions tab, or
2. Push to a different branch (only `main` triggers deployment), or
3. Delete `.github/workflows/deploy.yml` from repository

## Alternative: Manual SFTP Upload

If GitHub Actions deployment doesn't work, you can still deploy manually:

```bash
# From your computer
npm run build
# Then upload contents of dist/ folder via:
# - Your hosting provider's file manager (easiest)
# - SFTP client like FileZilla
# - Command line: sftp/rsync
```

## Security Notes

✅ **Our setup is secure because:**
- Secrets are encrypted in GitHub (never shown in logs)
- Only the built files in `dist/` are uploaded (source code stays on GitHub)
- `.htaccess` blocks WordPress attack surface
- CSP headers prevent XSS attacks
- No database or sensitive data on the site

⚠️ **Keep these safe:**
- Your SFTP password in GitHub (it's encrypted but still important)
- Don't commit `.env` files with secrets
- Regularly rotate your hosting password

## Hosting Provider Specific Notes

### cPanel/WHM hosts (most common):
- **SFTP_HOST**: Your domain name or IP
- **SFTP_PORT**: Usually `22` (sometimes `2222`)
- **SFTP_REMOTE_DIR**: `/public_html`
- **Connection test**: Use FileZilla to test SFTP connection first

### DirectAdmin:
- **SFTP_HOST**: Your domain or IP
- **SFTP_PORT**: `22`
- **SFTP_REMOTE_DIR**: `/home/username/public_html`

### Cloudflare Pages (alternative, free):
- If your host doesn't support SFTP, consider Cloudflare Pages
- Connect GitHub repo directly
- Automatic deployments
- Free SSL, CDN, and security

### Kinsta, WP Engine (managed WordPress):
- Usually don't support SFTP
- Use their native Git deployment if available
- Or use Cloudflare Pages for the static site

## Support

If you get stuck:
1. Check GitHub Actions logs (Actions tab)
2. Verify SFTP credentials with hosting provider
3. Test SFTP connection manually with FileZilla
4. Check hosting provider's documentation for specific paths

---

**Happy deploying!** Your site will now update automatically on every push to main. 🚀
