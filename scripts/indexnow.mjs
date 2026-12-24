// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver) that the site's pages changed.
// Run after a deploy:  INDEXNOW_KEY=yourkey npm run indexnow
// It reads the live sitemap, so only published pages are sent.
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.perfectccm.com").replace(/\/$/, "");
const key = process.env.INDEXNOW_KEY;

if (!key) {
  console.error("Set INDEXNOW_KEY to the same value as in Vercel.");
  process.exit(1);
}

const sitemap = await fetch(`${site}/sitemap.xml`).then((response) => response.text());
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) {
  console.error("No URLs found in the sitemap.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/indexnow.txt`, urlList }),
});
console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URLs`);
if (response.status >= 300) process.exit(1);
