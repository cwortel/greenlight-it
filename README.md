# greenlight-it.nl

Static website for Greenlight-IT, built with [Astro](https://astro.build). English only. No CMS, no database, no server-side code.

## Requirements

- Node.js 20 or newer (22 recommended)
- Hosting with Apache (or nginx with equivalent configuration)
- SFTP/SSH access for deployment

## Develop

```sh
npm install
npm run dev        # http://localhost:4321, live reload
```

## Build & Deploy

### Quick Deploy (Recommended)
Push to `main` branch on GitHub → Automatically builds and deploys!

**First time setup:**
1. See [`DEPLOYMENT.md`](DEPLOYMENT.md) for complete step-by-step guide
2. Add GitHub Secrets: `SFTP_HOST`, `SFTP_PORT`, `SFTP_USERNAME`, `SFTP_PASSWORD`, `SFTP_REMOTE_DIR`
3. Push to `main` and watch it deploy automatically

### Local Build

```sh
npm run build      # outputs the finished site to dist/
npm run preview    # serve dist/ locally to check it
```

### Manual Upload
Upload the **contents** of `dist/` (not the folder itself) to web root with `.htaccess`.

**Via rsync** (if SSH access):
```sh
rsync -avz --delete dist/ USER@HOST:/path/to/webroot/
```

**Via SFTP**: Use FileZilla or similar to upload files

## Editing content

| What | Where |
| --- | --- |
| All page text | `src/content.ts` |
| Contact details | `company` in `src/content.ts` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Colours and layout | `src/styles.css` |
| Images | `src/assets/` |
| Security headers, redirects | `public/.htaccess` |
| Sitemap | `public/sitemap.xml` (update if you add pages) |

After any change: `npm run build` and upload `dist/` again.

## Notes

- `.htaccess` assumes Apache. On nginx, translate the redirects and headers into the server config.
- The Content-Security-Policy in `.htaccess` allows only same-origin resources plus inline scripts and styles. Loosen it if you add external services such as analytics.
- Migrating from WordPress? See `DEPLOYMENT.md` for full migration guide with backup steps
- GitHub Actions runs CI/CD checks on all PRs and auto-deploys on `main` branch
- Dependabot checks for dependency updates weekly
- Use `./deploy-check.sh` to validate your setup before first deployment

