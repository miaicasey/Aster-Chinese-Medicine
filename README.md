# Aster Chinese Medicine — website

A redesigned rebuild of asterchinesemedicine.com.au as a static [Astro](https://astro.build) site.
All original page content and URLs are kept; the design is new (calm sage / cream / clay palette,
Fraunces + Nunito Sans type, soft rounded cards).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build |

## Where things live

- `src/content/pages/*.md` — every content page (therapies, treatments, suburb pages, blog posts, About, 中文).
  Front-matter controls the SEO title/description, the H1 (`heading`), page `kind`, FAQs, and whether the
  pricing table / herbal-medicine banner appear underneath.
- `src/pages/` — hand-built pages: home (`index.astro`), contact, fees, treatment, blog index, sitemap,
  plus `[...slug].astro` which renders everything in `src/content/pages`.
- `src/data/site.ts` — clinic addresses & hours, phone/email, booking link, nav menu, prices, conditions lists,
  home-page FAQs and which photo each page uses. **Update prices and hours here** (they appear site-wide).
- `src/components/` — header, footer, pricing table, FAQ accordion, CTA banner, etc.
- `src/styles/global.css` — colours, fonts and shared styles (CSS variables at the top).
- `src/assets/photos/` — stock photos from Unsplash (see `CREDITS.md`); swap in the clinic's own photos with the same filenames.
- `public/images/logo.png` — the clinic logo.

## Deploying

The build output in `dist/` is plain static HTML and works on any host (Netlify, Vercel, Cloudflare Pages…).

- **Contact form:** the markup is Netlify Forms-ready. On another host, set the form `action` in
  `src/components/ContactForm.astro` to a form service such as Formspree.
- **Redirects:** `public/_redirects` maps a few legacy WordPress URLs (Netlify format).
- **Booking:** all "Book" buttons link to the existing Fogo booking page.
