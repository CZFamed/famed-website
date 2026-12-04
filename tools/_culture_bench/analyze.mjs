/** 汇总 tools/_culture_bench/batch-*.json → tools/_culture_bench/learning.md */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const files = fs.readdirSync(DIR).filter((f) => /^batch-\d+\.json$/.test(f)).sort();
const rows = [];
for (const f of files) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
  } catch (e) {
    console.error("BAD JSON", f, e.message);
    continue;
  }
  if (!Array.isArray(data)) continue;
  for (const r of data) if (r && r.name) rows.push({ ...r, _batch: f });
}

const ok = rows.filter((r) => r.hasCulturePage !== false);
const pct = (n, d = ok.length) => (d ? Math.round((n / d) * 100) + "%" : "0%");
const uniq = (a) => [...new Set(a)];
const counter = (list) => {
  const m = new Map();
  for (const x of list) m.set(x, (m.get(x) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};

const LAYERS = [
  "使命", "愿景", "价值观", "企业精神", "作风", "行为准则",
  "子文化", "口号", "干部标准", "符号", "故事", "历史",
];
const layerCount = LAYERS.map((L) => {
  const n = ok.filter((r) => (r.layers || []).some((x) => String(x).includes(L))).length;
  return { L, n, p: pct(n) };
});

const isCN = (r) => {
  const c = String(r.country || "").trim();
  if (c) return /中国|China|CN/.test(c);
  return /[\u4e00-\u9fa5]/.test(String(r.name || "")) && !String(r.nameEn || "").trim();
};
const cn = ok.filter(isCN);
const foreign = ok.filter((r) => !isCN(r));

const stats = (set) => ({
  n: set.length,
  layers: LAYERS.map((L) => ({ L, p: pct(set.filter((r) => (r.layers || []).some((x) => String(x).includes(L))).length, set.length) })),
  firstPerson: pct(set.filter((r) => r.firstPerson).length, set.length),
  negative: pct(set.filter((r) => r.negative).length, set.length),
  quantified: pct(set.filter((r) => r.quantified).length, set.length),
  enVersion: pct(set.filter((r) => r.enVersion).length, set.length),
  avgValues: (set.reduce((s, r) => s + (Number(r.valueCount) || 0), 0) / (set.length || 1)).toFixed(1),
});

const styles = counter(ok.flatMap((r) => String(r.style || "").split(/[、，,;；/]/).map((s) => s.trim()).filter(Boolean)));
const byCountry = counter(ok.map((r) => String(r.country || "?").trim() || "?"));
const notes = counter(ok.flatMap((r) => String(r.note || "").split(/[。；;]/).map((s) => s.trim()).filter((s) => s.length > 4)));

const lines = [];
lines.push(`# 企业文化页面调研（${rows.length} 家，有效 ${ok.length} 家）`);
lines.push("");
lines.push(`批次文件：${files.join("、") || "（无）"}`);
lines.push("");
lines.push("## 1. 层级覆盖率");
lines.push("");
lines.push("| 层级 | 家数 | 占比 |");
lines.push("|---|---|---|");
for (const x of layerCount) lines.push(`| ${x.L} | ${x.n} | ${x.p} |`);
lines.push("");
lines.push("## 2. 文本特征");
lines.push("");
lines.push("| 特征 | 全体 | 中国公司 | 海外公司 |");
lines.push("|---|---|---|---|");
const A = stats(ok), C = stats(cn), F = stats(foreign);
for (const k of ["firstPerson", "negative", "quantified", "enVersion"]) {
  const label = { firstPerson: "第一人称", negative: "有「我们不…」反面条款", quantified: "含量化指标", enVersion: "有英文版" }[k];
  lines.push(`| ${label} | ${A[k]} | ${C[k]} | ${F[k]} |`);
}
lines.push(`| 价值观平均条数 | ${A.avgValues} | ${C.avgValues} | ${F.avgValues} |`);
lines.push(`| 样本数 | ${A.n} | ${C.n} | ${F.n} |`);
lines.push("");
lines.push("## 3. 中国 vs 海外：层级覆盖率");
lines.push("");
lines.push("| 层级 | 中国 | 海外 |");
lines.push("|---|---|---|");
for (let i = 0; i < LAYERS.length; i++) lines.push(`| ${LAYERS[i]} | ${C.layers[i].p} | ${F.layers[i].p} |`);
lines.push("");
lines.push("## 4. 语体分布（关键词计数）");
lines.push("");
lines.push(styles.slice(0, 24).map(([k, v]) => `- ${k}：${v}`).join("\n") || "-");
lines.push("");
lines.push("## 5. 国家/地区分布");
lines.push("");
lines.push(byCountry.map(([k, v]) => `- ${k}：${v}`).join("\n"));
lines.push("");
lines.push("## 6. 常见做法（note 关键词）");
lines.push("");
lines.push(notes.slice(0, 30).map(([k, v]) => `- ${k}（${v}）`).join("\n") || "-");
lines.push("");
lines.push("## 7. 原文摘录（每层挑 3 条样例）");
lines.push("");
for (const L of ["使命", "愿景", "价值观", "企业精神", "作风", "子文化", "故事"]) {
  const samples = ok
    .filter((r) => (r.layers || []).some((x) => String(x).includes(L)))
    .flatMap((r) => (r.quotes || []).map((q) => ({ company: r.name, text: q.text, url: q.url })))
    .filter((q) => q.text && q.text.length >= 6)
    .slice(0, 3);
  lines.push(`### ${L}`);
  if (!samples.length) lines.push("- （无）");
  for (const s of samples) lines.push(`- **${s.company}**：${s.text}`);
  lines.push("");
}
lines.push("## 8. 明细表");
lines.push("");
lines.push("| # | 公司 | 国家 | 行业 | 层级 | 价值观条数 | 语体 | EN | URL |");
lines.push("|---|---|---|---|---|---|---|---|---|");
ok.forEach((r, i) => {
  const url = (r.url || "").replace(/\|/g, "/");
  lines.push(`| ${i + 1} | ${r.name} | ${r.country || ""} | ${r.industry || ""} | ${(r.layers || []).join("·")} | ${r.valueCount || 0} | ${r.style || ""} | ${r.enVersion ? "Y" : ""} | ${url} |`);
});
const out = path.join(DIR, "learning.md");
fs.writeFileSync(out, lines.join("\n"), "utf8");
console.log(`rows=${rows.length} ok=${ok.length} cn=${cn.length} foreign=${foreign.length}`);
console.log("written", out);
