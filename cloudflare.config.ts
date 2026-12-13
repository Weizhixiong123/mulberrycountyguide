import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'mulberrycountyguide',
    compatibilityDate: '2026-12-13',
    domains: ['mulberrycountyguide.wiki'],
    workersDev: false,
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
