# Mulberry County Guide

English unofficial Roblox guide for https://mulberrycountyguide.wiki. Built with Astro using Node 24.

## Local development

Run `npm ci`, then `npm run dev`. Run `npm run build` for static output in `dist/` and `npm run preview` to inspect it. Cloudflare Pages can use that build command and output directory.

## Editing

- Add guides in `src/pages` using the underscored template. Set the updated date for the sitemap and link the guide from existing articles.
- Edit navigation, search terms and next reads in `src/data/nav.ts` and `src/data/related.ts`. Search matches page labels before vocabulary rules.
- Keep official Roblox artwork in `public/`. The game icon, Volume 2 thumbnail and badge images are original PNG files from Jackool Studios via Roblox thumbnails for universe 9297902951. CSS controls framing.
- The source links in `src/components/SourceNote.astro` distinguish community routes from Roblox badge descriptions. The checklist saves nine goals to local storage.
- Advertising is disabled. Supply site-specific native, 728x90, 320x50, 300x250 and 160x600 zones in `src/data/ads.ts` before enabling it.

## Verification backlog

Reviewed against Roblox beta 2.1.8 and published guides on 2026-12-13. Test the Session 54 combination, lobby tape availability, current homework and EFI2 wording, and input prompts in the live game after updates. Confirm event badge availability before expanding the checklist. Search demand is inferred from published guides, without measured query volume.
