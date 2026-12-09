# Sevra website

The public marketing site for Sevra: **Home**, **Product** and **About**, in English and Spanish.

This site is separate from the Sevra app. Changing it can't break the product or any client's workspace. Publishing it changes only the website.

## Where things are

| To change… | Edit |
|---|---|
| Home page text (hero, form, features, stats) | `src/i18n/messages/home.ts` |
| Product and About text, team bios | `src/i18n/messages/product-about.ts` |
| Menu and footer text | `src/i18n/messages/marketing-layout.ts` |
| Page layout and sections | `src/pages/Home.tsx`, `Product.tsx`, `About.tsx` |
| Header and footer | `src/components/marketing/Layout.tsx` |
| Colours and fonts | `src/index.css` (the `.marketing` block), `tailwind.config.ts` |
| Screenshots and logo | `src/assets/` |
| Social share image, favicon | `public/og-share.jpg`, `public/favicon.png` |

## Rules

1. **Never name a client.** No client names, logos, case studies, quotes or screenshots that identify a real customer. Screenshots use the fictional demo company "Aurora Skylines".
2. **Every claim must be true today.** Only describe features the product actually has. Every number must come from measured data. Ask the Sevra engineering team before adding or changing a stat, a badge (e.g. certifications like SOC 2) or a feature claim. The current stats (~9 min, < 1 min) were measured in production in December 2026.
3. **Both languages, always.** Every text has an English (`en`) and a Spanish (`es`) version side by side. Lists such as modules, team members, stats and features are matched **by position**: the 3rd Spanish item translates the 3rd English one. Add, remove or reorder them in both languages at once. The build fails if a Spanish text is missing.
4. **Don't change these:**
   - The demo request form's fields and where it sends them (`src/lib/leads.ts`, the `leads` table in the Sevra app's database). Sales reads these leads in the Sevra app. `.env` and `src/integrations/supabase/` belong to Lovable Cloud and are **not** used by the form.
   - The industry values in `src/lib/industries.ts`. You may change how they *display*, but not the values themselves.
   - The links in `src/lib/site.ts`. "Log in" and the Privacy, Terms and Data deletion pages live in the Sevra app. Meta checks the legal pages, so they must keep working.
5. **No new backend.** This site has no database of its own, no sign-in and no AI features. Don't connect Lovable Cloud, Supabase or any other service to it.

## Working in Lovable

Paste this into the project's **Knowledge** (Project settings → Knowledge), so Lovable's AI follows the same rules:

> This is Sevra's marketing website (Vite + React + Tailwind + shadcn). All text lives in `src/i18n/messages/*.ts` as `{ en, es }` pairs; always edit both languages, and keep list items in the same order in both. Never name a real client or use client screenshots. Never invent features, numbers, certifications or testimonials. Do not change the lead form's fields or its insert into `leads`, the industry values in `src/lib/industries.ts`, or the URLs in `src/lib/site.ts`. Do not add a backend, authentication, Lovable Cloud or new Supabase tables.

## Running it locally

```sh
npm install
npm run dev        # http://localhost:8080
npm run build      # what the host runs; must succeed before publishing
```
