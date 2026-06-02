# AGENTS.md

This repository is a Next.js 14+ starter kit for indie hackers who want to vibe code fast
without losing technical SEO quality.

## Primary goal

- Ship pages quickly.
- Keep SEO defaults strict.
- Avoid duplicate brand titles.
- Make new public pages crawlable by default.

## Before editing

- Read `lib/site.js`, `lib/seo.js`, and `app/layout.js`.
- Check whether the requested page should be indexable, canonical, and linked from the homepage.
- Prefer small, focused edits over broad refactors.

## SEO rules

- Use `buildMetadata()` from `lib/seo.js` for every public page.
- Keep page-level titles short so `title.template` can append the brand.
- Add new indexable routes as `app/**/page.js` files.
- Update or add internal links to important pages so crawl paths stay strong.
- Keep one clear search intent per page.
- Use `noindex: true` for utility pages, private pages, or duplicate content.

## Content rules

- Write clear headings and practical copy.
- Favor specific product language over generic marketing fluff.
- Keep pages self-contained and easy to scan.
- Add JSON-LD only when it matches visible page content.

## File ownership

- `lib/site.js` is the single source of truth for brand defaults.
- `lib/env.js` should own environment parsing and URL normalization.
- `lib/auth.js`, `lib/billing.js`, `lib/email.js`, and `lib/db.js` are the backend primitives; keep route handlers thin and delegate to them.
- `lib/tools.js` should describe tools shown in the UI and drive each tool page's title, description, sections, FAQ, and CTA.
- `lib/blog.js` and `lib/docs.js` should be the source of truth for blog and docs templates.
- `prisma/schema.prisma` defines the contract for auth, billing, waitlist, and content persistence.
- `components/` contains reusable UI primitives; prefer reusing them over creating one-off page markup.
- `app/api/` routes should validate input, call the backend primitives, and return minimal JSON or redirects.
- `app/sitemap.js` must stay in sync with the `app/` tree.
- `app/robots.js` should always point at the active sitemap host.

## Change workflow

- If you add a public page, also make sure it has metadata and internal links.
- If you change the brand or URL, update `.env.example`, `README.md`, and any social metadata if needed.
- Keep the homepage as the main entry point for discovery.
