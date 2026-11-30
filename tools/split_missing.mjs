import fs from "node:fs";
import path from "node:path";

const src = JSON.parse(fs.readFileSync("tools/locales/_missing.tr.json", "utf8"));
if (new Set(src).size !== src.length) throw new Error("duplicate keys");

/* 稳定顺序：短条目优先（导航/按钮/标题），长段落排后面，便于分批时把长文均匀摊开 */
const strings = [...src].sort((a, b) => a.length - b.length || a.localeCompare(b));
fs.writeFileSync("tools/locales/source.json", JSON.stringify(strings, null, 2) + "\n", "utf8");

const BATCHES = 8;
const total = strings.reduce((n, s) => n + s.length, 0);
const target = total / BATCHES;

const batches = Array.from({ length: BATCHES }, () => []);
let bi = 0;
let acc = 0;
strings.forEach((s, i) => {
  // 贪心装填：当前批达到目标且还有剩余批次，就换下一批
  if (acc > target && bi < BATCHES - 1) { bi++; acc = 0; }
  batches[bi].push({ i, en: s });
  acc += s.length;
});

const dir = path.join("tools", "locales", "parts");
fs.mkdirSync(dir, { recursive: true });
batches.forEach((b, n) => {
  const name = String(n + 1).padStart(2, "0");
  fs.writeFileSync(path.join(dir, `batch-${name}.json`), JSON.stringify(b, null, 2) + "\n", "utf8");
  const chars = b.reduce((x, e) => x + e.en.length, 0);
  console.log(`batch-${name}: ${b.length} 条, ${chars} 字符, 索引 ${b[0].i}–${b[b.length - 1].i}`);
});

const suspicious = strings.filter((s) => /[<>]|\n|\t|"/.test(s));
console.log(`\n含尖括号/换行/制表/直引号的条目：${suspicious.length}`);
for (const s of suspicious.slice(0, 20)) console.log("  " + JSON.stringify(s).slice(0, 140));
