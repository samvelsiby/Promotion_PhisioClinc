# GSC audit (Dec 17 2026): what is done and what is left

Source: the "Full Google Search Console SEO Audit & Fix Plan" (data Sep 16 – Dec 15 2026) and
`promotion-physio-gsc-queries-annotated.csv`. Every item below was checked against the code on
`origin/main` (d418061) and the live Sanity dataset on Dec 17. All copy follows the CPM advertising
rules (`docs/treatment-pages-compliance-2026-11.md`).

## Already fixed before this audit (PR #2, Dec 7)
GSC's window runs to Dec 15, so it still lists these. They clear as Google recrawls.
- Malformed `https:/www…` links: `lib/links.ts` normalises every CMS link. Sanity now has **0** `https:/` hrefs.
- Junk nested URLs (`/blogs/<post>/https:/www…`) answer **410 Gone** (`middleware.ts`).
- Whiplash post: all 20 dead-slug links have been removed from the post (it now has no in-body links).
  Two old slugs 301 to live posts. The other 18 were never real pages, so a 404 is the right answer.
- `/blogs/A`: no link to it exists in Sanity or in the code. Leave it as a 404.
- `/manifest.json` is noindex. `/_next/static` CSS 404s are old build files and harmless.

## Done on branch `seo/gsc-week1-fixes` (not committed yet)
| Change | Files |
|---|---|
| 301 `/what-we-treat/all` → `/what-we-treat` (same full condition grid); removed from sitemap; How-we-treat link updated; old page deleted | `lib/legacyRedirects.json`, `app/sitemap.ts`, `lib/pageDates.json`, `app/how-we-treat/page.tsx` |
| Homepage H1 is now only "Physiotherapy in St. Vital, Winnipeg". The tagline is a `<p>` (looks the same) | `components/Hero/HeroVariantTwo.tsx`, `.module.css` |
| Homepage meta description leads with clinic, location and named direct-billing plans | `app/page.tsx` |
| Search-intent titles for 10 service pages (neck "treatment", MPI, WCB, sports rehab…), all ≤ 60 characters | `lib/serviceSeo.ts`, `app/services/[slug]/page.tsx` |
| New meta descriptions for neck, shoulder, hip/knee, sports, surgery, chronic pain and foot/ankle; MVA one spells out "Manitoba Public Insurance (MPI)" | `lib/serviceSeo.ts` |
| Arthritis page title targets "joint" searches | `lib/serviceGuides.ts` |
| `/insurance` title "Direct Billing Physiotherapy in Winnipeg \| Insurance Plans" | `app/insurance/layout.tsx` |

Type-check passes. A full `next build` and a browser check were **not** run (the disk was full).

## Deliberately not done
- **ACL slug rename (`ret1urn`).** It is the site's strongest page (10k impressions, position 6.7, the only
  blog post with a backlink). A URL move risks a dip for a typo Google ignores. Keep the URL. Retitle and
  add the summary table instead.
- **"Best physiotherapist Winnipeg" page.** Superlatives breach the CPM rules. Answer those searches with
  a factual "How to choose a physiotherapist in Winnipeg" checklist (the existing `choosing-physiotherapy-st-vital`
  post can grow into it). Don't use "best" anywhere.
- **Asking patients for reviews.** The June 2024 CPM direction prohibited soliciting reviews; the June 12, 2025 version no longer mentions it. Get the College's current answer before asking patients. Replying to reviews is fine.
- **Dry needling page.** Only if a physiotherapist at the clinic is on the CPM Dry Needling roster.
- **"Same-week / same-day appointments".** Only if the clinic confirms it. Not written into any copy.
- **"Direct billing to MPI/WCB".** The site doesn't list MPI or WCB as direct-billed, so no meta claims it.

## Needs the Sanity Studio (no write token locally)
1. Article titles (they are the `<title>`): ACL → "ACL Tear Recovery Time: Grade 1, 2 & 3 Timelines";
   hockey → "Hockey Groin Strain: Recovery Time & When You Can Skate"; Manitoba Health → "…(2026 Guide)";
   referral → "Do You Need a Referral for Physio in Winnipeg?" (drop generic "physiotherapy Winnipeg" wording
   from its intro and add a link to the homepage).
2. Merge `1-5-signs-it-s-time-to-see-a-physiotherapist` into `what-is-physiotherapy…`, then unpublish it.
   Tell me and I'll add the 301 plus a sitemap filter.
3. Direct-billing post: either merge into `/insurance` (after that page grows; see below) or refocus it on
   "how direct billing works step by step" with a link to `/insurance`.
4. Rework `neck-pain-desk-work-physiotherapy-winnipeg` toward desk setup and stretches so it stops being a
   duplicate of the neck service page.
5. In-body links from each article to its service page in the first three paragraphs (sports posts →
   `/services/sports-injuries`, jaw post → `/services/tmj-dysfunction`, MPI/whiplash → MVA page, WCB post →
   work injuries, sciatica/snow posts → back pain).

## Needs clinic input, then code (weeks 2–4)
- Rebuild the money pages to 1,000+ words with FAQ and a "Reviewed by" line, in this order: neck, back,
  sports, MVA, work injuries, TMJ, `/insurance`. Needs a physiotherapist to review each page.
- `/physiotherapy-st-vital-winnipeg` location page, then 301 the St. Anne's Road post into it.
- Team bios (Lijo, Ben, Himani) to 300+ words, linked from home, about and article bylines; then
  request indexing for `/team/lijo-paul` and the two not-indexed service pages.
- Split hip/knee into `/services/knee-pain` and `/services/hip-pain`.
- TMJ: make the service page the target and fold the jaw blog post into it.

## Owner tasks (off-site)
- Google Business Profile: categories, services, hours, booking link, weekly posts, reply to every review.
- Fix the Semrush Local listing showing a Vaughan address, then NAP across directories
  (lastminutephysio.com, findphysio.ca and others).
- Local links: Physiotherapy Manitoba directory, Dakota CC and St. Vital clubs, sports clubs, St. Vital BIZ,
  referral partners, The Lance / CBC Manitoba winter-injury tips.

## After deploy
GSC → URL Inspection → Request indexing for `/`, `/what-we-treat`, `/insurance` and each retitled service page.
Track the KPIs in §10 of the audit with the non-brand regex `pro.?\s?motion|promotion|lijo paul`.
