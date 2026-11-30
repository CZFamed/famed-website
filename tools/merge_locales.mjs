import fs from "node:fs";
import path from "node:path";

/* 合并 tools/locales/parts/<lang>-NN.jsonl → tools/locales/<lang>.json
   校验：每批行数/索引齐全、译文非空、无多余空白；输出以英文原文为键。 */

const LANGS = ["tr", "ru"];
const source = JSON.parse(fs.readFileSync("tools/locales/source.json", "utf8"));
const partsDir = path.join("tools", "locales", "parts");
const errors = [];

function readJsonl(file) {
  const text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const rows = [];
  for (const [n, line] of text.split(/\r?\n/).entries()) {
    const s = line.trim();
    if (!s) continue;
    let obj;
    try { obj = JSON.parse(s); } catch { errors.push(`${path.basename(file)}:${n + 1} JSON 解析失败`); continue; }
    if (!Number.isInteger(obj.i) || typeof obj.t !== "string") { errors.push(`${path.basename(file)}:${n + 1} 结构异常`); continue; }
    rows.push(obj);
  }
  return rows;
}

for (const lang of LANGS) {
  const files = fs.readdirSync(partsDir).filter((f) => f.startsWith(`${lang}-`) && f.endsWith(".jsonl")).sort();
  if (!files.length) { console.log(`${lang}: 尚未产生任何分片`); continue; }
  const collected = new Map();
  for (const f of files) {
    for (const row of readJsonl(path.join(partsDir, f))) {
      if (collected.has(row.i)) errors.push(`${lang}: 索引 ${row.i} 重复（${f}）`);
      collected.set(row.i, row.t.trim());
    }
  }
  const missing = source.map((_, i) => i).filter((i) => !collected.has(i));
  if (missing.length) errors.push(`${lang}: 缺 ${missing.length} 条（索引 ${missing.slice(0, 12).join(",")}…）`);

  const out = {};
  for (let i = 0; i < source.length; i++) {
    const t = collected.get(i);
    if (!t) continue;
    if (/\s{2,}/.test(t)) errors.push(`${lang}[${i}] 含连续空格：${t.slice(0, 60)}`);
    if (/[<>]/.test(t)) errors.push(`${lang}[${i}] 含尖括号：${t.slice(0, 60)}`);
    out[source[i]] = t;
  }

  if (!missing.length) {
    fs.writeFileSync(path.join("tools", "locales", `${lang}.json`), JSON.stringify(out, null, 2) + "\n", "utf8");
    const same = Object.entries(out).filter(([k, v]) => k === v).length;
    console.log(`${lang}: 已合并 ${Object.keys(out).length} 条 → tools/locales/${lang}.json（与英文相同 ${same} 条）`);
  } else {
    console.log(`${lang}: 暂不输出（缺 ${missing.length} 条）`);
  }
}

if (errors.length) {
  console.log(`\n发现 ${errors.length} 个问题：`);
  for (const e of errors.slice(0, 40)) console.log("  - " + e);
  process.exit(1);
}
