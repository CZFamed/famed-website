/** 四语全站结构自查（一次性）。 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const langs = [["en", "", "en", "en_US"], ["zh", "zh", "zh-Hans", "zh_CN"], ["tr", "tr", "tr", "tr_TR"], ["ru", "ru", "ru", "ru_RU"]];
const errs = [];
for (const [key, dir, hre, og] of langs) {
  const base = path.join(ROOT, dir);
  const files = fs.readdirSync(base).filter((f) => f.endsWith(".html")).sort();
  for (const name of files) {
    const file = path.join(base, name);
    const html = fs.readFileSync(file, "utf8");
    const tag = `${key}/${name}`;
    if (!html.includes(`<html lang="${key === "zh" ? "zh-CN" : key}"`)) errs.push(`${tag}: html lang`);
    if (!html.includes(`property="og:locale" content="${og}"`)) errs.push(`${tag}: og:locale`);
    const codes = [...html.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]);
    for (const want of ["en", "zh-Hans", "tr", "ru", "x-default"]) if (!codes.includes(want)) errs.push(`${tag}: hreflang ${want}`);
    const canon = html.match(/rel="canonical" href="([^"]+)"/);
    if (!canon || !canon[1].endsWith("/" + (dir ? dir + "/" : "") + name)) errs.push(`${tag}: canonical ${canon && canon[1]}`);
    const menu = html.match(/<ul class="langmenu__list">([\s\S]*?)<\/ul>/);
    if (!menu) { errs.push(`${tag}: 无语言菜单`); continue; }
    const links = [...menu[1].matchAll(/href="([^"]+)" hreflang="([^"]+)"/g)];
    if (links.length !== 4) errs.push(`${tag}: 菜单链接 ${links.length}`);
    for (const [, href, hl] of links) {
      const target = path.resolve(path.dirname(file), href.split("#")[0].split("?")[0]);
      if (!fs.existsSync(target)) errs.push(`${tag}: 菜单指向缺失 ${href}`);
      const rel = path.relative(ROOT, target).split(path.sep)[0];
      const expectHl = rel === "zh" ? "zh-Hans" : rel === "tr" || rel === "ru" ? rel : "en";
      if (hl !== expectHl) errs.push(`${tag}: 菜单 hreflang ${href} ${hl} 应为 ${expectHl}`);
    }
  }
}
console.log(errs.length ? `问题 ${errs.length}：\n` + errs.slice(0, 30).join("\n") : "四语全站结构自查通过");
