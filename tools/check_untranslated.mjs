import fs from "node:fs";
import path from "node:path";

/* 找出 <lang>/ 页面里与英文页面逐字相同的文本（疑似漏译）。
   用法：node tools/check_untranslated.mjs [tr] [ru] ...；不带参数时检查 tr 与 ru。 */

const LANGS = process.argv.slice(2).length ? process.argv.slice(2) : ["tr", "ru"];

const ALLOW = [
  /^FAMED$/i, /^FAMED Group/, /WhatsApp/, /^English$/, /中文$/, /^Türkçe$/, /^Русский$/,
  /^ISO\b/, /^GB\/T/, /^IATF/, /^OEM$/, /^ODM$/, /^CNC$/, /^CAD$/, /^ADI$/, /^MOQ$/,
  /^[\d\s.,%×±→°\-–—/()A-Z]+$/, /@/, /^https?:/, /^\+?[\d\s()-]{7,}$/, /\.(html|pdf|jpg|webp|png)$/i,
  /^[A-Z]{2,}(\s?[-/]\s?[A-Z0-9]{2,})*$/, /^[A-Z]{2,}\d/, /^\d+[A-Z]/, /Co\., Ltd\./,
  /^WCI\b/,
];

function textLines(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "\n")
    .replace(/<style[\s\S]*?<\/style>/gi, "\n")
    .replace(/<[^>]+>/g, "\n")
    .split("\n")
    .map((s) => s.replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 2);
}

let failed = false;
for (const LANG of LANGS) {
  const files = fs.readdirSync(LANG).filter((f) => f.endsWith(".html")).sort();
  let total = 0;
  for (const f of files) {
    /* 语种专属稿没有英文对照页，跳过（这些页面本就是单语内容） */
    if (!fs.existsSync(f)) continue;
    const en = new Set(textLines(fs.readFileSync(f, "utf8")));
    const page = textLines(fs.readFileSync(path.join(LANG, f), "utf8"));
    const leaks = page.filter((s) => en.has(s) && /[A-Za-z]{4}/.test(s) && s.split(/\s+/).length >= 2 && !ALLOW.some((r) => r.test(s)));
    if (leaks.length) {
      console.log(`\n${LANG}/${f}`);
      for (const s of [...new Set(leaks)].slice(0, 6)) console.log("  " + s.slice(0, 140));
      total += leaks.length;
    }
  }
  console.log(`\n${LANG}: 共 ${total} 处疑似漏译`);
  if (total) failed = true;
}
process.exit(failed ? 1 : 0);
