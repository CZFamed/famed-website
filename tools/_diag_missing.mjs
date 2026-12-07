/* 临时诊断 2：磁盘上存在但 manifest 未收录的图（对选图不可见）。用完即删。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteUsage, POOL_DIRS, isRetired } from "./image-usage.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "assets", "img");
const manifest = JSON.parse(fs.readFileSync(path.join(IMG, "manifest.json"), "utf8"));
const known = new Set(manifest.items.map((i) => i.out));
const usage = siteUsage();
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "image-cooldown.json"), "utf8"));
const cooling = new Set(reg.entries.map((e) => e.img));

const rows = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) { walk(fp); continue; }
    if (!e.name.endsWith(".jpg") || e.name.endsWith("-t.jpg")) continue;
    const rel = path.relative(IMG, fp).split(path.sep).join("/").replace(/\.jpg$/, "");
    if (!POOL_DIRS.includes(rel.split("/")[0])) continue;
    if (known.has(rel)) continue;
    rows.push(rel);
  }
};
for (const d of POOL_DIRS) {
  const p = path.join(IMG, d);
  if (fs.existsSync(p)) walk(p);
}

console.log(`磁盘上有、manifest 未收录：${rows.length} 张`);
for (const r of rows.sort()) {
  const flags = [
    usage.has(r) ? "页面在用" : "页面未用",
    cooling.has(r) ? "新闻用过(冷却)" : "",
    isRetired(r) ? "已停用" : "",
  ].filter(Boolean).join(" / ");
  console.log(`  ${r.padEnd(40)} ${flags}`);
}

const usable = rows.filter((r) => !usage.has(r) && !cooling.has(r) && !isRetired(r));
console.log(`\n其中"页面未用 + 新闻未用 + 未停用"、补进 manifest 后立刻可用：${usable.length} 张`);
for (const r of usable) console.log("  " + r);
