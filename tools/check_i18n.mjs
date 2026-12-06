/** 四语全站结构自查。
 *
 * 普通页面四语齐发，hreflang 声明 en/zh-Hans/tr/ru + x-default；
 * 语种专属新闻稿只在一个语种生成，页面用 <html data-langs="tr"> 声明实际语种，
 * hreflang 只声明这些语种，语言菜单里其余语种回落到各自的新闻列表。 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES = [
  { key: "en", dir: "", hreflang: "en", og: "en_US" },
  { key: "zh", dir: "zh", hreflang: "zh-Hans", og: "zh_CN" },
  { key: "tr", dir: "tr", hreflang: "tr", og: "tr_TR" },
  { key: "ru", dir: "ru", hreflang: "ru", og: "ru_RU" },
];
const BY_KEY = Object.fromEntries(LOCALES.map((l) => [l.key, l]));

const errs = [];
for (const loc of LOCALES) {
  const base = path.join(ROOT, loc.dir);
  const files = fs.readdirSync(base).filter((f) => f.endsWith(".html")).sort();
  for (const name of files) {
    const file = path.join(base, name);
    const html = fs.readFileSync(file, "utf8");
    const tag = `${loc.key}/${name}`;

    const altsMatch = html.match(/<html lang="[^"]*"(?: data-langs="([^"]*)")?/);
    const alts = altsMatch && altsMatch[1] ? altsMatch[1].split(",") : LOCALES.map((l) => l.key);

    if (!html.includes(`<html lang="${loc.key === "zh" ? "zh-CN" : loc.key}"`)) errs.push(`${tag}: html lang`);
    if (!html.includes(`property="og:locale" content="${loc.og}"`)) errs.push(`${tag}: og:locale`);

    const codes = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]);
    const wantCodes = [...alts.map((k) => BY_KEY[k].hreflang), "x-default"];
    for (const want of wantCodes) if (!codes.includes(want)) errs.push(`${tag}: hreflang ${want}`);
    for (const code of new Set(codes)) if (!wantCodes.includes(code)) errs.push(`${tag}: 多余 hreflang ${code}`);

    const canon = html.match(/rel="canonical" href="([^"]+)"/);
    /* 首页的 canonical 是目录形式（/ 或 /zh/），其余页面是具体文件名 */
    const canonTail = name === "index.html" ? "/" + (loc.dir ? loc.dir + "/" : "") : "/" + (loc.dir ? loc.dir + "/" : "") + name;
    if (!canon || !canon[1].endsWith(canonTail)) errs.push(`${tag}: canonical ${canon && canon[1]}`);

    const menu = html.match(/<ul class="langmenu__list">([\s\S]*?)<\/ul>/);
    if (!menu) { errs.push(`${tag}: 无语言菜单`); continue; }
    const links = [...menu[1].matchAll(/href="([^"]+)" hreflang="([^"]+)"/g)];
    if (links.length !== 4) errs.push(`${tag}: 菜单链接 ${links.length}`);

    for (const target of LOCALES) {
      const href = links.find(([, , hl]) => hl === target.hreflang);
      if (!href) { errs.push(`${tag}: 菜单缺 ${target.key}`); continue; }
      const expected = alts.includes(target.key) ? name : "news.html";
      const expectedPath = path.join(ROOT, target.dir, expected);
      /* 首页链接是目录形式（./、../zh/），解析到目录后补 index.html 再比 */
      let resolved = path.resolve(path.dirname(file), href[1].split("#")[0].split("?")[0]);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) resolved = path.join(resolved, "index.html");
      if (!fs.existsSync(resolved)) errs.push(`${tag}: 菜单指向缺失 ${href[1]}`);
      if (path.resolve(expectedPath) !== resolved) errs.push(`${tag}: 菜单 ${target.key} 应为 ${expected}，实际 ${href[1]}`);
    }
  }
}
console.log(errs.length ? `问题 ${errs.length}：\n` + errs.slice(0, 30).join("\n") : "四语全站结构自查通过");
