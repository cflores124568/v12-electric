import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { business } from "../src/data/business.mjs";

import { attr, page, read, text, urls } from "./site-pages.mjs";

const normalize = str => str.replace(/\s+/g, " ").trim();
const ids = new Map();
const fragments = [];
let answers = 0;
const titles = new Set();
const descriptions = new Set();
assert(urls.length && new Set(urls).size === urls.length, "Missing or duplicate sitemap entries");
assert(read("/robots.txt").includes(business.url + "/sitemap.xml"));
for (const url of urls) {
  const { pathname, origin } = new URL(url);
  assert.equal(origin, business.url);
  const { html, nodes } = page(url);
  ids.set(pathname, new Set(nodes.map(n => attr(n, "id")).filter(Boolean)));
  assert(html.includes(`rel="canonical" href="${url}"`), url);
  assert(!/\bnoindex\b|\{business\.|\bEric\b|\bLua\b/i.test(html), url);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), "Missing or duplicate title at " + url);
  assert(description && !descriptions.has(description), "Missing or duplicate description at " + url);
  titles.add(title);
  descriptions.add(description);
  const script = nodes.find(n => attr(n, "type") === "application/ld+json");
  assert(script, "Missing JSON-LD at " + url);
  const graph = JSON.parse(text(script))["@graph"];
  const find = type => graph.find(item => item["@type"] === type);
  const entity = find("Electrician");
  assert.equal(entity.telephone, business.phone, url);
  assert.equal(find("WebPage").url, url);
  const visible = normalize(text(nodes.find(n => n.tagName === "body")));
  assert(visible.includes(entity.identifier.value), "License missing at " + url);
  const details = nodes.filter(n => n.tagName === "details").map(n => normalize(text(n)));
  for (const q of find("FAQPage")?.mainEntity ?? []) {
    assert(details.some(d => d.includes(normalize(q.name)) && d.includes(normalize(q.acceptedAnswer.text))),
      "FAQ differs from visible answer at " + url + " " + q.name);
    answers++;
  }
  if (pathname !== "/") {
    const crumb = nodes.find(n => attr(n, "aria-label") === "Breadcrumb");
    assert(crumb && find("BreadcrumbList"), "Missing breadcrumb at " + url);
    const items = find("BreadcrumbList").itemListElement;
    assert.equal(items.at(-1).item, url);
    const trail = crumb.childNodes.find(n => n.tagName === "ol").childNodes.filter(n => n.tagName === "li");
    assert.deepEqual(trail.map(n => normalize(text(n)).replace(/^\/\s*/, "")), items.map(i => i.name), url);
    assert.deepEqual(trail.slice(0,-1).map(n => new URL(attr(n.childNodes.find(c => c.tagName === "a"), "href"),url).href),
      items.slice(0,-1).map(i => i.item), url);
  }
  for (const node of nodes) {
    for (const key of ["href", "src", "poster", "data-video-src"]) {
      const raw = attr(node, key);
      if (!raw) continue;
      const link = new URL(raw, url);
      if (link.origin !== origin) continue;
      const path = link.pathname;
      const file = path.endsWith("/") ? path + "index.html" : path;
      assert(existsSync("dist" + file), `Missing ${path} linked from ${url}`);
      if (link.hash && node.tagName === "a") fragments.push([url, link]);
    }
  }
}
for (const [url, link] of fragments) {
  assert(ids.get(link.pathname)?.has(decodeURIComponent(link.hash.slice(1))), `Missing ${link.href} linked from ${url}`);
}
console.log(`Checked ${urls.length} sitemap pages, ${answers} FAQ answers and ${fragments.length} fragment links.`);
