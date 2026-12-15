# greenlight-it.nl

Static website for Greenlight-IT, built with [Astro](https://astro.build). English only. No CMS, no database, no server-side code.

## Requirements

- Node.js 22 (see `.nvmrc`)
- GitHub account with repository access

## Develop

```sh
npm install
npm run dev        # http://localhost:4321, live reload
```

## Build & Deploy

### Automatic Deployment (GitHub Pages) ✅
Every push to `main` branch automatically:
1. Builds your site
2. Deploys to GitHub Pages
3. Updates your domain (greenlight-it.nl)

**No manual steps needed!** Just edit, commit, and push.

### Local Build

```sh
npm run build      # outputs the finished site to dist/
npm run preview    # serve dist/ locally to check it
```

## Editing Content

| What | Where |
| --- | --- |
| All page text | `src/content.ts` |
| Contact details | `company` in `src/content.ts` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Colours and layout | `src/styles.css` |
| Images | `src/assets/` |
| Sitemap | `public/sitemap.xml` (update if you add pages) |

### Making Changes

```bash
# 1. Edit the files you want to change
# 2. Test locally (optional)
npm run dev

# 3. Commit and push
git add .
git commit -m "Update content description"
git push origin main

# 4. Watch it deploy automatically!
# Go to GitHub Actions tab to monitor
```

Changes live in ~2 minutes! ✅

## Maintenance

See [MAINTENANCE.md](MAINTENANCE.md) for regular maintenance tasks and troubleshooting.

## Notes

- Dependabot checks for dependency updates weekly
- All changes are tracked in Git (built-in backup system)
- HTTPS automatically enabled
- Email forwarding configured separately at domain registrar
- No WordPress or database to maintain

