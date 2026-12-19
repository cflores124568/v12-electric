import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { business } from "../src/data/business.mjs";

const read = (path) => readFileSync("dist" + path, "utf8");
const urls = [...read("/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const titles = new Set();
const descriptions = new Set();
assert(urls.length && new Set(urls).size === urls.length, "Missing or duplicate sitemap entries");
assert(read("/robots.txt").includes(business.url + "/sitemap.xml"));
for (const url of urls) {
  const { pathname, origin } = new URL(url);
  assert.equal(origin, business.url);
  const html = read(pathname + "index.html");
  assert(html.includes(`rel="canonical" href="${url}"`), url);
  assert(!/\bnoindex\b|\{business\.|\bEric\b|\bLua\b/i.test(html), url);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), "Missing or duplicate title at " + url);
  assert(description && !descriptions.has(description), "Missing or duplicate description at " + url);
  titles.add(title);
  descriptions.add(description);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(graphs.length, "Missing JSON-LD at " + url);
  for (const [, data] of graphs) JSON.parse(data);
  for (const [, path] of html.matchAll(/<(?:a|img)\s[^>]*?(?:href|src)="(\/(?!\/)[^"?#]*)/g)) {
    const target = path.endsWith("/") ? path + "index.html" : path;
    assert(existsSync("dist" + target), `Missing ${path} linked from ${url}`);
  }
}
console.log(`Checked ${urls.length} sitemap pages.`);
