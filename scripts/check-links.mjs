import { attr, page, urls } from "./site-pages.mjs";
import { business } from "../src/data/business.mjs";

const links = new Map();
for (const url of urls) {
  const { nodes } = page(url);
  for (const node of nodes.filter(n => n.tagName === "a")) {
    const target = new URL(attr(node, "href") ?? "", url);
    if (target.origin === business.url || !/^https?:$/.test(target.protocol)) continue;
    target.hash = "";
    if (!links.has(target.href)) links.set(target.href, new Set());
    links.get(target.href).add(new URL(url).pathname);
  }
}

// Run separately from the offline build. Municipal sites may block automated requests.
async function check([href, sources]) {
  try {
    const response = await fetch(href, { signal: AbortSignal.timeout(12000) });
    await response.body?.cancel();
    const broken = [404, 410].includes(response.status);
    const label = response.ok ? "OK" : broken ? "BROKEN" : "REVIEW";
    console.log(label, response.status, href, response.ok ? "" : [...sources].join(", "));
    if (broken) process.exitCode = 1;
  } catch (error) {
    console.warn("REVIEW", href, error.cause?.code ?? error.message, [...sources].join(", "));
  }
}
const entries = [...links];
while (entries.length) await Promise.all(entries.splice(0, 4).map(check));
console.log(`Checked ${links.size} unique external destinations.`);
