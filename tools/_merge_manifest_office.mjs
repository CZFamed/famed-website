/* 一次性修复：把 2026-11-16 被覆盖掉的单条 manifest 记录（scene/office-building）
   合回从 git 恢复的完整清单里。合并后删除本脚本。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "assets", "img", "manifest.json");
const BROKEN = process.env.TEMP
  ? path.join(process.env.TEMP, "manifest-broken-20261207.json")
  : null;

const full = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const seen = new Set(full.items.map((i) => i.out));

let added = 0;
if (BROKEN && fs.existsSync(BROKEN)) {
  const broken = JSON.parse(fs.readFileSync(BROKEN, "utf8"));
  for (const it of broken.items || []) {
    if (seen.has(it.out)) continue;
    const files = (it.files || []).flat();
    const ok = files.length > 0 && files.every((f) => fs.existsSync(path.join(ROOT, "assets", "img", f)));
    if (!ok) {
      console.log(`跳过（文件不全）：${it.out}`);
      continue;
    }
    full.items.push(it);
    seen.add(it.out);
    added += 1;
    console.log(`补回：${it.out}`);
  }
}

full.items.sort((a, b) => a.out.localeCompare(b.out));
if (added) {
  full.note = (full.note ? full.note + " " : "") + `2026-12-07 补回 ${added} 条（原清单被单条覆盖）。`;
  fs.writeFileSync(MANIFEST, JSON.stringify(full, null, 1) + "\n", "utf8");
}
console.log(`items 合计 ${full.items.length}（本次补回 ${added} 条）`);
