import { readFileSync } from "node:fs";
import { parse } from "parse5";

export const read = path => readFileSync("dist" + path, "utf8");
export const urls = [...read("/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);

export function page(url) {
  const html = read(new URL(url).pathname + "index.html");
  const nodes = [];
  function visit(node) {
    if (node.tagName) nodes.push(node);
    node.childNodes?.forEach(visit);
  }
  visit(parse(html));
  return { html, nodes };
}

export const attr = (node, key) => node.attrs.find(a => a.name === key)?.value;
export const text = node => node.value ?? node.childNodes.map(text).join("");
