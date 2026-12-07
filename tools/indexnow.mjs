/**
 * IndexNow 提交：把 sitemap.xml 里的 URL 提交给 api.indexnow.org（Bing / Yandex /
 * Seznam / Naver 共用）。只提交"这次构建 lastmod 是今天"的 URL，避免把整站反复重提交。
 *
 * 前置条件（缺一不可）：
 *   1. 站根能访问到 https://www.czfamed.com/<key>.txt，内容就是 key；
 *   2. key 文件已经上线（先发布，再提交）。
 *
 * 用法：
 *   node tools/indexnow.mjs --dry-run          # 只打印要提交的 URL，不联网
 *   node tools/indexnow.mjs                    # 提交 lastmod 是今天的 URL
 *   node tools/indexnow.mjs --all              # 强制提交 sitemap 全部 URL
 *   node tools/indexnow.mjs --urls a.html,b.html
 *
 * 返回 200/202 表示接受；403 表示 key 校验失败；422 表示 URL/host 不匹配。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "www.czfamed.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const all = args.includes("--all");
const dryRun = args.includes("--dry-run");
const urlsFlag = args.indexOf("--urls");
const explicit = urlsFlag >= 0 ? args[urlsFlag + 1].split(",").map((s) => s.trim()).filter(Boolean) : null;

const key = fs.readFileSync(path.join(ROOT, "tools", "indexnow-key.txt"), "utf8").trim();
if (!/^[0-9a-f]{32}$/.test(key)) {
  console.error("tools/indexnow-key.txt 缺失或格式不对（应为 32 位小写 hex）");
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
  if (!loc || !loc.includes(HOST)) continue;
  if (explicit) {
    if (explicit.some((e) => loc.endsWith(e))) urls.push(loc);
  } else if (all || !lastmod || lastmod === today) {
    urls.push(loc);
  }
}

if (!urls.length) {
  console.log("没有需要提交的 URL（lastmod 无今天日期，且未指定 --all/--urls）");
  process.exit(0);
}
console.log(`待提交 ${urls.length} 个 URL`);
urls.slice(0, 5).forEach((u) => console.log("  " + u));
if (urls.length > 5) console.log(`  …其余 ${urls.length - 5} 条`);

if (dryRun) process.exit(0);

const body = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList: urls,
};

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
const text = await res.text().catch(() => "");
console.log(`HTTP ${res.status} ${res.statusText} ${text.slice(0, 300)}`);
/* 记录一次提交，方便后续对照收录变化 */
fs.appendFileSync(
  path.join(ROOT, "tools", "indexnow-log.txt"),
  `${new Date().toISOString()} status=${res.status} urls=${urls.length}\n`,
  "utf8"
);
if (![200, 202].includes(res.status)) process.exit(2);
