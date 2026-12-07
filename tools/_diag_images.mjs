/* 临时诊断：候选封面的"已被哪些页面使用"明细 + news/ 目录清单。用完即删。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteUsage, pool } from "./image-usage.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const usage = siteUsage();

const candidates = [
  "process/pouring-1",
  "process/pouring-2",
  "process/pouring-4",
  "quality/record",
  "quality/scan-hand",
  "process/scan-1",
  "products/machine-tool-parts/12",
  "process/paint-3",
  "quality/packing",
  "featured/ship-01",
  "featured/ship-06",
  "products/pump-valve-parts/14",
  "gallery/factory-16",
  "process/cleaning-3",
  "process/blasting-2",
];

console.log("== 候选图被哪些页面用 ==");
for (const c of candidates) {
  const pages = usage.get(c);
  console.log(`${c.padEnd(38)} ${pages ? [...pages].join(", ") : "（未被任何页面使用）"}`);
}

console.log("\n== assets/img/news 目录 ==");
const newsDir = path.join(ROOT, "assets", "img", "news");
if (fs.existsSync(newsDir)) {
  for (const f of fs.readdirSync(newsDir)) console.log("  " + f);
} else console.log("  （无该目录）");

console.log("\n== 图池里完全没有被页面用过、也不在冷却中的图 ==");
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "image-cooldown.json"), "utf8"));
const cooling = new Set(reg.entries.map((e) => e.img));
const fresh = pool().filter((p) => !usage.has(p.img) && !cooling.has(p.img));
console.log(fresh.length ? fresh.map((p) => `  ${p.img}  ${p.desc}`).join("\n") : "  （0 张）");
