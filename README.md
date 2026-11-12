# greenlight-it.nl

Static website for Greenlight-IT, built with [Astro](https://astro.build). English only. No CMS, no database. The only server-side code is `public/contact.php`.

## Requirements

- Node.js 20 or newer (22 recommended)
- Hosting with Apache and PHP (for the contact form)

## Develop

```sh
npm install
npm run dev        # http://localhost:4321, live reload
```

## Build

```sh
npm run build      # outputs the finished site to dist/
npm run preview    # serve dist/ locally to check it
```

`contact.php` does not run in `npm run dev` or `preview`; the form only works once uploaded to PHP hosting.

## Upload

Upload the **contents** of `dist/` (not the folder itself) to the web root of the host, including the hidden `.htaccess`.

With rsync (recommended, removes files that no longer exist):

```sh
rsync -avz --delete dist/ USER@HOST:/path/to/webroot/
```

With SFTP: connect, make sure hidden files are shown, and copy everything in `dist/` over the existing files.

## Before the first launch

1. Back up the old WordPress files and database, then clear the web root (or upload into a fresh one).
2. In `public/contact.php`, check `TO`, `CC` and `FROM`. `FROM` must be an address on greenlight-it.nl so mail is not flagged as spam (set up SPF/DKIM at your host).
3. Upload, then verify:
   - `/` and the other pages load
   - the contact form sends mail
   - old URLs redirect, e.g. `/home/effective-teams`
   - `/wp-login.php` returns 410
4. Check the headers at <https://securityheaders.com>.
5. After a few weeks, remove the WordPress backup from the server and rotate old passwords.

## Editing content

| What | Where |
| --- | --- |
| All page text | `src/content.ts` |
| Contact details | `company` in `src/content.ts` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Colours and layout | `src/styles.css` |
| Images | `src/assets/` |
| Contact form handler | `public/contact.php` |
| Security headers, redirects | `public/.htaccess` |
| Sitemap | `public/sitemap.xml` (update if you add pages) |

After any change: `npm run build` and upload `dist/` again.

## Notes

- `.htaccess` assumes Apache. On nginx, translate the redirects and headers into the server config.
- The Content-Security-Policy in `.htaccess` allows only same-origin resources plus inline scripts and styles. Loosen it if you add external services such as analytics.
- `_import/wp.xml` is the original WordPress export and is git-ignored.
