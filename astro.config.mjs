import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://greenlight-it.nl',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
