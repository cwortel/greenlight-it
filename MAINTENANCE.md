# Site Maintenance Guide

Your Greenlight-IT website is hosted on **GitHub Pages** with automatic deployments. This guide covers regular maintenance tasks.

## Quick Start: Making Changes

```bash
# 1. Edit content files (see table below)
# 2. Test locally (optional)
npm run dev

# 3. Commit and push
git add .
git commit -m "Describe your changes"
git push origin main

# 4. Watch it deploy in ~2 minutes
# Go to: https://github.com/cwortel/greenlight-it/actions
```

## Content Files

| What to Change | File | Example Changes |
|---|---|---|
| **Page text, descriptions** | `src/content.ts` | Update about section, experience, page descriptions |
| **Contact info** | `src/content.ts` (company object) | Email, address, LinkedIn |
| **Page titles, meta tags** | `src/layouts/Base.astro` | SEO descriptions, Open Graph tags |
| **Colors, fonts, styling** | `src/styles.css` | Change colors, adjust spacing, update fonts |
| **Images** | `src/assets/` | Add or replace images (portfolio images, portrait, etc.) |
| **Page order/navigation** | `src/content.ts` (slugs array) | Reorder pages in menu |

## Common Tasks

### 1. Update Text on a Page

```bash
# Edit src/content.ts
# Find the section you want to change and update the text

git add src/content.ts
git commit -m "Update about section experience"
git push origin main
```

### 2. Add a New Experience Entry

```bash
# Edit src/content.ts
# Find the experience items array in the about section
# Add a new entry following the format:
# { title: 'Company, Role', desc: 'Year range: description of work' }

git add src/content.ts
git commit -m "Add new experience entry"
git push origin main
```

### 3. Change Colors/Styling

```bash
# Edit src/styles.css
# Update CSS variables, colors, fonts, spacing

git add src/styles.css
git commit -m "Update color scheme"
git push origin main
```

### 4. Update Navigation Order

```bash
# Edit src/content.ts
# Find: export const slugs = ['teamwork', 'feedback', 'design', 'about', 'contact']
# Reorder as needed

git add src/content.ts
git commit -m "Reorder navigation pages"
git push origin main
```

### 5. Add a New Page

```bash
# 1. Add entry to src/content.ts pages object
# 2. Add slug to the slugs array

export const slugs = ['teamwork', 'feedback', 'design', 'newpage', 'about', 'contact'];
export const pages = {
  newpage: {
    title: 'Page Title',
    description: 'Short description',
    sections: [
      { h: 'Section 1', p: ['Paragraph text here'] }
    ]
  },
  // ... rest of pages
};

git add src/content.ts
git commit -m "Add new page: newpage"
git push origin main
```

## Monitoring & Troubleshooting

### Check Deployment Status

1. Go to: https://github.com/cwortel/greenlight-it/actions
2. Look for the latest workflow run
3. **Green checkmark** ✅ = Successfully deployed
4. **Red X** ❌ = Build failed (fix and push again)

### Common Issues

#### "Build Failed" Error

**Cause**: Usually a syntax error in `src/content.ts`

**Fix**:
```bash
# Check for typos or missing commas in TypeScript
# Common issues:
# - Missing comma after object properties
# - Unclosed strings or arrays
# - Wrong quote types

npm run build  # Test locally to see the error
# Fix the error
git add .
git commit -m "Fix syntax error"
git push origin main
```

#### Changes not showing up

**Causes & Fixes**:
1. **DNS caching**: Wait 5-10 minutes
2. **Browser cache**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. **Deployment still running**: Check GitHub Actions tab

#### Site shows old content

**Fix**:
1. Go to GitHub Actions
2. Verify the latest run succeeded (green checkmark)
3. Hard refresh your browser
4. Check in incognito/private mode

## Automatic Updates

### Dependabot (Weekly)

Dependabot automatically checks for package updates every week:

1. **New PR appears** in GitHub with updates
2. **Review the changes** (GitHub shows what changed)
3. **Click "Merge"** if approved
4. **Site auto-deploys** with new versions

**You can safely merge most updates.** GitHub will notify you if there are breaking changes.

## Backups & Recovery

### Git History is Your Backup

Every commit is automatically saved. To rollback to a previous version:

```bash
# View recent commits
git log --oneline -10

# Rollback to a specific commit
git revert COMMIT_HASH
git push origin main

# This creates a new commit that undoes the changes
```

### Emergency: Full Site Restore

If something goes wrong:

```bash
# See all commits
git log --oneline

# Reset to a known good state
git reset --hard COMMIT_HASH
git push -f origin main
```

## Security & Performance

### HTTPS

✅ Automatically enabled by GitHub Pages
- All traffic redirected to HTTPS
- SSL certificate auto-renewed

### Performance

✅ Optimized automatically:
- Images compressed and converted to WebP
- CSS minified
- HTML minified
- Served from GitHub's CDN (fast globally)

### Monitoring

Add Google Analytics (optional):

```html
<!-- In src/layouts/Base.astro, add: -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_ID');
</script>
```

## Email & Domain

### Email Forwarding

✅ Set up at Hostnet (domain registrar), not on hosting
- Configured separately
- Not affected by site changes
- No maintenance needed

### Domain Management

- **Registrar**: Hostnet (manages DNS)
- **Hosting**: GitHub Pages
- **Nameservers**: Hostnet's default
- **DNS Records**: Point to GitHub's IPs

## Need Help?

### Common Questions

**Q: How do I add a new image?**
A: Add the image to `src/assets/`, then reference it in `src/content.ts`

**Q: Can I add a contact form?**
A: Not natively, but you can use Formspree or similar external service

**Q: How do I add a blog?**
A: Consider using GitHub Discussions or an external blog service

**Q: Can I add dynamic features?**
A: GitHub Pages only supports static sites. Use external services (Formspree, Disqus, etc.)

**Q: What if I break something?**
A: Use `git revert` or `git reset` to go back to a previous version

## Checklist: Monthly Maintenance

- [ ] Check GitHub Actions for any failed builds
- [ ] Review Dependabot PRs and merge if safe
- [ ] Test that site loads correctly at greenlight-it.nl
- [ ] Verify email forwarding still works (send test email)
- [ ] Check that all links work correctly

## Deployment Workflow

```
You make changes
         ↓
git commit & push to main
         ↓
GitHub Actions builds site
         ↓
Deploy to GitHub Pages
         ↓
Site live at greenlight-it.nl (within 2 minutes)
```

That's it! No manual uploads, no SFTP, fully automated. ✅
