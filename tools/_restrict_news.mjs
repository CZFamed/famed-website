import fs from "node:fs";
const p = "tools/news.mjs";
let s = fs.readFileSync(p, "utf8");
const slugs = ["us-rebar-duties-bulgaria-egypt-vietnam", "specialised-sme", "high-tech-enterprise"];
for (const slug of slugs) {
  const key = `slug: "${slug}",`;
  if (!s.includes(key)) {
    console.log("missing", slug);
    continue;
  }
  s = s.replace(key, `${key}\n    langs: ["en", "zh"],`);
}
fs.writeFileSync(p, s);
console.log("done");
