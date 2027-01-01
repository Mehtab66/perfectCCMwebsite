# Perfect CCM website: implementation report, 31 December 2026

Scope: the developer brief of 31 December 2026 and the follow-up request for SEO, content, accessibility, responsive, conversion and tracking work. Work done in `D:\Projects\perfectCCM\perfectccmwebsite`; committed locally, **not pushed or deployed**. Everything was tested against a local production build (`next build` + `next start`).

## 1. Summary

| Area | Result |
| --- | --- |
| Sign-in | All Sign in links (header, mobile menu, footer, contact page) use `https://projects-vm.tail8a29d8.ts.net/sign-in`, confirmed by the product owner. It loads publicly and serves the Perfect CCM app (with `noindex`). Override with `NEXT_PUBLIC_APP_URL` |
| Mobile layout | APCM vs CCM 662 → 390 px, Care plan 582 → 390 px, Chronic conditions 442 → 390 px at a 390 px viewport. 26 URLs × 8 widths (320, 360, 390, 768, 1024, 1100, 1280, 1440) = 208 checks, 0 overflow |
| Social images | `/integrations/opengraph-image` and `/integrations/twitter-image` returned 404 (caused by `proxy.ts` treating them as unknown integrations). Fixed; all pages' `og:image` return 200 `image/png` |
| Medicare content | Complex CCM care plan wording, patient copy of the care plan, APCM initiating-visit exceptions and the dead CMS PDF link corrected on every page, FAQ and JSON-LD; unsupported claims removed. Pending qualified reviewer sign-off |
| Trust | Every guide shows author, published date, "last checked against CMS guidance" date and an official sources list from one shared module |
| New pages | `/contact`, `/pricing` (quote-based), `/privacy` (website notice), `/product-tour`, `/ccm-revenue-calculator`, plus two PDFs |
| Forms | New server route with validation, honeypot, minimum fill time, rate limit, request-ID deduplication, accessible errors, retry, email fallback; topic carried from the referring page |
| Tracking | Cookieless Vercel Web Analytics with three events carrying only form type, fixed topic and path; off until `NEXT_PUBLIC_ANALYTICS=on` |
| Lighthouse (mobile, lab) | All tested pages: Accessibility 100, Best Practices 100, SEO 100, CLS 0 |

## 2. Fixes by brief section

### 1. Public sign-in
- `lib/site.ts`: `appUrl` default changed from `https://app.perfectccm.com` (NXDOMAIN) to the confirmed Tailscale Funnel address. Header, mobile menu and footer read this single value.
- Verified from outside: the address loads with title "Perfect CCM" and a `noindex, nofollow` tag.
- Note: `ts.net` is a Tailscale address. When a public domain is ready, set `NEXT_PUBLIC_APP_URL` in Vercel; no code change needed.

### 2. Mobile layouts
- `min-w-0` added to the shared article column (`prose-ccm`) on all seven guides; tables keep their own `overflow-x-auto`. No page-wide `overflow-x: hidden`.
- Each scrollable table container is now focusable (`tabIndex=0`, `role="region"`, descriptive `aria-label`). Keyboard test: Arrow Right reaches the last column on both APCM tables (scrollLeft 132/132 and 292/292).
- 404 page buttons now wrap (was 377 px at 375).

### 3. Healthcare content (pending reviewer sign-off)

| Finding | Change | Files |
| --- | --- | --- |
| Complex CCM presented "established or substantially revised" as required each month | Now "established, implemented, revised or monitored" (CMS Table 1; changed 1 Jan 2020 per MM11560 p. 3), keeping 60 minutes and moderate/high complexity decision making | `ccm-billing`, `ccm-care-plan` (text + FAQ + JSON-LD), `ccm-chronic-conditions`, `ccm-audit-checklist`, PDF |
| Patient copy "when necessary" | Now distinguishes giving the patient/caregiver a copy from making the plan available to the care team | `ccm-care-plan` (text + FAQ), `ccm-audit-checklist`, PDF |
| APCM initiating visit summary gave one exception | Summary and FAQ give both: a visit with the same practice in the past three years, or APCM/CCM/PCM from the practice in the past year | `apcm-vs-ccm` |
| June 2025 CMS PDF link dead | Replaced everywhere by the current CMS Chronic Care Management Services page through `lib/sources.ts`; edition label removed | 5 guides |
| Missing citations / unsupported claims | CMS sources added to `ccm-billing` and `what-is-chronic-care-management`; fee lookup linked in a new "What Medicare pays" section; removed "most practices already have hundreds of eligible patients" and the "most common documentation problem" FAQ (replaced with a factual one) | 4 guides |
| Care plan example had dosing and symptom thresholds | Replaced with blank prompts; downloadable blank template | `ccm-care-plan`, PDF |
| CPT 99487 table note | Updated | `ccm-billing` |

Sources checked 31 December 2026: CMS CCM page (last modified 21 Dec 2026), CMS APCM page, CMS MM11560, CMS Physician Fee Schedule look-up, AAFP APCM article. All return the expected titles.

Product rule to investigate separately: the application's billing engine uses a "complex attested" flag for 99487 (`PerfectCCMBackend/src/modules/billing/billing-rules.js`). The public copy now follows CMS; whether the app's prompts need the same wording is a product decision.

### 4. Demo and contact
- CTA copy: "See your practice's workflow with a sample patient" (shared `CtaBand`, Toc box, demo social images). No page invites visitors to use their own patients.
- Patient ranges: Under 100, 100–499, 500–2,000, 2,001+, Not sure yet.
- "Ask us directly" (15 FAQ sections) now links to `/contact` (short question form) and shows the email address; "Request a demo" stays separate.
- Topic carried from the referring page through a fixed list (`?topic=` or `?integration=`): pricing, security, billing, integration, eClinicalWorks, athenahealth, Epic, Twilio, RingCentral.
- Labels show "(required)" / "(optional)"; no-patient-information warning beside the message field and the email option; privacy link beside the submit button.
- Removed the unverified "reply within one business day" commitment.

### 5. Product claims
- EHR: "any FHIR-enabled EHR" removed. Supported: eClinicalWorks, athenahealth, Epic, each "Set up with your practice"; others "Ask us to confirm your EHR and version".
- Integration pages now have: what moves, direction, who authorizes, manual step; a vendor-specific example (eCW authorization and delivery confirmation; athenaOne document type and posting; Epic host/Community Connect approval); prerequisites; limitations. The repeated EHR blocks were cut from four to two.
- RingCentral: title, H1, intro, description, features and buttons all say planned; button is "Ask for early access" (goes to support@perfectccm.com via `/contact?topic=ringcentral`).
- Claims: "Perfect CCM prepares the claim files. Your team submits them through your clearinghouse or payer portal."
- Revenue finder: "Choose a file on your device … processed in your browser and isn't sent to Perfect CCM" (matches `PerfectCCMFrontend/src/lib/revenue.js`).
- Security: AI scope corrected. Note AI is opt-in per administrator; team call summaries run when AI is configured on the server, with a banner, non-de-identified audio, audio not stored (from `PerfectCCMBackend/AI.md`).

### 6. Previews, contrast, navigation
- Hero accent text `#14A38B` → `#0B6E5F`: 5.57:1 on `#EEF5F3`, 5.73:1 on `#F5F7F8`.
- Scroll reveals no longer fade: they move only, so text is fully opaque (0 elements below opacity 1 in view, with and without reduced motion).
- Error colour `#D1495B` → `#B42318` (6.57:1 on white).
- Billing code table: `id="ccm-codes"`, `scroll-mt-24`, added to "On this page"; linked from the conditions guide and the tour.
- Features section tabs: fade on the right on small screens to show they continue.

### 7. Decision support
- Homepage title: "Chronic Care Management Software for Practices | Perfect CCM"; "Take the product tour" now opens a real tour.
- `/product-tour`: five real screens with sample data, each linked to its feature or guide.
- `/ccm-revenue-calculator`: editable assumptions; defaults are CY 2026 national averages (99490 $66.13, 99439 $50.44, CMS-1832-F); states that 2027 amounts start 1 January 2027 and links the CMS look-up.
- Downloads: `public/resources/ccm-audit-checklist.pdf` (built from the page's own items) and `ccm-care-plan-template.pdf` (blank). Rebuild with `python3 scripts/make-resources.py`.
- `/pricing`: quote-based, lists only what we ask for; no invented prices or inclusions.

## 3. Changed files

New:
- `app/api/enquiry/route.ts`
- `app/contact/` (page, opengraph-image, twitter-image)
- `app/pricing/` (same)
- `app/privacy/` (same)
- `app/product-tour/` (same)
- `app/ccm-revenue-calculator/` (same)
- `components/EnquiryForm.tsx`, `components/RevenueCalculator.tsx`
- `lib/enquiry.ts`, `lib/editorial.ts`, `lib/sources.ts`
- `public/resources/ccm-audit-checklist.pdf`, `public/resources/ccm-care-plan-template.pdf`
- `scripts/make-resources.py`
- `docs/seo/IMPLEMENTATION-REPORT-2026-12-31.md`

Changed:
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`
- `app/demo/page.tsx`, `app/demo/opengraph-image.tsx`, `app/demo/twitter-image.tsx`
- `app/features/page.tsx`, `app/security/page.tsx`, `app/who-we-serve/page.tsx`
- `app/integrations/page.tsx`, `app/integrations/[slug]/page.tsx`
- `app/what-is-chronic-care-management/page.tsx`, `app/ccm-billing/page.tsx`, `app/ccm-chronic-conditions/page.tsx`, `app/apcm-vs-ccm/page.tsx`, `app/ccm-patient-consent/page.tsx`, `app/ccm-care-plan/page.tsx`, `app/ccm-audit-checklist/page.tsx`
- `components/Blocks.tsx`, `components/Footer.tsx`
- `lib/site.ts`, `lib/integrations.ts`
- `proxy.ts`, `package.json`, `package-lock.json` (adds `@vercel/analytics`)

Removed: `components/DemoForm.tsx` (replaced by `EnquiryForm`).

## 4. Measurements (lab, local production build, Lighthouse 12 mobile)

| Page | Before (24 Dec) | After |
| --- | --- | --- |
| `/` | Perf 80–87, A11y 100, LCP 2.1–2.2 s, CLS 0 | Perf 91, A11y 100, BP 100, SEO 100, LCP 2.2 s, TBT 350 ms, CLS 0 |
| `/apcm-vs-ccm` | page overflowed on phones (662 px) | Perf 97, A11y 100, SEO 100, LCP 1.9 s, CLS 0 |
| `/ccm-chronic-conditions` | overflowed (442 px) | Perf 96, A11y 100, SEO 100, LCP 2.7 s, CLS 0 |
| `/demo` | email-app hand-off only | Perf 97, A11y 100, SEO 100, LCP 2.5 s, CLS 0 |
| `/ccm-revenue-calculator` | n/a | Perf 100, A11y 100, SEO 100, LCP 1.8 s |
| `/integrations/epic` | n/a | Perf 99, A11y 100, SEO 100, LCP 1.8 s |
| `/contact` | n/a | A11y 100, SEO 100 |

Lab results on a 2-core test machine; real-user Core Web Vitals will come from Search Console and Vercel Speed Insights.

## 5. Regression results

| Test | Result |
| --- | --- |
| Responsive: 26 URLs (24 sitemap pages + 2 intentional 404s) × 8 widths | 208/208 pass: no horizontal overflow, no console errors, no failed requests, no broken images, one H1 each |
| Metadata crawl | 24 sitemap URLs, all 200; unique titles and descriptions (query-string variants canonicalize to the clean URL); canonical on every page on www.perfectccm.com; JSON-LD parses on every page; Open Graph image returns 200 on every page |
| Social images | `/integrations` og/twitter images 404 → 200 `image/png` |
| Intentional 404s | `/nope` and `/integrations/xyz` return HTTP 404 |
| Downloads | Both PDFs 200 `application/pdf`, rendered and checked |
| External links | 6 unique external URLs (sign-in, 4 CMS, 1 AAFP), all resolve with expected titles |
| Enquiry API (synthetic data) | Invalid fields 422 with messages; honeypot and too-fast submissions silently accepted and dropped; bad request ID 400; non-JSON 400; out-of-list values 422; no email service 503; email service failure 502 |
| Form in browser (390 px) | Empty submit shows three errors and focuses the first field; double click sends one request; after failure, values are kept and the email fallback includes the topic; `/contact?topic=ringcentral` preselects the topic; no overflow |
| Motion | 0 visible text elements below full opacity, with and without reduced motion |
| Keyboard | Scrollable tables focusable; last column reachable |
| Build, types, lint | `next build`, `tsc --noEmit`, `eslint` clean |

Not tested here (needs staging with real settings): a successful delivery to support@perfectccm.com, and analytics events arriving in Vercel.

## 6. Pending approvals and settings, by owner

| Owner | Item |
| --- | --- |
| Billing reviewer | Sign off the Medicare corrections in section 2.3 and the 2026 calculator defaults; update defaults to 2027 amounts. When a qualified reviewer agrees to be named, add them to `lib/editorial.ts` (`reviewer`); bylines update automatically |
| Product owner | Confirm EHR statuses ("Set up with your practice") match what can be delivered today; the backend has one general EHR document connector and no vendor-specific code. Change `status` in `lib/integrations.ts` when RingCentral ships. Decide whether the app's complex CCM wording should follow the corrected public copy |
| Privacy owner | Approve `/privacy` (describes only what the website code does). Approve retention period and any wording before relying on it |
| Business | Real About page content (company, people, location), Terms, support commitments, customer stories. Not published: no approved text exists, and the brief asks to avoid empty or invented pages |
| Engineering / ops (Vercel) | Set `RESEND_API_KEY` and `ENQUIRY_FROM` (an address on a domain verified in Resend), optionally `ENQUIRY_TO` (defaults to support@perfectccm.com). Turn on Web Analytics, then set `NEXT_PUBLIC_ANALYTICS=on`. Optional: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`, `INDEXNOW_KEY`. Then send one synthetic request in a preview deployment and confirm one email and one `enquiry_accepted` event |

## 7. Unverified claims to keep an eye on

- EHR vendor workflows describe the intended setup per vendor; no vendor-specific code exists yet.
- The calculator's default amounts are 2026 national averages and expire on 1 January 2027.
- "Nothing is deleted" and role-based access on `/security` come from earlier code review; re-check if the app changes.

## 8. How to re-run the tests

- `npm run build && npm start`, then:
  - `python3 regress.py http://localhost:3000 /nope /integrations/xyz` for responsive and page health;
  - `python3 crawl.py http://localhost:3000` for metadata, schema and links.
- The scripts were used from the test workspace; ask for them to be added to the repo if wanted.
- Lighthouse: `npx lighthouse <url> --form-factor=mobile`.

---

## Addendum (31 December 2026, night)

| Change | Detail | Files |
| --- | --- | --- |
| 2027 Medicare update | Researched the CY 2027 PFS final rule (CMS-1848-F, effective 1 January 2027). CMS left CCM, PCM and APCM rules unchanged; payment falls mainly with the conversion factor ($33.4009 → $32.6286 for non-qualifying APM participants, $32.9548 for qualifying participants); G0568 and G0569 were revalued higher | `lib/medicare.ts` (new, single source), `app/ccm-billing/page.tsx`, `app/apcm-vs-ccm/page.tsx` |
| 2027 payment table | Billing guide: new "What Medicare pays in 2027" section with 2026 and estimated 2027 national averages (office) for 99490, 99439, 99491, 99437, 99487, 99489; APCM guide: 2027 column for G0556–G0558; new FAQ "Did the CCM billing rules change for 2027?" (also in FAQPage JSON-LD) | same |
| Calculator | Defaults now estimated 2027 amounts (99490 $63.63, 99439 $49.60) read from `lib/medicare.ts` | `components/RevenueCalculator.tsx`, `app/ccm-revenue-calculator/page.tsx` |
| New sources | CMS CY 2027 PFS final rule fact sheet; Federal Register final rule (91 FR 70992) | `lib/sources.ts` |
| Integration status | eClinicalWorks, athenahealth, Epic and RingCentral now "In progress" everywhere: status badges, titles, descriptions, intros, homepage tile and FAQ, integrations hub, features, care plan guide; early-access button on each. Twilio stays "Available now". Statuses reduced to `live` and `progress` | `lib/integrations.ts`, `app/integrations/[slug]/page.tsx`, `app/integrations/page.tsx`, `app/page.tsx`, `app/features/page.tsx`, `app/ccm-care-plan/page.tsx`, `components/Blocks.tsx` |
| About page | `/about`: what Perfect CCM does, why it was built, how we work (CMS-sourced guides, no patient data on the website, honest feature status), contact. No invented people, location, dates or customers | `app/about/*` |
| Terms page | `/terms`: website terms of use only (use of the site, guides aren't advice, calculator and downloads, forms, product information, trademarks, links, no warranty, changes, contact). No jurisdiction stated because none was supplied | `app/terms/*` |
| Footer and sitemap | About and Terms linked in the footer; sitemap now 26 URLs | `components/Footer.tsx`, `lib/site.ts` |

2027 amounts are estimates calculated from the final rule's relative value units × conversion factor (geographic factors 1), as published in secondary summaries; CMS posts official 2027 amounts in the Physician Fee Schedule Look-Up Tool. Replace the numbers in `lib/medicare.ts` if they differ, and every page and the calculator follow.

Regression after these changes: 28 URLs × 8 widths = 224 checks, 0 issues. Crawl: 26 sitemap URLs, unique titles, valid JSON-LD, every Open Graph image 200. Lighthouse mobile: `/ccm-billing` 94/100/100/100, `/about` 95/100/100/100, `/terms` 96/100/100/100, `/integrations/epic` 98/100/100/100 (Performance/Accessibility/Best Practices/SEO), CLS 0.

Pending: legal review of `/terms` and `/privacy` (add governing law and company legal name when known); billing reviewer sign-off on the 2027 amounts and the corrections.

## Update, 1 January 2027

The 2027 amounts above ($63.63 for 99490 and so on) used the final-rule conversion factor of $32.6286. H.R. 2290, signed 29 December 2026, keeps a 2.365% increase in place through 31 December 2027, so CMS's January files use $33.4002 ($33.5691 for qualifying APM participants). `lib/medicare.ts` now stores each code's RVUs and the conversion factor with its effective dates; 99490 is $65.13 and 99439 is $50.77. Two guides were added: `/ccm-vs-pcm-vs-rpm` and `/ccm-for-fqhc-rhc`.
