import fs from "node:fs";
const target = "assets/img/news/CREDITS.json";
const draftPath = "D:/agent开发/菲美得/菲美得产品图片/网络图片/2026-12-14/CREDITS-draft.json";
const cur = JSON.parse(fs.readFileSync(target, "utf8"));
const draft = JSON.parse(fs.readFileSync(draftPath, "utf8"));
const have = new Set(cur.items.map((i) => i.slug));
const add = draft
  .filter((d) => !have.has(d.slug))
  .map((d) => ({
    img: `news/news-${d.slug}`,
    slug: d.slug,
    page: d.url,
    author: d.author,
    desc: d.desc,
    source: d.source,
    license: d.license,
    note: d.note,
  }));
cur.items = cur.items.concat(add);
cur.downloaded = "2026-12-14";
fs.writeFileSync(target, JSON.stringify(cur, null, 2) + "\n", "utf8");
console.log("added", add.length, "items; total", cur.items.length);
