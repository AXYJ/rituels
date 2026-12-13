// Tells Bing (and the other IndexNow engines) that the site's pages changed.
// Run after a deploy: `npm run indexnow` from frontend/. Reads the URLs from the live sitemap.
// The key must match public/<key>.txt.

const KEY = "ecd17fd80aa336e698faff637783ec9f";
const SITE = process.env.NEXT_PUBLIC_APP_URL || "https://rituels.xiao-web.com";

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap.xml: HTTP ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => m[1]
);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

// 200/202 = accepted; 403 = key file not found online (deploy first)
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
urlList.forEach((url) => console.log(`  ${url}`));
if (!res.ok) process.exit(1);
