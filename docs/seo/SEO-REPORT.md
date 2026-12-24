# Perfect CCM website: SEO audit and implementation report

Date: 24 December 2026. Scope: `perfectccmwebsite` (Next.js, live at https://www.perfectccm.com on Vercel), plus one indexing fix in `PerfectCCMFrontend` (the app at app.perfectccm.com). Nothing has been committed, pushed or deployed.

## 1. Discovery

| Item | Finding |
| --- | --- |
| Product | Perfect CCM: chronic care management (CCM) software for US medical practices billing Medicare (enrollment, consent, care plans, time tracking, billing review for CCM, APCM and TCM, CMS-1500 and 837P claims, reports, team calls and AI help) |
| Business model | B2B SaaS, sales-led ("Request a demo"). No public pricing |
| Audience and market | US primary care and specialty practices, care coordinators, billing staff, practice managers; partner home health, home care, palliative and SNF organizations. English, United States |
| Website stack | Next.js 16.5.1 App Router, React 19, Tailwind v4, `cacheComponents`. Every route is statically prerendered |
| Hosting | Vercel, domain www.perfectccm.com. No `vercel.json`; domain redirects are set in the Vercel dashboard |
| App | Separate Vite/React SPA (client-rendered) at app.perfectccm.com, behind sign-in; Node/Express API with PostgreSQL |
| Existing SEO | Metadata API with per-page title, description, canonical and Open Graph; file-based OG and Twitter images; `sitemap.ts`, `robots.ts`, `manifest.ts`; JSON-LD for Organization, WebSite, SoftwareApplication, BreadcrumbList, Article and FAQPage |
| Analytics | None installed |
| CMS / blog | None; content lives in page files |

### Route inventory

| Route | Classification |
| --- | --- |
| `/` | Public, indexable |
| `/features` | Public, indexable |
| `/integrations` | Public, indexable |
| `/ccm-billing` | Public, indexable (guide) |
| `/what-is-chronic-care-management` | Public, indexable (guide) |
| `/ccm-patient-consent` | Public, indexable (new guide) |
| `/ccm-care-plan` | Public, indexable (new guide) |
| `/who-we-serve` | Public, indexable |
| `/security` | Public, indexable |
| `/demo` | Public, indexable (conversion page) |
| any other path | 404 with `noindex` |
| `/features/` (trailing slash) | 308 redirect to `/features` |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `*/opengraph-image`, `*/twitter-image` | Public resources, not pages |
| app.perfectccm.com (all routes) | Private, authentication-protected; now `noindex` |

## 2. Audit findings and status

P0 = blocks crawling or indexing, P1 = high, P2 = medium, P3 = low.

| # | Priority | Issue | Evidence | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | P1 | Page content streamed after the footer on every page (caused by `app/loading.tsx`), giving a layout shift of 0.913 on /features (mobile lab) and a slower LCP | Footer before `<h1>` in the HTML; Lighthouse layout-shift culprit: `footer` | Removed `app/loading.tsx` | Done. CLS 0 on all tested pages |
| 2 | P1 | App (app.perfectccm.com) had no `noindex`; its sign-in screen could be indexed | `PerfectCCMFrontend/index.html` | Added `<meta name="robots" content="noindex, nofollow">` (crawlable, so Google can read it) | Done (frontend, not deployed) |
| 3 | P1 | Vercel preview deployments were indexable (robots allowed all, meta said index) | `robots.ts`, `layout.tsx` | `indexable` switch in `lib/site.ts`: preview/dev builds send `Disallow: /`, a `noindex` meta and an `X-Robots-Tag` header. Production unchanged | Done, verified with a preview build |
| 4 | P2 | 404 page had `noindex` plus a canonical pointing at the homepage (conflicting signals) | Root layout set `canonical: "/"` for every page | Removed the default canonical; each page sets its own | Done |
| 5 | P2 | Visually hidden keyword text inside the homepage H1 (`sr-only` "Chronic care management software:") | `app/page.tsx` | Removed. Keyword stays in the visible lede, title and description | Done |
| 6 | P2 | Homepage meta description 288 characters, a list of integrations | Crawl | Rewritten (172 characters) around the product's value | Done |
| 7 | P2 | Sitemap gave every page the same static date (13 Dec) though pages changed later | `sitemap.ts` | Per-page `updated` dates in one list in `lib/site.ts`; Article `dateModified` uses the same dates | Done |
| 8 | P2 | No security headers | Response headers | Added `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`; removed `X-Powered-By` | Done |
| 9 | P2 | Text contrast failures (white on #14A38B buttons 3.0:1; faint marquee text; 13px footer line 4.49:1) | Lighthouse accessibility 96 | Primary button uses the app's darker teal (#0B6E5F, 6:1); marquee and footer text darkened | Done. Accessibility 100 |
| 10 | P2 | Thin pages: /who-we-serve (378 words) | Crawl | Added partner programs, links to guides and an FAQ (678 words) | Done |
| 11 | P2 | Content gap: no pages for CCM patient consent and care plan requirements, both common audit topics and core product workflows | Keyword and competitor review | New guides `/ccm-patient-consent` and `/ccm-care-plan`, sourced from CMS MLN909188 (June 2025) | Done |
| 12 | P2 | Real product features missing from the site: APCM billing, transitional care review, audit pack PDF, Revenue finder | Backend `billing-rules.js`, `audit-pack.js`; frontend `RevenueFinder.jsx`, `BillingReview.jsx` | Added to /features; APCM FAQ added to /ccm-billing | Done |
| 13 | P3 | `Host:` line in robots.txt (not used by Google) | robots.txt | Removed | Done |
| 14 | P3 | Long titles on /integrations (77) and /features | Crawl | Shortened | Done |
| 15 | P3 | Deprecated `priority` prop on `next/image` | Next 16 types | Switched to `preload` (+ `fetchPriority="high"` on the hero) | Done |
| 16 | P3 | Backup font (Plus Jakarta) preloaded on every page though rarely used | `layout.tsx` | `preload: false` | Done |
| 17 | P3 | Bare domain perfectccm.com: redirect to www not verifiable from here (it serves the site with a www canonical) | Fetch of https://perfectccm.com | Added a permanent host redirect in `next.config.ts` as a fallback | Done; confirm in Vercel (see section 6) |
| 18 | P2 | No privacy policy or terms pages; the demo form collects contact details | Route inventory | Needs your legal text | Blocked: needs business input |
| 19 | P2 | No analytics or Search Console verification | Code | Recommend Google Search Console (DNS verification, no code) and Vercel Web Analytics / Speed Insights | Pending your approval |
| 20 | P3 | No About/company page, no social profiles for Organization `sameAs` | Route inventory | Needs real company details (founders, location, profiles) | Blocked: needs business input |

Checked and fine: one H1 per page, no heading-level skips, unique titles and descriptions, canonical on every page pointing at the production domain, no localhost URLs, all images have alt text with width and height, no broken internal links, no orphan pages (every page has 10 inbound internal links), trailing slashes redirect with 308, query strings (for example `?utm_source=`) keep the clean canonical, mobile viewport and responsive layout, all JSON-LD parses.

### Structured data notes

- Organization, WebSite, BreadcrumbList, Article and FAQPage match the visible content. No ratings, reviews, prices or certifications are claimed.
- Organization now includes a sales `contactPoint` (email); WebSite has a `publisher`.
- Google shows FAQ rich results only for well-known government and health sites, so FAQPage markup is valid Schema.org but unlikely to produce a rich result. SoftwareApplication rich results need ratings or an offer with a price, which the site doesn't publish, so it's descriptive markup only.
- Validate after deploying: https://validator.schema.org and https://search.google.com/test/rich-results.

## 3. Performance (lab, Lighthouse 12, mobile emulation, local production build)

These are lab results on a 2-core test machine, not real-user Core Web Vitals. Real-user data will appear in Search Console and Vercel Speed Insights once traffic builds.

| Page | Before | After |
| --- | --- | --- |
| `/` | Perf 78, A11y 96, LCP 2.1 s, TBT 910 ms, CLS 0 | Perf 80–87, A11y 100, LCP 2.1–2.2 s, TBT 490–780 ms, CLS 0 |
| `/features` | Perf 65, A11y 96, LCP 3.2 s, TBT 240 ms, CLS 0.913 | Perf 93, A11y 100, LCP 2.0 s, TBT 300 ms, CLS 0 |
| `/ccm-care-plan` (new) | n/a | Perf 94, LCP 2.5 s, CLS 0 |

SEO and Best Practices scored 100 before and after. Remaining opportunity: homepage JavaScript execution (React hydration of a long page). Worth revisiting with real-user INP data before changing anything.

## 4. Keyword map (unverified)

No keyword tool with search volume, difficulty or CPC was available, so volumes are not given. Keywords come from the product's real functions and the queries competitors target. Check them in Google Keyword Planner or Search Console before building more pages.

| Cluster | Example keywords | Intent | Target page |
| --- | --- | --- | --- |
| CCM software (head term) | chronic care management software, CCM software, CCM platform | Commercial | `/` |
| Features | CCM time tracking software, care plan software, CCM billing software, APCM billing software | Commercial | `/features` |
| Integrations | eClinicalWorks CCM integration, athenahealth chronic care management, FHIR care plan, CCM Twilio calling | Commercial | `/integrations` |
| Billing and codes | CCM billing guide, CPT 99490 requirements, 99439 vs 99490, 99491 billing, complex CCM 99487, APCM vs CCM | Informational, commercial | `/ccm-billing` |
| CCM basics | what is chronic care management, CCM eligibility, CCM requirements, how to start a CCM program | Informational | `/what-is-chronic-care-management` |
| Consent | CCM consent requirements, CCM verbal consent, CCM consent form, CCM consent documentation | Informational | `/ccm-patient-consent` |
| Care plan | CCM care plan requirements, CCM care plan template, comprehensive care plan elements | Informational | `/ccm-care-plan` |
| Audience | CCM software for primary care, care coordinator software, CCM for specialty practices | Commercial | `/who-we-serve` |
| Security | HIPAA CCM software, role-based access healthcare software, audit log patient records | Commercial | `/security` |
| Brand / conversion | Perfect CCM, Perfect CCM demo, CCM software demo | Navigational, transactional | `/`, `/demo` |

Each cluster has one target page, so pages don't compete with each other. The billing guide owns code questions; the new guides own consent and care plan questions and link back to it.

## 5. Competitors and content plan

Competitors seen ranking for "chronic care management software" and related searches: ThoroughCare, ChronicCareIQ, the eClinicalWorks CCM module, Innovaccer, Arcadia, CoachCare, Prevounce, HealthArc, plus review directories (Capterra, Software Advice, SourceForge, Slashdot). Patterns worth noting, without copying anyone's content:

- Integration landing pages per EHR (for example ChronicCareIQ's `/integrations/eclinicalworks/`).
- Long-form guides on billing rules, APCM vs CCM, and audit readiness.
- Listings on Capterra, Software Advice and G2, which also rank for the head term.

No backlink data was available, so backlinks were not analyzed.

### Proposed next pages (need your approval and input)

| Page | Audience and intent | URL | Needs from you |
| --- | --- | --- | --- |
| APCM vs CCM guide | Practices deciding how to bill; informational | `/apcm-vs-ccm` | Approval (product supports both) |
| CCM audit checklist | Billing and compliance staff; informational | `/ccm-audit-checklist` | Approval (links to the audit pack feature) |
| CCM revenue estimate (Revenue finder explainer) | Practice owners; commercial | `/ccm-revenue` | Whether Revenue finder can be offered publicly |
| eClinicalWorks integration page | eCW practices; commercial | `/integrations/eclinicalworks` | What the eCW connection does today (the code has a generic FHIR connector only) |
| athenahealth integration page | athenahealth practices; commercial | `/integrations/athenahealth` | Same as above |
| Transitional care management guide | Practices; informational | `/transitional-care-management` | Approval |
| Privacy policy and terms | Everyone; trust | `/privacy`, `/terms` | Your legal text |
| About Perfect CCM | Buyers; trust | `/about` | Real company details |
| Customer stories | Buyers; commercial | `/customers/...` | Verified customer permission and results |

### 90-day content calendar (suggested)

| Weeks | Publish | Primary keyword | Links to |
| --- | --- | --- | --- |
| 1–2 | Privacy policy, terms, About page | (trust pages) | Footer |
| 3–4 | APCM vs CCM guide | APCM vs CCM | `/ccm-billing`, `/features` |
| 5–6 | CCM audit checklist | CCM audit checklist | `/ccm-patient-consent`, `/ccm-care-plan`, `/features` |
| 7–8 | eClinicalWorks integration page | eClinicalWorks CCM integration | `/integrations`, `/demo` |
| 9–10 | Transitional care management guide | TCM billing requirements | `/ccm-billing`, `/features` |
| 11–12 | athenahealth integration page, first customer story | athenahealth CCM | `/integrations`, `/who-we-serve` |
| Each January | Review billing guide against the new Medicare fee schedule; update `pages[].updated` | CPT 99490 2027 | All guides |

Off-site, in priority order: claim and complete Capterra, Software Advice and G2 profiles; a Google Business Profile only if Perfect CCM has a real business address; listings in eClinicalWorks and athenahealth partner marketplaces if eligible.

## 6. Actions only you can take

1. **Vercel → Domains:** confirm perfectccm.com redirects to www.perfectccm.com with a 308. The code now has a fallback redirect too.
2. **Vercel → Environment Variables:** set `NEXT_PUBLIC_SITE_URL=https://www.perfectccm.com` for Production. Leave "Automatically expose System Environment Variables" on; the preview noindex relies on `VERCEL_ENV`.
3. **Google Search Console:** add a Domain property for perfectccm.com (DNS TXT record), then submit https://www.perfectccm.com/sitemap.xml. Do the same in Bing Webmaster Tools (it can import from Search Console).
4. **Analytics:** approve adding Vercel Web Analytics and Speed Insights (two small packages), or another tool you prefer.
5. **Legal and company pages:** send privacy policy and terms text and the company details for an About page.
6. **Integrations wording:** confirm what eClinicalWorks, athenahealth and RingCentral connections do today. The backend currently has Twilio and a generic FHIR connector only.
7. **Deploy:** the app frontend `index.html` noindex change ships with the next app deployment.

## 7. Checklist

- Done: items 1–17 in section 2; two new guides; who-we-serve expansion; feature additions; app noindex; build, type check and lint pass; crawl and Lighthouse re-run.
- Pending your approval: analytics, proposed pages in section 5, commit and deploy.
- Blocked on business information: privacy policy, terms, About page, Organization `sameAs`, customer stories, integration depth for eCW, athenahealth and RingCentral.
- Failed: none.

## 8. How to re-check

- `npm run build && npm start`, then open `/robots.txt`, `/sitemap.xml` and view page source for `<link rel="canonical">` and `application/ld+json`.
- Preview behaviour: `VERCEL_ENV=preview npm run build && npm start`, then `/robots.txt` should show `Disallow: /`.
- After deploying: Search Console URL Inspection for each new page, Rich Results Test, PageSpeed Insights.

No ranking or traffic outcome is guaranteed; these changes remove technical obstacles and add useful, accurate content for the searches the product serves.

---

## Round 2 (24 December 2026, evening)

### What was found

| # | Priority | Issue | Status |
| --- | --- | --- | --- |
| 21 | P0 | The site doesn't appear in search results yet, even for its own name. Google most likely hasn't indexed it. Nothing on the site blocks crawling, so Search Console is what gets it indexed | Needs you: see "First 30 days" |
| 22 | P1 | No page targets "<EHR> + CCM" searches (eClinicalWorks, athenahealth, Epic) or the phone systems, though competitors rank with such pages | Done: 5 integration pages |
| 23 | P2 | Unknown `/integrations/<name>` addresses would return 200 with a "not found" screen (soft 404). Next.js does this when `cacheComponents` is on | Done: `proxy.ts` returns a real 404 |
| 24 | P2 | Care plan copy didn't reflect the new approval workflow (practice-set doctor approval, manager approval of reviewer plans, tracked edits) | Done: /features and /ccm-care-plan |
| 25 | P2 | RingCentral was described as available, but there's no RingCentral code yet | Done: marked "Coming soon" everywhere. Change `status` in `lib/integrations.ts` when it ships |

### New pages

| URL | Primary keywords (unverified) | Status shown |
| --- | --- | --- |
| `/integrations/eclinicalworks` | eClinicalWorks CCM integration, eCW chronic care management | Set up with your practice |
| `/integrations/athenahealth` | athenahealth CCM integration, athenaOne chronic care management | Set up with your practice |
| `/integrations/epic` | Epic CCM integration, Epic chronic care management | Set up with your practice |
| `/integrations/twilio` | Twilio CCM calling, CCM patient outreach calls | Available now |
| `/integrations/ringcentral` | RingCentral CCM, RingCentral chronic care management | Coming soon |

All five come from `lib/integrations.ts`. Each page has its own intro, setup facts for that vendor, FAQ, breadcrumb, WebPage and FAQPage markup, and an Open Graph image. They're linked from the integrations hub, the homepage tile and a new footer column, and appear in the sitemap (15 URLs in total). Lighthouse mobile on `/integrations/eclinicalworks`: Performance 98, Accessibility 100, Best Practices 100, SEO 100, CLS 0.

To add an integration later (for example NextGen or a clearinghouse), add one entry to `lib/integrations.ts`. The page, sitemap entry, hub card and footer link follow; the footer list is in `components/Footer.tsx`.

### First 30 days: what moves rankings now

The site is new, has no links from other sites yet, and competes with companies that have years of content and links. Nobody can promise first-page rankings in a month. What is realistic in 30 days: indexed pages, ranking for "Perfect CCM", and early positions for narrow searches such as "eClinicalWorks CCM integration" or "CCM consent requirements". The head term "chronic care management software" takes months and links.

| Week | Action | Who |
| --- | --- | --- |
| 1 | Add the site to Google Search Console (Domain property, DNS TXT record). Submit `https://www.perfectccm.com/sitemap.xml` | You |
| 1 | Use URL Inspection → "Request indexing" for `/`, `/features`, `/integrations`, `/ccm-billing` and the 5 integration pages | You |
| 1 | Add the site to Bing Webmaster Tools (import from Search Console) | You |
| 1 | Link to www.perfectccm.com from the app's sign-in page, LinkedIn company page and every staff email signature | You |
| 2 | Create free profiles on Capterra, Software Advice, GetApp and G2 (category: chronic care management software), linking to the site | You |
| 2 | Publish the APCM vs CCM guide (outlined in section 5) | Me, on your approval |
| 3 | Ask 2–3 current practices for an honest review on G2 or Capterra | You |
| 3 | Publish the CCM audit checklist (links to the audit pack feature) | Me, on your approval |
| 4 | Review Search Console: queries with impressions but few clicks get title and description rewrites; pages "Discovered – not indexed" get more internal links | Me, with an export from you |

---

## Round 3 (24 December 2026, night)

| # | Change | Why |
| --- | --- | --- |
| 26 | New `/ccm-guides` hub listing every guide in reading order; nav item "CCM guides" points to it; breadcrumbs on guides go through it | One strong topic page for "CCM" searches, linking to every article |
| 27 | New guide `/apcm-vs-ccm` (CMS APCM page, updated 8 Dec 2026; AAFP) | Searches for APCM, G0556–G0558 and "APCM vs CCM"; the app supports both |
| 28 | New guide `/ccm-chronic-conditions` with the CMS rule and 38 common conditions grouped by body system with ICD-10 categories (from the app's Revenue finder groups) | Searches like "CCM eligible conditions", "chronic conditions list for CCM" |
| 29 | New guide `/ccm-audit-checklist` | Searches like "CCM audit checklist", "CCM documentation requirements"; links to the audit pack |
| 30 | Homepage title now "Perfect CCM \| CCM Software for Chronic Care Management"; pillar page now "What Is CCM? Chronic Care Management Explained" with H1 "What is chronic care management (CCM)?" | Puts the short term "CCM" where Google weighs it most, without repeating it unnaturally |
| 31 | Every guide ends with links to the other guides; footer Guides column lists them | Internal links spread authority and help Google find every article |
| 32 | Search Console and Bing verification by HTML tag, from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` | DNS is on the client's Cloudflare; this needs no DNS change |
| 33 | IndexNow: `/indexnow.txt` serves `INDEXNOW_KEY`; `npm run indexnow` sends the live sitemap's URLs | Bing and others learn about new pages immediately |

Sitemap: 19 URLs. Crawl: all 200, one H1 each, unique titles and descriptions, valid JSON-LD, Open Graph images on every page.

A note on ranking for "CCM" alone: the term is short and has other meanings (for example, a nursing case manager certification), so Google mixes results. Pages that win it are the ones with the most relevant, linked content about chronic care management. The hub, the pillar page and the guides are built for that; links from other sites decide the rest.

Setup steps for Search Console, Bing, IndexNow, analytics and listings: see `docs/seo/SEARCH-TOOLS-SETUP.md`.
