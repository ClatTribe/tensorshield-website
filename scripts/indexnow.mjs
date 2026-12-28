// Tells IndexNow search engines (Bing and others) about every address in the live sitemap. Run after a deploy: npm run indexnow
// The key is public by design: it only proves we control the site, through the file at /<key>.txt.
const SITE = (process.env.SITE_URL ?? 'https://www.tensorshield.in').replace(/\/$/, '');
const key = '0b00da005aeec3767a3330ca8ae69336';
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} addresses sent, answer ${res.status} ${res.statusText}`);
if (!res.ok) process.exitCode = 1;
