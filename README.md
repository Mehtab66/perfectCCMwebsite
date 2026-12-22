# Perfect CCM website

The public marketing site for Perfect CCM, built with Next.js 16 (App Router, static pages).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live

Set these on the server (or change the fallbacks in `lib/site.ts`):

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | This website's address, e.g. `https://www.perfectccm.com`. Used for canonical links, the sitemap and social cards. |
| `NEXT_PUBLIC_APP_URL` | The Perfect CCM app's address, where "Sign in" goes. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | The inbox that receives demo requests. |

Then submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## SEO built in

- A unique title, description, canonical link and Open Graph/Twitter card on every page
- `sitemap.xml`, `robots.txt` and a web manifest, generated from `app/`
- Structured data: Organization, WebSite, SoftwareApplication, Article, FAQPage and BreadcrumbList
- A generated social sharing image (`app/opengraph-image.tsx`)
- Every page is prerendered as static HTML; Inter is self-hosted (no Google Fonts request)
- One H1 per page, semantic headings, accessible forms and keyboard focus styles

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Home: CCM software overview |
| `/features` | Feature detail |
| `/ccm-billing` | CCM billing guide and CPT codes |
| `/what-is-chronic-care-management` | CCM eligibility and requirements guide |
| `/who-we-serve` | Practices and roles |
| `/security` | Access control and auditing |
| `/demo` | Demo request (opens the visitor's email app; no patient data collected) |
