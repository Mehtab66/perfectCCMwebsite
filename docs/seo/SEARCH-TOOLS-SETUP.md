# Search tools setup for www.perfectccm.com

The domain's DNS is on the client's Cloudflare account, so every step here avoids DNS changes. Ownership is proven with a meta tag the website adds itself, set through Vercel environment variables. After changing a variable, redeploy so the tag appears.

## 1. Google Search Console (most important)

What it's for: tells Google the site exists, shows which pages are indexed, which searches show the site, clicks and positions, and any crawling or mobile problems.

1. Go to https://search.google.com/search-console and choose **Add property → URL prefix** (not "Domain"; that one needs DNS).
2. Enter `https://www.perfectccm.com/`.
3. Choose the **HTML tag** method. Google shows a tag like `<meta name="google-site-verification" content="AbC123..." />`. Copy only the `content` value.
4. In Vercel → Project → Settings → Environment Variables, add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = that value (Production). Redeploy.
5. Back in Search Console, click **Verify**.
6. Open **Sitemaps**, submit `sitemap.xml`.
7. Open **URL Inspection**, paste each important URL and click **Request indexing**: `/`, `/features`, `/integrations`, `/ccm-guides`, `/what-is-chronic-care-management`, `/ccm-billing`, and the integration pages.

Keep the variable set permanently; removing the tag can un-verify the site.

If the client ever adds you to Cloudflare, a Domain property (DNS TXT record) covers http, https, www and non-www in one property. It isn't needed to start.

## 2. Bing Webmaster Tools

What it's for: Bing search, and search services that draw on Bing's index, such as DuckDuckGo and Yahoo.

Fastest: https://www.bing.com/webmasters → **Import from Google Search Console** (after step 1). No tag needed.

Or with a tag: choose **HTML Meta Tag**, copy the `content` value of `msvalidate.01`, set `NEXT_PUBLIC_BING_SITE_VERIFICATION` in Vercel, redeploy and verify. Then submit `https://www.perfectccm.com/sitemap.xml`.

## 3. IndexNow (instant notice to Bing and others)

What it's for: tells Bing, Yandex, Seznam and Naver right away that pages were added or changed, instead of waiting for a crawl. Google doesn't use IndexNow; use Search Console for Google.

1. Make a key: 32 random letters and digits (for example, type random characters, or run `node -e "console.log(crypto.randomUUID().replaceAll('-',''))"`).
2. In Vercel, add `INDEXNOW_KEY` = that key (Production). Redeploy. Check `https://www.perfectccm.com/indexnow.txt` shows the key.
3. After each deploy with new or changed pages, run in the project folder:
   `set INDEXNOW_KEY=yourkey` then `npm run indexnow` (Windows), or `INDEXNOW_KEY=yourkey npm run indexnow` (Mac/Linux).
   It sends every URL in the live sitemap. "200" or "202" means accepted.

## 4. Measurement

| Tool | What it's for | Setup |
| --- | --- | --- |
| Vercel Web Analytics | Visitors, pages, referrers, without cookies | Vercel → Project → Analytics → Enable (I add one small package when you approve) |
| Vercel Speed Insights | Real-user Core Web Vitals (LCP, INP, CLS) | Vercel → Project → Speed Insights → Enable (same) |
| Google Analytics 4 | Detailed traffic and conversion tracking | Only if you want it; needs a cookie notice for some visitors |
| PageSpeed Insights | Lab and real-user speed for one URL | https://pagespeed.web.dev, no setup |
| Rich Results Test | Checks structured data Google can read | https://search.google.com/test/rich-results, no setup |
| Schema Markup Validator | Checks all Schema.org markup | https://validator.schema.org, no setup |

## 5. Listings that bring links and buyers

Search engines rank sites higher when other trusted sites link to them. For B2B healthcare software, these listings are the quickest legitimate links, and buyers browse them:

| Site | What it's for | Cost |
| --- | --- | --- |
| Capterra, Software Advice, GetApp (one Gartner account) | Software directories that rank for "chronic care management software" | Free listing; paid placement optional |
| G2 | Reviews and comparisons buyers trust | Free listing |
| LinkedIn company page | Brand searches, links, posting each new guide | Free |
| Crunchbase | Company profile, often shown in brand searches | Free |
| Google Business Profile | Map and brand panel in Google | Free, but only with a real business address or service area. Don't create one without it |
| eClinicalWorks, athenahealth and Epic partner listings | Discovery by practices on those EHRs | Only once each integration is live and you're eligible |

Ask current practices for honest reviews on G2 or Capterra. Never buy reviews or links.

## 6. Monthly routine

1. Search Console → **Pages**: fix anything "Not indexed" that should be indexed.
2. Search Console → **Performance**: find searches with impressions but few clicks, and improve those pages' titles and descriptions.
3. Publish one or two new guides a month from the plan in SEO-REPORT.md, add them to `guides` in `lib/site.ts` and `pages`, then run IndexNow.
4. When an integration goes live, change its `status` in `lib/integrations.ts`.
