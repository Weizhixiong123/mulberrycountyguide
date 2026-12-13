# Mulberry County Guide

English unofficial Roblox guide for https://mulberrycountyguide.wiki. Built with Astro using Node 24.

## Local development

Run `npm ci`, then `npm run dev`. Run `npm run build` for static output in `dist/` and `npm run preview` to inspect it.

## Deploy to Cloudflare Workers

Use Node 24.22 or a newer supported Node 24 release. Authenticate with `npx cf auth login` on a local machine, then run `npm run deploy`. The script builds Astro and uploads only `dist/` as Workers Static Assets. To validate the build without publishing, run `npm run build` followed by `npx cf deploy dist --dry-run`.

The Worker is named `mulberrycountyguide`. The custom domain, directory routing and custom 404 handling are set in `cloudflare.config.ts`. The workers.dev route is disabled. For Workers Builds, use `npm run build` and the deploy command `npx cf deploy dist` on main.

## Editing

- Add guides in `src/pages` using the underscored template. Set the updated date for the sitemap and link the guide from existing articles.
- Edit navigation, search terms and next reads in `src/data/nav.ts` and `src/data/related.ts`. Search matches page labels before vocabulary rules.
- Keep official Roblox artwork in `public/`. The game icon, Volume 2 thumbnail and badge images are original PNG files from Jackool Studios via Roblox thumbnails for universe 9297902951. CSS controls framing.
- The source links in `src/components/SourceNote.astro` distinguish community routes from Roblox badge descriptions. The checklist saves all 20 Roblox badges to local storage. Seven hidden badges show only their Roblox description until a method is verified.
- Advertising is enabled in `src/data/ads.ts` with this site's native, 728x90, 320x50, 300x250 and 160x600 zones. The 160x600 side banners load only on screens at least 1640px wide. About, 404 and noindex pages show no ads.

## Verification backlog

Reviewed against Roblox beta 2.1.8 and published guides on 2026-12-13. Test the Session 54 combination, lobby tape availability, current homework and EFI2 wording, and input prompts in the live game after updates. Confirm event badge availability before expanding the checklist. Search demand is inferred from published guides, without measured query volume.
