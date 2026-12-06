/**
 * SEO 结构回归检查：生成站点后跑一次，盯住「生成器改了、别的地方忘同步」这类问题。
 *
 * 检查项：
 * 1) sitemap.xml 的 <loc> / hreflang alternate 是否与磁盘上的页面一一对应，
 *    以及每个页面（404 除外）是否都进了 sitemap
 * 2) 每页 JSON-LD 是否可解析、是否都带 Organization
 * 3) 有可见面包屑的页面是否同时输出 BreadcrumbList
 * 4) 404.html 是否 noindex
 * 5) 站内链接不应再出现 index.html 形式的首页链接（统一走目录形式）
 *
 * 用法：node tools/check_seo.mjs   （有问题时退出码 1 并逐条列出）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOMAIN = "https://www.czfamed.com";

/** 显示宽度：CJK / 全角按 2 计，与生成器的 dwidth 保持一致 */
const dwidth = (s) =>
  Array.from(String(s)).reduce(
    (n, ch) => n + (/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE6F\uFF00-\uFF60\uFFE0-\uFFE6]/.test(ch) ? 2 : 1),
    0
  );
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const langs = [
  ["en", ""],
  ["zh", "zh"],
  ["tr", "tr"],
  ["ru", "ru"],
];

const problems = [];
const htmlFiles = [];
for (const [key, dir] of langs) {
  const d = path.join(ROOT, dir);
  for (const f of fs.readdirSync(d)) if (f.endsWith(".html")) htmlFiles.push({ key, dir, file: f, rel: dir ? `${dir}/${f}` : f });
}

const pages = new Map(htmlFiles.map((p) => [p.rel, p]));

/* --- 1. sitemap --- */
const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const urlBlocks = sm.split("<url>").slice(1);
console.log(`sitemap：${urlBlocks.length} 个 <url>`);
const seen = new Set();
for (const b of urlBlocks) {
  const loc = (b.match(/<loc>(.*?)<\/loc>/) || [])[1];
  const alts = [...b.matchAll(/<xhtml:link rel="alternate" hreflang="(.*?)" href="(.*?)"\/>/g)].map((m) => [m[1], m[2]]);
  if (!loc) problems.push("sitemap 有 <url> 缺 <loc>");
  if (seen.has(loc)) problems.push(`sitemap 重复 URL：${loc}`);
  seen.add(loc);
  if (!alts.length) problems.push(`sitemap 缺 hreflang：${loc}`);
  for (const [, href] of alts) {
    const rel = href.replace(DOMAIN + "/", "");
    const fileRel = rel === "" ? "index.html" : rel.endsWith("/") ? `${rel}index.html` : rel;
    if (!pages.has(fileRel)) problems.push(`sitemap alternate 指向不存在的页面：${href}`);
  }
  /* loc 自身必须存在 */
  const rel = loc.replace(DOMAIN + "/", "");
  const fileRel = rel === "" ? "index.html" : rel.endsWith("/") ? `${rel}index.html` : rel;
  if (!pages.has(fileRel)) problems.push(`sitemap loc 指向不存在的页面：${loc}`);
}

/* 反向：每个 html 页面都应在 sitemap 里（404 除外） */
for (const p of htmlFiles) {
  if (p.file === "404.html") continue;
  const url = `${DOMAIN}/${p.dir ? p.dir + "/" : ""}${p.file === "index.html" ? "" : p.file}`;
  if (!seen.has(url)) problems.push(`页面未进 sitemap：${url}`);
}

/* --- 2/3/4/5. 逐页 --- */
let ldOk = 0;
let crumbPages = 0;
let noindexPages = 0;
let titleW = 0;
let descW = 0;
for (const p of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, p.rel), "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = [];
  for (const raw of blocks) {
    let v;
    try {
      v = JSON.parse(raw);
    } catch (e) {
      problems.push(`${p.rel} JSON-LD 解析失败：${e.message}`);
      continue;
    }
    for (const node of Array.isArray(v) ? v : [v]) types.push(node["@type"]);
  }
  ldOk++;
  const flat = types.flat();
  if (!flat.includes("Organization")) problems.push(`${p.rel} 缺 Organization`);
  if (html.includes('class="crumbs"') && !flat.includes("BreadcrumbList")) problems.push(`${p.rel} 有可见面包屑但没有 BreadcrumbList`);
  if (flat.includes("BreadcrumbList")) crumbPages++;
  if (/name="robots" content="noindex/.test(html)) noindexPages++;
  if (p.file === "404.html" && !/noindex/.test(html)) problems.push(`${p.rel} 缺 noindex`);

  /* 首页链接不应再写成 index.html */
  const badIdx = [...html.matchAll(/href="(\.\.\/)?(zh\/|tr\/|ru\/)?index\.html/g)];
  if (badIdx.length) problems.push(`${p.rel} 仍有 ${badIdx.length} 处 index.html 链接`);

  /* 搜索结果里的显示宽度：title ≤60、description ≤158（CJK 按 2 计） */
  const t = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
  const d = decode(html.match(/name="description" content="([\s\S]*?)"/)?.[1] || "");
  if (dwidth(t) > 60) {
    titleW++;
    problems.push(`${p.rel} title 超 60 宽（${dwidth(t)}）：${t}`);
  }
  if (dwidth(d) > 158) {
    descW++;
    problems.push(`${p.rel} description 超 158 宽（${dwidth(d)}）：${d}`);
  }
}

console.log(
  `页面：${htmlFiles.length} · JSON-LD 可解析 ${ldOk} · 带 BreadcrumbList ${crumbPages} · ` +
    `noindex ${noindexPages} · 标题超宽 ${titleW} · 描述超宽 ${descW}`
);
console.log(problems.length ? `\n问题 ${problems.length} 条：\n - ${problems.join("\n - ")}` : "\n全部通过");
process.exit(problems.length ? 1 : 0);
