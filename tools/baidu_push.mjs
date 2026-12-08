/**
 * 百度主动推送（普通收录 API）：把 URL 直接推给百度搜索资源平台，不必等爬虫自然发现。
 * 国内 AI（文心一言/百度 AI 搜索）的检索源就是百度索引，所以「百度能收录」是国内可见度的第一道门。
 *
 * 前置条件（缺一不可）：
 *   1. 已在 https://ziyuan.baidu.com 完成站点验证（首页 meta 或验证文件）；
 *   2. 在「普通收录 → API 提交」里拿到 token（形如 32 位 hex）；
 *   3. token 写进环境变量 BAIDU_TOKEN，或写进 tools/baidu-token.txt（已被 .gitignore 忽略）。
 *
 * 用法：
 *   node tools/baidu_push.mjs --dry-run        # 只打印要推送的 URL
 *   node tools/baidu_push.mjs                  # 推送 lastmod 是今天的 URL（增量）
 *   node tools/baidu_push.mjs --all            # 推送 sitemap 全部 URL（首次建站/大改后）
 *   node tools/baidu_push.mjs --urls a.html,b.html
 *
 * 注意：百度配额按站点等级发放（新站通常每天 10~100 条），超配额会返回 error=over quota。
 * 推送成功 ≠ 收录；收录还要看抓取与质量评估，一般 1~4 周。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.czfamed.com";
const ENDPOINT = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(SITE)}&token=`;
const LOG = path.join(ROOT, "tools", "baidu-push-log.txt");

function readToken() {
  if (process.env.BAIDU_TOKEN) return process.env.BAIDU_TOKEN.trim();
  const f = path.join(ROOT, "tools", "baidu-token.txt");
  if (fs.existsSync(f)) return fs.readFileSync(f, "utf8").trim();
  return "";
}

const args = process.argv.slice(2);
const all = args.includes("--all");
const dryRun = args.includes("--dry-run");
const urlsFlag = args.indexOf("--urls");
const explicit = urlsFlag >= 0 ? args[urlsFlag + 1].split(",").map((s) => s.trim()).filter(Boolean) : null;

const token = readToken();
if (!token && !dryRun) {
  console.error("缺少百度 token：设置环境变量 BAIDU_TOKEN，或写入 tools/baidu-token.txt");
  process.exit(1);
}

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const today = new Date().toISOString().slice(0, 10);
const urls = [];
const re = /<url>([\s\S]*?)<\/url>/g;
let m;
while ((m = re.exec(xml))) {
  const block = m[1];
  const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const lastmod = (block.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "";
  if (!loc || !loc.startsWith(SITE)) continue;
  if (explicit) {
    if (explicit.some((e) => loc.endsWith(e))) urls.push(loc);
  } else if (all || !lastmod || lastmod === today) {
    urls.push(loc);
  }
}

if (!urls.length) {
  console.log("没有需要推送的 URL（lastmod 无今天日期，且未指定 --all/--urls）");
  process.exit(0);
}
console.log(`待推送 ${urls.length} 个 URL`);
urls.slice(0, 5).forEach((u) => console.log("  " + u));
if (urls.length > 5) console.log(`  …其余 ${urls.length - 5} 条`);

if (dryRun) process.exit(0);

/* 单次最多 1000 条，按百度文档分批 */
for (let i = 0; i < urls.length; i += 1000) {
  const batch = urls.slice(i, i + 1000);
  const res = await fetch(ENDPOINT + token, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: batch.join("\n"),
  });
  const text = await res.text().catch(() => "");
  let parsed = {};
  try { parsed = JSON.parse(text); } catch { /* 非 JSON 原样记录 */ }
  console.log(`HTTP ${res.status} ${res.statusText} ${text.slice(0, 300)}`);
  fs.appendFileSync(
    LOG,
    `${new Date().toISOString()} status=${res.status} urls=${batch.length} success=${parsed.success ?? "?"} remain=${parsed.remain ?? "?"}\n`,
    "utf8"
  );
  if (!res.ok || parsed.error) process.exitCode = 2;
}
