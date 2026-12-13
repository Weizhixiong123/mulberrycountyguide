// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// The real domain. Drives canonical URLs, sitemap.xml and robots.txt.
export const SITE_URL = 'https://mulberrycountyguide.wiki';

// Sitemap <lastmod> comes from each page's `updated="YYYY-MM-DD"` prop, so it always matches the
// "Updated" date shown on the page. Bump `updated` when you change a page's content.
const lastmod = new Map();
for (const file of readdirSync('src/pages')) {
  if (!file.endsWith('.astro') || file.startsWith('_')) continue;
  const m = readFileSync(`src/pages/${file}`, 'utf8').match(/updated="(\d{4}-\d{2}-\d{2})"/);
  if (!m) continue;
  const slug = file.replace(/\.astro$/, '');
  lastmod.set(slug === 'index' ? '/' : `/${slug}/`, m[1]);
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const date = lastmod.get(new URL(item.url).pathname);
        if (date) item.lastmod = date;
        return item;
      },
    }),
  ],
});
