/** 多语言页面目检截图（开发用）。node tools/shots_lang.mjs */
import fs from "node:fs";
import path from "node:path";
import { launchEdge, setViewport, sleep } from "./cdp-edge.mjs";

const OUT = "_预览截图";
const BASE = "http://localhost:5173";
const DESK = { width: 1440, height: 900, dpr: 1, mobile: false };
const MOB = { width: 390, height: 844, dpr: 2, mobile: true };
const SHOTS = [
  ["tr-01-首页-语言菜单", "/tr/index.html", DESK, "openTop"],
  ["ru-01-首页-语言菜单", "/ru/index.html", DESK, "openTop"],
  ["ru-02-首页-顶栏修复", "/ru/index.html", DESK, "none"],
  ["en-02-首页-对照", "/index.html", DESK, "none"],
  ["tr-03-页脚-语言菜单", "/tr/contact.html", DESK, "openFooter"],
  ["ru-04-手机-抽屉", "/ru/index.html", MOB, "drawer"],
  ["ru-05-手机-页脚语言菜单", "/ru/contact.html", MOB, "openFooter"],
  ["tr-06-产品页", "/tr/product-pump-valve-parts.html", DESK, "none"],
  ["tr-07-新闻列表", "/tr/news.html", DESK, "none"],
  ["tr-08-新闻详情", "/tr/news-dokum-kalite-dosyasi.html", DESK, "none"],
  ["ru-09-新闻列表", "/ru/news.html", DESK, "none"],
  ["ru-10-新闻详情", "/ru/news-logistika-kitaj-rossija.html", DESK, "none"],
  ["en-11-新闻列表-对照", "/news.html", DESK, "none"],
];

fs.mkdirSync(OUT, { recursive: true });
const { cdp, close } = await launchEdge({ port: 9439 });
try {
  for (const [name, url, viewport, mode] of SHOTS) {
    await setViewport(cdp, viewport);
    await cdp.goto(BASE + url, { settle: 700 });
    if (mode === "openTop") {
      await cdp.eval(`(() => { const d = document.querySelector('.topbar .langmenu'); if (d) d.open = true; })()`);
    } else if (mode === "openFooter") {
      await cdp.eval(`(() => { const f = document.querySelector('.footer__bottom-links .langmenu'); if (f) { f.open = true; } window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }); })()`);
    } else if (mode === "drawer") {
      await cdp.eval(`(() => { const b = document.querySelector('[data-drawer-open], .burger, .header__burger'); if (b) b.click(); const t = document.querySelector('[data-drawer-open]'); if (t) t.click(); })()`);
    }
    await sleep(450);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 82, fromSurface: true });
    fs.writeFileSync(path.join(OUT, `${name}.jpg`), Buffer.from(data, "base64"));
    console.log("截屏", name);
  }
} finally {
  close();
}
