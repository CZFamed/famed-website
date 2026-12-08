/**
 * 静态站点生成器。
 * 英文页输出到站点根目录，中文页输出到 /zh/。
 * 运行：node tools/generate_site.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE, NAV, UI, HOME, ABOUT, CULTURE, CAPABILITIES, QUALITY, APPLICATIONS, CERTIFICATES, FAQ, CONTACT, PRIVACY, GEO } from "./content.mjs";
import { LOCALES, LANGS, LOCALE, DICTS, MISSING, normKey } from "./i18n.mjs";
import { PRODUCTS, CATEGORIES_TITLE, CATEGORIES_LEAD } from "./products.mjs";
import {
  NEWS,
  NEWS_META,
  NEWS_CATEGORIES,
  NEWS_TODAY,
  LIVE_NEWS,
  SCHEDULED_NEWS,
  DRAFT_NEWS,
  publishDate,
  sourcesOf,
} from "./news.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = Object.fromEntries(LOCALES.map((l) => [l.key, l.dir ? path.join(ROOT, l.dir) : ROOT]));

/* 页面最后修改时间清单（tools/lastmod.json）：按渲染结果哈希比对，
   内容没变的页面不刷新日期。sitemap 的 lastmod 因此是"真的变了才变"，
   而不是每次构建全站都变成今天——后者对爬虫是无用噪声。 */
const LASTMOD_FILE = path.join(ROOT, "tools", "lastmod.json");
let lastmodMap = {};
try {
  lastmodMap = JSON.parse(fs.readFileSync(LASTMOD_FILE, "utf8"));
} catch {
  lastmodMap = {};
}
const BUILD_DAY = new Date().toISOString().slice(0, 10);

/* ------------------------------------------------------------------ 工具 */

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** JSON-LD 专用：先 JSON.stringify，再把 `<` 转义为 \u003c，避免正文出现 `</script>` 时逃逸脚本块。 */
const ldSafe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

/* ------------------------------------------------ 搜索结果里的长度收口
 * <title> 超过约 60 个"视觉宽度"、description 超过约 158 个，就会被搜索结果截断。
 * 视觉宽度按字符宽度算：CJK/全角算 2，拉丁字母算 1——中文 30 字≈英文 60 字符。
 * 收口规则先去品牌后缀、再退词边界，尽量不破坏语义；正文与 og: 标签保留完整文案。 */
const dwidth = (s) =>
  Array.from(String(s)).reduce(
    (n, ch) => n + (/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE6F\uFF00-\uFF60\uFFE0-\uFFE6]/.test(ch) ? 2 : 1),
    0
  );

/** 末尾的品牌后缀：" | FAMED Botou Plant"、" — 菲美得"、" | Cangzhou FAMED …" */
const BRAND_TAIL = /\s*(?:[|｜]|—|–)\s*(?:FAMED\b[^|｜—–]*|Cangzhou FAMED[^|｜—–]*|菲美得[^|｜—–]*)\s*$/i;

/** 在词/句边界处截断，并补省略号——宁可看出被截断，也不要留半截词、半个数字或悬空虚词 */
const SEP_CH = /[\s，、；：,;:·]/;
const CONNECTOR_TAIL = /^(.*[^\s])\s+([\p{Ll}\p{Lu}]{1,2})$/u;
const CJK_CH = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/;

function clip(s, max) {
  const chars = Array.from(s);
  let w = 0;
  let cut = chars.length;
  let lastSep = -1;
  for (let i = 0; i < chars.length; i++) {
    const cw = dwidth(chars[i]);
    /* 预留 1 个宽度给省略号 */
    if (w + cw > max - 1) {
      cut = i;
      break;
    }
    w += cw;
    if (SEP_CH.test(chars[i])) lastSep = i;
  }
  if (cut === chars.length) return s;
  const at = lastSep > cut * 0.55 ? lastSep : cut;
  let head = chars.slice(0, at).join("").trim().replace(/[，、；：,;:·\s]+$/, "");
  /* 硬截可能劈开单词或 30,000 这样的数字，退回上一个词边界 */
  if (at === cut && lastSep > 0) head = chars.slice(0, lastSep).join("").trim().replace(/[，、；：,;:·\s]+$/, "");
  /* 别让标题停在 and / ve / и 这类一到两字母的虚词上 */
  const m = head.match(CONNECTOR_TAIL);
  if (m && !CJK_CH.test(m[2])) head = m[1];
  if (!head) return chars.slice(0, cut).join("") + "…";
  return /[.!?。！？…]$/.test(head) ? head : head + "…";
}

/** <title> 收口：去品牌后缀 → 去副标题 → 词边界截断 */
function serpTitle(title, max = 60) {
  const s = String(title).replace(/\s+/g, " ").trim();
  if (dwidth(s) <= max) return s;
  const noBrand = s.replace(BRAND_TAIL, "").trim();
  if (noBrand && dwidth(noBrand) <= max) return noBrand;
  const base = noBrand || s;
  const noSub = base.replace(/\s*(?:[|｜]|—|–)\s*[^|｜—–]+$/, "").trim();
  if (noSub && dwidth(noSub) <= max) return noSub;
  return clip(base, max);
}

/** description 收口：优先在句号处收尾；整句太长就退到词/逗号边界加省略号。
 *  句末只认「标点 + 空格或结尾」，避免把 30,000 / Co. 这类写法当成句末。 */
function serpDesc(text, max = 158) {
  const s = String(text).replace(/\s+/g, " ").trim();
  if (dwidth(s) <= max) return s;
  const chars = Array.from(s);
  let w = 0;
  let sentenceEnd = -1;
  let cut = chars.length;
  for (let i = 0; i < chars.length; i++) {
    const cw = dwidth(chars[i]);
    if (w + cw > max - 1) {
      cut = i;
      break;
    }
    w += cw;
    const next = chars[i + 1];
    if (/[.!?。！？]/.test(chars[i]) && (next === undefined || next === " " || CJK_CH.test(chars[i]))) {
      if (w < max) sentenceEnd = i;
    }
  }
  if (sentenceEnd > cut * 0.6) return chars.slice(0, sentenceEnd + 1).join("").trim();
  return clip(s, max);
}

/** 取文案：先取当前语言字段；tr/ru 再查词典（英文原文为键）；都没有则回退英文。
 *  纯字符串也支持（用于生成器里的少量硬编码文案）。 */
function t(o, lang) {
  if (o == null) return "";
  if (typeof o !== "object") {
    const key = normKey(o);
    const dict = DICTS[lang];
    if (dict && key) {
      const hit = dict[key];
      if (hit != null) return hit;
      MISSING[lang]?.add(key);
    }
    return String(o);
  }
  if (o[lang] != null) return o[lang];
  if (typeof o.en === "string") {
    const key = normKey(o.en);
    const dict = DICTS[lang];
    if (dict && key) {
      const hit = dict[key];
      if (hit != null) return hit;
      MISSING[lang]?.add(key);
    }
    return o.en;
  }
  if (o.en != null) return o.en;
  return o.zh ?? "";
}

const pad2 = (n) => String(n).padStart(2, "0");

/** 导航项拍平（一级 + 下拉子项），下拉里可能还带 "products" 这种特殊标记 */
const navLeaves = (n) => (Array.isArray(n.children) ? n.children : [n]);
const NAV_FLAT = NAV.flatMap(navLeaves);

/** 按 id 取导航项（用于 page() 的 active 高亮）；子项也能取到 */
const nav = (id) => {
  const item = NAV_FLAT.find((n) => n.id === id);
  if (!item) throw new Error(`NAV 中没有 id 为 ${id} 的项`);
  return item;
};

/** 使命/愿景：按显式换行和标点断行，让对仗的几句各占一行（中文不在词中间断行） */
const stacked = (text) => {
  const zh = /[\u4e00-\u9fa5]/.test(text);
  return text
    .split(/\n+/)
    .flatMap((line) => esc(line.trim()).split(zh ? /(?<=[，、：])/ : /(?<=[.,:]\s)/))
    .filter(Boolean)
    .join("<br>");
};
// 保留写法里的手动换行（用于"使命/愿景"下面的小字说明，与大字逐句对齐）
const multi = (text) => esc(text).split("\n").map((line) => line.trim()).join("<br>");

/* --------------------------------------------------------------- 页面输出 */

const written = [];

function write(lang, file, html) {
  const dir = OUT[lang];
  const full = path.join(dir, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, "utf8");
  const rel = path.relative(ROOT, full).replace(/\\/g, "/");
  /* 只有渲染结果真的变了才更新日期；同一内容重复构建不会改 lastmod。 */
  const hash = crypto.createHash("sha1").update(html).digest("hex");
  if (!lastmodMap[rel] || lastmodMap[rel].h !== hash) lastmodMap[rel] = { d: BUILD_DAY, h: hash };
  written.push(rel);
}

/* ----------------------------------------------------------- 页面级上下文 */

/** 站点内某语言页面的绝对 URL；首页统一输出为目录形式（/ 与 /zh/），避免 index.html 与 / 两个地址并存 */
function pageUrl(langKey, file) {
  const d = LOCALE[langKey].dir;
  return `${SITE.domain}/${d ? d + "/" : ""}${file === "index.html" ? "" : file}`;
}

function ctx(lang) {
  const meta = LOCALE[lang];
  const dir = meta.dir; // "" 或 "zh" / "tr" / "ru"
  /** 从当前语言页面指向另一个语言页面的相对链接（各语言目录都在站点根下） */
  const urlIn = (targetLang, file) => {
    const tdir = LOCALE[targetLang].dir;
    /* 首页统一指到目录：/、/zh/，不写 index.html */
    const idx = file === "index.html";
    if (targetLang === lang) return idx ? "./" : file;
    if (!dir) return idx ? `${tdir}/` : `${tdir}/${file}`;
    if (!tdir) return idx ? "../" : `../${file}`;
    return idx ? `../${tdir}/` : `../${tdir}/${file}`;
  };
  return {
    lang,
    meta,
    dir,
    isZh: lang === "zh",
    /**
     * 站内页面链接（同语言，一律相对路径）：首页指到所在目录，既避免 /index.html
     * 与 / 重复收录，也让 file:// 双击预览时链接仍然走得通。
     */
    u: (file) => (file === "index.html" ? "./" : file),
    /** 静态资源链接 */
    a: (p) => (dir ? "../assets/" : "assets/") + p,
    /** 其他语言版本的同一页面 */
    urlIn,
    /** 规范化链接（首页为目录形式） */
    canon: (file) => pageUrl(lang, file),
    t: (o) => t(o, lang),
    /** 后缀成对字段取文案：pick(obj, "label") → labelEn / labelZh */
    pick: (o, field) => t({ en: o[field + "En"], zh: o[field + "Zh"] }, lang),
    /** 公司/地址/营业时间等常用字段（已带 tr/ru 词典） */
    name: lang === "zh" ? SITE.nameZh : SITE.nameEn,
    plant: t({ en: SITE.plantEn, zh: SITE.plantZh }, lang),
    reg: t({ en: SITE.regEn, zh: SITE.regZh }, lang),
    hours: t({ en: SITE.hoursEn, zh: SITE.hoursZh }, lang),
  };
}

/* ----------------------------------------------------------- 语言切换菜单 */

/** 四语下拉；variant 决定配色（top 深色顶栏 / drawer / footer） */
function langSwitch(c, active, variant = "top") {
  const label = esc(c.t(UI.language));
  const file = active?.file ?? "index.html";
  /* alts：这一页实际存在的语种。语种专属的新闻稿只在本语种生成，
     其它语种没有同文件，菜单里改指向对应语种的新闻列表，避免 404。 */
  const alts = active?.alts ?? null;
  const links = LOCALES.map((l) => {
    const on = l.key === c.lang;
    const href = !alts || alts.includes(l.key) ? c.urlIn(l.key, file) : c.urlIn(l.key, "news.html");
    return `<li><a class="langmenu__link${on ? " is-active" : ""}" href="${href}" hreflang="${l.hreflang}" lang="${l.htmlLang}"${on ? ' aria-current="true"' : ""}>${esc(l.label)}${on ? `<svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>` : ""}</a></li>`;
  }).join("\n            ");
  return `<details class="langmenu langmenu--${variant}">
            <summary class="langmenu__btn" aria-label="${label}" title="${label}"><svg class="ico" aria-hidden="true"><use href="#i-globe"></use></svg><span>${esc(c.meta.short)}</span><svg class="ico ico--chev" aria-hidden="true"><use href="#i-chev"></use></svg></summary>
            <ul class="langmenu__list">
            ${links}
            </ul>
          </details>`;
}

/* ------------------------------------------------------------- 通用组件 */

function img(c, base, alt, opts = {}) {
  const { w, h, cls = "", lazy = true, sizes = "100vw", thumb = false } = opts;
  const attr = `${w ? `width="${w}" ` : ""}${h ? `height="${h}" ` : ""}class="${cls}" ${
    lazy ? 'loading="lazy" decoding="async" ' : 'fetchpriority="high" decoding="async" '
  }sizes="${sizes}"`;
  const p = (f) => c.a("img/" + f);
  const srcset = thumb
    ? `${p(base + "-t.webp")} ${Math.round(w / 2)}w, ${p(base + ".webp")} ${w}w`
    : `${p(base + ".webp")} ${w}w`;
  const jpgset = thumb
    ? ` srcset="${p(base + "-t.jpg")} ${Math.round(w / 2)}w, ${p(base + ".jpg")} ${w}w"`
    : "";
  return `<picture>
        <source srcset="${srcset}" type="image/webp">
        <img src="${p((thumb ? base + "-t" : base) + ".jpg")}"${jpgset} alt="${esc(alt)}" ${attr}>
      </picture>`;
}

/** 证书扫描件：与 CERTIFICATES.scans 里的条目对应 */
const SCAN_BY_IMG = Object.fromEntries(CERTIFICATES.scans.map((s) => [s.img, s]));

const scanTitle = (c, s) => c.t({ en: s.titleEn, zh: s.titleZh });

/** 证书扫描件卡片（图 + 说明，点击进灯箱） */
function scanFigure(c, s, { meta = true, sizes = "(max-width:640px) 92vw, (max-width:1024px) 46vw, 30vw" } = {}) {
  const title = scanTitle(c, s);
  return `
      <figure class="scan${meta ? "" : " scan--compact"}">
        <button class="scan__btn" type="button" data-lb-group="certificates" data-lb-src="${c.a(`img/${s.img}.jpg`)}" data-lb-cap="${esc(title)}">
          ${img(c, s.img, title, { w: s.w, h: s.h, thumb: true, sizes })}
        </button>
        <figcaption class="scan__cap">
          <h3 class="scan__title">${esc(title)}</h3>
          ${meta
            ? `<p class="scan__meta">${esc(c.t({ en: s.metaEn, zh: s.metaZh }))}</p>`
            : (s.year ? `<p class="scan__year">${esc(s.year)}</p>` : "")}
        </figcaption>
      </figure>`;
}

/** "查看扫描件"按钮，用在认定卡片与合规条目里 */
function scanLink(c, key) {
  const s = SCAN_BY_IMG[key];
  if (!s) return "";
  const title = scanTitle(c, s);
  return `
          <button class="scanlink" type="button" data-lb-group="certificates" data-lb-src="${c.a(`img/${s.img}.jpg`)}" data-lb-cap="${esc(title)}"><svg class="ico" aria-hidden="true"><use href="#i-doc"></use></svg>${esc(c.t(CERTIFICATES.viewScan))}</button>`;
}

/** 行业动态的数据图（内联条形图，不产生图片文件）。

    为什么用图而不是照片：每期数据不同，图天然不会和站内其他页面撞图；
    没有图片体积；对采购经理来说，一张按当期数据画的图比车间照片信息量更大。 */
function chart(c, ch) {
  const items = ch.items || [];
  const max = Math.max(...items.map((it) => Math.abs(Number(it.value) || 0)), 0.0001);
  const rows = items.map((it) => {
    const v = Number(it.value) || 0;
    /* 0 值也要留一小段，否则那一行看起来像渲染坏了；用灰色表示"持平" */
    const isZero = v === 0;
    const width = isZero ? "3px" : `${Math.max((Math.abs(v) / max) * 100, 2).toFixed(2)}%`;
    return `
        <div class="chart__row${v < 0 ? " is-neg" : ""}${isZero ? " is-zero" : ""}">
          <span class="chart__label">${esc(c.t(it.label))}</span>
          <span class="chart__track"><span class="chart__bar" style="width:${width}"></span></span>
          <span class="chart__value">${esc(it.text != null ? it.text : v)}</span>
        </div>`;
  }).join("");
  return `
      <figure class="chart">
        <figcaption class="chart__title">${esc(c.t(ch.title))}</figcaption>
        <div class="chart__rows">${rows}
        </div>${ch.note ? `
        <p class="chart__note">${esc(c.t(ch.note))}</p>` : ""}
      </figure>`;
}

function head(c, { file, title, desc, ogImage = "og/og-default", ogType = "website", extraLd = [], alts = null, noindex = false, baseHref = "" }) {
  const ogUrl = `${SITE.domain}/assets/img/${ogImage}.jpg`;
  const seo = SITE.seo || {};
  const sameAs = (seo.sameAs || []).filter(Boolean);
  const jsonld = [
    {
      "@context": "https://schema.org",
      /* 工厂型 B2B：同时按 LocalBusiness 输出，本地/地图类结果才认这家厂 */
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE.domain}/#organization`,
      name: c.name,
      /* 实体对齐用：公开工商/百科用的是"沧州菲美得"和旧名"泊头市峰达机械铸造"，
         把两个中文名、英文名和旧英文名都列出来，模型才认得是同一家公司。 */
      alternateName: [
        SITE.nameZh,
        SITE.nameEn,
        "泊头市峰达机械铸造有限公司",
        "Botou Fengda Machinery Casting Co., Ltd.",
      ].filter(Boolean),
      legalName: SITE.nameZh,
      /* 统一社会信用代码：比公司名更能唯一锚定一家中国实体（来源：国家企业信用信息公示系统/天眼查） */
      identifier: {
        "@type": "PropertyValue",
        propertyID: "USCC",
        name: "统一社会信用代码",
        value: "91130981784093371Y",
      },
      taxID: "91130981784093371Y",
      url: SITE.domain,
      logo: `${SITE.domain}/assets/img/brand/logo-mark-square.png`,
      image: `${SITE.domain}/assets/img/brand/logo-mark-square.png`,
      email: SITE.email,
      telephone: SITE.phoneIntl,
      foundingDate: "2006-02-17",
      currenciesAccepted: "USD, EUR, CNY",
      address: {
        "@type": "PostalAddress",
        streetAddress: c.plant,
        addressLocality: c.t({ en: "Botou", zh: "泊头市" }),
        addressRegion: c.t({ en: "Hebei", zh: "河北省" }),
        postalCode: SITE.postcode,
        addressCountry: "CN",
      },
      geo: { "@type": "GeoCoordinates", latitude: SITE.lat, longitude: SITE.lng },
      ...(SITE.openDays?.length
        ? {
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: SITE.openDays,
                opens: SITE.opens,
                closes: SITE.closes,
              },
            ],
          }
        : {}),
      ...(sameAs.length ? { sameAs } : {}),
      knowsAbout: [
        "lost foam casting", "ductile iron castings", "grey iron castings",
        "CNC machining", "valve bodies", "counterweights", "machine tool castings",
      ],
    },
  ];

  /* 站长验证：拿到真实字符串再填，留空则整段不输出（避免出现空 content 的假验证）。
     国内平台同样留槽位：百度（文心/百度搜索）、搜狗（腾讯元宝的检索源之一）、
     头条（豆包/头条搜索）、360。填值后重跑本脚本即可全站生效。 */
  const verify = [
    seo.gsc ? `<meta name="google-site-verification" content="${esc(seo.gsc)}">` : "",
    seo.bing ? `<meta name="msvalidate.01" content="${esc(seo.bing)}">` : "",
    seo.baidu ? `<meta name="baidu-site-verification" content="${esc(seo.baidu)}">` : "",
    seo.sogou ? `<meta name="sogou_site_verification" content="${esc(seo.sogou)}">` : "",
    seo.toutiao ? `<meta name="bytedance-verification-code" content="${esc(seo.toutiao)}">` : "",
    seo.so360 ? `<meta name="360-site-verification" content="${esc(seo.so360)}">` : "",
  ]
    .filter(Boolean)
    .join("\n");

  /* 统计：GA4 / Microsoft Clarity。两个 ID 全空时整段不输出（站点当前零埋点）。
     非空时也只挂一个加载器：访客在 Cookie 提示里选「接受」才真正去取脚本，
     选「仅必要」则不发任何统计请求——与 privacy.html 的承诺一致。
     站点的访问量本身不靠这段，靠服务器日志 + GoAccess（README 七.6）。 */
  const analyticsIds = { ga4: seo.ga4 || "", clarity: seo.clarity || "" };
  const hasAnalytics = !!(analyticsIds.ga4 || analyticsIds.clarity);
  const analyticsJson = hasAnalytics ? `, analytics: ${JSON.stringify(analyticsIds)}` : "";
  const analyticsAutoRun = `try { if (localStorage.getItem("famed-cookie-choice") === "accept") window.__loadAnalytics(); } catch (e) { /* 隐私模式下 localStorage 不可用 */ }`;
  const analytics = !hasAnalytics
    ? ""
    : `<script>
  window.__loadAnalytics = function () {
    if (window.__analyticsLoaded) return;
    window.__analyticsLoaded = true;
    var ids = (window.SITE_CONFIG && window.SITE_CONFIG.analytics) || {};
    if (ids.ga4) {
      var g = document.createElement("script");
      g.async = true;
      g.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ids.ga4);
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      function gtag(){ dataLayer.push(arguments); }
      gtag("js", new Date());
      gtag("config", ids.ga4);
    }
    if (ids.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", ids.clarity);
    }
  };
  ${analyticsAutoRun}
</script>`;
  /* 只对本页确实存在的语种发声明的 hreflang；x-default 优先英文，英文缺席时用首个可用语种 */
  const headLangs = alts ? LOCALES.filter((l) => alts.includes(l.key)) : LOCALES;
  const hreflang = headLangs.map(
    (l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${pageUrl(l.key, file)}">`
  ).join("\n");
  const xDefault = pageUrl(headLangs[0]?.key ?? "en", file);
  return `<!DOCTYPE html>
<html lang="${c.meta.htmlLang}"${alts ? ` data-langs="${alts.join(",")}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="applicable-device" content="pc,mobile">
<meta name="renderer" content="webkit">
${baseHref ? `<base href="${baseHref}">\n` : ""}<title>${esc(serpTitle(title))}</title>
<meta name="description" content="${esc(serpDesc(desc))}">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
${verify}
<link rel="canonical" href="${c.canon(file)}">
${hreflang}
<link rel="alternate" hreflang="x-default" href="${xDefault}">
<link rel="alternate" type="application/rss+xml" title="${esc(c.t({ en: "FAMED News", zh: "菲美得新闻资讯" }))}" href="${c.u("feed.xml")}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${c.canon(file)}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:locale" content="${c.meta.ogLocale}">
${headLangs.filter((l) => l.key !== c.lang).map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e2a47">
<link rel="icon" href="${c.a("img/brand/favicon.svg")}" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="${c.a("img/brand/favicon-32.png")}">
<link rel="icon" type="image/png" sizes="16x16" href="${c.a("img/brand/favicon-16.png")}">
<link rel="apple-touch-icon" href="${c.a("img/brand/apple-touch-icon.png")}">
<link rel="stylesheet" href="${c.a("css/site.css")}">
<script type="application/ld+json">${ldSafe([...jsonld, ...extraLd])}</script>
<script>
  /* 询盘表单收件地址等运行期配置（改这里或改 tools/content.mjs → SITE.email） */
  window.SITE_CONFIG = { mailTo: "${SITE.email}", formEndpoint: "${SITE.formEndpoint}"${analyticsJson} };
</script>
${analytics}
</head>
<body class="lang-${c.lang}">
<a class="skip-link" href="#main">${esc(c.t(UI.skipToContent))}</a>`;
}

function topbar(c, active) {
  return `
<div class="topbar">
  <div class="wrap topbar__inner">
    <p class="topbar__tagline">${esc(c.t({ en: "Lost-foam casting · CNC machining · Coating · Export supply", zh: "消失模铸造 · 机加工 · 涂装 · 出口配套" }))}</p>
    <ul class="topbar__list">
      <li class="topbar__item"><a class="topbar__link" href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">
        <svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg>${esc(SITE.phone)}</a></li>
      <li class="topbar__item"><a class="topbar__link" href="mailto:${SITE.email}">
        <svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg>${esc(SITE.email)}</a></li>
      <li class="topbar__item"><span class="topbar__link">
        <svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg>${esc(c.hours)}</span></li>
      <li class="topbar__item topbar__item--lang">${langSwitch(c, active)}</li>
    </ul>
  </div>
</div>`;
}

function header(c, active) {
  /* 一级项高亮：自己在当前页，或它下拉里的某一页是当前页 */
  const isOn = (n) =>
    n.id === active.id ||
    n.file === active.file ||
    (Array.isArray(n.children) && n.children.some((ch) => ch.id === active.id || ch.file === active.file));

  const items = NAV.map((n) => {
    const on = isOn(n);
    if (n.children === "products") {
      return `<li class="nav__item nav__item--has-panel">
      <a class="nav__link${on ? " is-active" : ""}" href="${c.u(n.file)}" aria-haspopup="true" aria-expanded="false">${esc(c.t(n))}<svg class="ico ico--chev" aria-hidden="true"><use href="#i-chev"></use></svg></a>
      <div class="nav__panel" role="group">
        <ul class="nav__panel-list">
          ${PRODUCTS.map((p) => `<li><a class="nav__panel-link" href="${c.u(`product-${p.slug}.html`)}"><span class="nav__panel-code">${p.code}</span><span>${esc(c.t(p.name))}</span></a></li>`).join("\n          ")}
        </ul>
        <a class="nav__panel-all" href="${c.u("products.html")}">${esc(c.t(UI.allProducts))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
      </div>
    </li>`;
    }
    if (Array.isArray(n.children)) {
      return `<li class="nav__item nav__item--has-panel">
      <a class="nav__link${on ? " is-active" : ""}" href="${c.u(n.file)}" aria-haspopup="true" aria-expanded="false">${esc(c.t(n))}<svg class="ico ico--chev" aria-hidden="true"><use href="#i-chev"></use></svg></a>
      <div class="nav__panel nav__panel--list" role="group">
        <ul class="nav__panel-list">
          ${n.children.map((ch) => `<li><a class="nav__panel-link" href="${c.u(ch.file)}">${esc(c.t(ch))}</a></li>`).join("\n          ")}
        </ul>
      </div>
    </li>`;
    }
    return `<li class="nav__item"><a class="nav__link${on ? " is-active" : ""}" href="${c.u(n.file)}"${on && n.id === active.id ? ' aria-current="page"' : ""}>${esc(c.t(n))}</a></li>`;
  }).join("\n    ");

  return `
<header class="header" id="header">
  <div class="wrap header__inner">
    <a class="brand" href="${c.u("index.html")}">
      <img class="brand__mark" src="${c.a("img/brand/logo-mark.svg")}" alt="FAMED" width="36" height="42">
      <span class="brand__text">
        <strong>沧州菲美得</strong>
        <small>CANGZHOU FAMED</small>
      </span>
    </a>

    <nav class="nav" aria-label="${esc(c.t({ en: "Main navigation", zh: "主导航" }))}">
      <ul class="nav__list">
    ${items}
      </ul>
    </nav>

    <div class="header__actions">
      <a class="btn btn--primary btn--sm" href="${c.u("contact.html")}">${esc(c.t(UI.getQuote))}</a>
      <button class="burger" type="button" data-drawer-open aria-controls="drawer" aria-expanded="false" aria-label="${esc(c.t(UI.menu))}">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="drawer" id="drawer" hidden>
  <div class="drawer__head">
    <span class="drawer__title">${esc(c.name)}</span>
    <button class="drawer__close" type="button" data-drawer-close aria-label="${esc(c.t(UI.close))}">
      <svg class="ico" aria-hidden="true"><use href="#i-close"></use></svg>
    </button>
  </div>
  <nav class="drawer__nav" aria-label="${esc(c.t({ en: "Mobile navigation", zh: "移动端导航" }))}">
    <ul class="drawer__list">
      ${NAV.map((n) => {
        const sub = n.children === "products"
          ? `<ul class="drawer__sub">${PRODUCTS.map((p) => `<li><a href="${c.u(`product-${p.slug}.html`)}">${esc(c.t(p.name))}</a></li>`).join("")}</ul>`
          : Array.isArray(n.children)
            ? `<ul class="drawer__sub">${n.children.filter((ch) => ch.file !== n.file).map((ch) => `<li><a href="${c.u(ch.file)}">${esc(c.t(ch))}</a></li>`).join("")}</ul>`
            : "";
        return `<li class="drawer__item"><a class="drawer__link" href="${c.u(n.file)}">${esc(c.t(n))}</a>${sub}</li>`;
      }).join("\n      ")}
    </ul>
  </nav>
  <div class="drawer__foot">
    <a class="btn btn--primary btn--block" href="${c.u("contact.html")}">${esc(c.t(UI.getQuote))}</a>
    <div class="drawer__lang">${langSwitch(c, active, "drawer")}</div>
  </div>
</div>`;
}

/* 可见面包屑与 BreadcrumbList 结构化数据必须同源：
 * banner() 渲染时把这条路径记下来，page() 再原样写成 JSON-LD，避免两处各写一份而对不上。 */
let CRUMB_TRAIL = null;

function crumbLd(c, trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.file ? { item: pageUrl(c.lang, it.file) } : {}),
    })),
  };
}

function banner(c, { title, sub, base, file, crumbs = [], w = 2000, h = 800, sectionCls = "" }) {
  if (!CRUMB_TRAIL) {
    CRUMB_TRAIL = [
      { name: c.t(UI.breadcrumbHome), file: "index.html" },
      ...crumbs.map((x) => ({ name: x.label, file: x.file })),
      { name: title },
    ];
  }
  return `
<section class="banner${sectionCls ? " " + sectionCls : ""}">
  <div class="banner__media">${img(c, base, title, { w, h, sizes: "100vw", lazy: false })}</div>
  <div class="banner__scrim"></div>
  <div class="wrap banner__inner">
    <nav class="crumbs" aria-label="${esc(c.t({ en: "Breadcrumb", zh: "面包屑" }))}">
      <ol>
        <li><a href="${c.u("index.html")}">${esc(c.t(UI.breadcrumbHome))}</a></li>
        ${crumbs.map((x) => `<li><a href="${c.u(x.file)}">${esc(x.label)}</a></li>`).join("")}
        <li aria-current="page">${esc(title)}</li>
      </ol>
    </nav>
    <h1 class="banner__title">${esc(title)}</h1>
    ${sub ? `<p class="banner__sub">${esc(sub)}</p>` : ""}
  </div>
</section>`;
}

function inquiryForm(c, idPrefix) {
  const f = CONTACT.fields;
  const options = PRODUCTS.map((p) => `<option value="${esc(c.t(p.name))}">${esc(c.t(p.name))}</option>`).join("");
  return `
<form class="form" id="${idPrefix}-form" data-inquiry-form novalidate>
  <div class="form__grid">
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-name">${esc(c.t(f.name))} <span class="req">*</span></label>
      <input class="form__input" id="${idPrefix}-name" name="name" type="text" required autocomplete="name">
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-company">${esc(c.t(f.company))}</label>
      <input class="form__input" id="${idPrefix}-company" name="company" type="text" autocomplete="organization">
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-country">${esc(c.t(f.country))}</label>
      <input class="form__input" id="${idPrefix}-country" name="country" type="text" autocomplete="country-name">
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-email">${esc(c.t(f.email))} <span class="req">*</span></label>
      <input class="form__input" id="${idPrefix}-email" name="email" type="email" required autocomplete="email">
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-phone">${esc(c.t(f.phone))}</label>
      <input class="form__input" id="${idPrefix}-phone" name="phone" type="tel" autocomplete="tel">
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-interest">${esc(c.t(f.interest))}</label>
      <select class="form__input" id="${idPrefix}-interest" name="interest">
        <option value="">—</option>
        ${options}
        <option value="${esc(c.t(f.interestCustom))}">${esc(c.t(f.interestCustom))}</option>
        <option value="${esc(c.t(f.interestOther))}">${esc(c.t(f.interestOther))}</option>
      </select>
    </div>
    <div class="form__field">
      <label class="form__label" for="${idPrefix}-quantity">${esc(c.t(f.quantity))}</label>
      <input class="form__input" id="${idPrefix}-quantity" name="quantity" type="text" placeholder="${esc(c.t({ en: "e.g. 500 pcs / year", zh: "例如 500 件/年" }))}">
    </div>
    <div class="form__field form__field--full">
      <label class="form__label" for="${idPrefix}-message">${esc(c.t(f.message))} <span class="req">*</span></label>
      <textarea class="form__input form__textarea" id="${idPrefix}-message" name="message" rows="5" required></textarea>
      <p class="form__hint">${esc(c.t(f.messageHint))}</p>
    </div>
    <div class="form__field form__field--full form__field--check">
      <label class="form__check">
        <input type="checkbox" name="consent" required>
        <span>${esc(c.t(f.consent))}</span>
      </label>
    </div>
  </div>
  <div class="form__actions">
    <button class="btn btn--primary" type="submit">${esc(c.t(f.submit))}</button>
    ${c.t(UI.formDemoNote)
      ? `<p class="form__hint form__hint--note">${esc(c.t(UI.formDemoNote).replace("{email}", SITE.email))}</p>`
      : ""}
  </div>
  <input class="form__hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="form__direct">
    <p class="form__direct-text">${esc(c.t(UI.formMailHint))}</p>
    <p class="form__direct-row">
      <a class="form__mailto" href="mailto:${SITE.email}?subject=${encodeURIComponent(
        c.t({ en: "Website enquiry", zh: "网站询盘" })
      )}"><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg>${esc(SITE.email)}</a>
      <button class="form__copy" type="button" data-copy-mail="${esc(SITE.email)}"
        data-copy-label="${esc(c.t(UI.formMailCopy))}" data-copied-label="${esc(c.t(UI.formMailCopied))}"
        aria-label="${esc(c.t(UI.formMailCopy))}">${esc(c.t(UI.formMailCopy))}</button>
    </p>
  </div>
  <p class="form__status" data-form-status role="status" aria-live="polite"></p>
</form>`;
}

function ctaBand(c, { title, text, btnLabel, btnHref = "contact.html" }) {
  return `
<section class="cta-band">
  <div class="wrap cta-band__inner">
    <div class="cta-band__copy">
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--primary btn--lg" href="${c.u(btnHref)}">${esc(btnLabel ?? c.t(UI.getQuote))}</a>
      <a class="btn btn--ghost btn--lg" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">
        <svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg>${esc(c.t(UI.whatsapp))}</a>
    </div>
  </div>
</section>`;
}

/**
 * 数据表：给 GEO 用的"可整段摘走"的事实块。
 * 有 <caption> 与 scope="row" 的首列，语义完整；长文本单元格允许换行（.table--data）。
 * head/rows 里的每一项都是 { en, zh }，由 c.t() 取当前语种。
 */
function dataTable(c, { title, head, rows, note }) {
  const cells = (row) =>
    row.map((cell, i) =>
      i === 0
        ? `<th scope="row">${esc(c.t(cell))}</th>`
        : `<td>${esc(c.t(cell))}</td>`).join("");
  return `
<div class="tablescroll">
  <table class="table table--data">
    ${title ? `<caption>${esc(c.t(title))}</caption>` : ""}
    <thead>
      <tr>${head.map((h) => `<th scope="col">${esc(c.t(h))}</th>`).join("")}</tr>
    </thead>
    <tbody>
${rows.map((r) => `      <tr>${cells(r)}</tr>`).join("\n")}
    </tbody>
  </table>
</div>${note ? `\n    <p class="note">${esc(c.t(note))}</p>` : ""}`;
}

function footer(c, active) {
  return `
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__col footer__col--brand">
      <img class="footer__logo" src="${c.a("img/brand/logo-horizontal-white.svg")}"
           alt="${esc(c.name)}" width="287" height="64">
      <p class="footer__about">${esc(c.t({
        en: "Cangzhou FAMED Machinery Equipment Co., Ltd. — a lost-foam foundry and machining plant in Botou, Hebei, 30% held by Beijing FAMED Machinery Co., Ltd.",
        zh: "沧州菲美得机械设备有限公司，河北泊头的消失模铸造与机加工工厂，北京菲美得机械有限公司持股 30%。",
      }))}</p>
      <p class="footer__meta">${esc(c.t({ en: "Unified social credit code", zh: "统一社会信用代码" }))}: 91130981784093371Y</p>
    </div>

    <div class="footer__col">
      <h3 class="footer__title">${esc(c.t(CATEGORIES_TITLE))}</h3>
      <ul class="footer__list">
        ${PRODUCTS.map((p) => `<li><a href="${c.u(`product-${p.slug}.html`)}">${esc(c.t(p.name))}</a></li>`).join("\n        ")}
      </ul>
    </div>

    <div class="footer__col">
      <h3 class="footer__title">${esc(c.t({ en: "Quick links", zh: "快速链接" }))}</h3>
      <ul class="footer__list">
        ${NAV.filter((n) => !["home", "products"].includes(n.id)).flatMap(navLeaves).map((n) => `<li><a href="${c.u(n.file)}">${esc(c.t(n))}</a></li>`).join("\n        ")}
        <li><a href="${c.u("privacy.html")}">${esc(c.t(PRIVACY.title))}</a></li>
      </ul>
    </div>

    <div class="footer__col">
      <h3 class="footer__title">${esc(c.t({ en: "Contact", zh: "联系方式" }))}</h3>
      <ul class="footer__contact">
        <li><svg class="ico" aria-hidden="true"><use href="#i-pin"></use></svg><span>${esc(c.plant)}</span></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg><a href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">${esc(SITE.phoneIntl)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg><span>${esc(c.hours)}</span></li>
      </ul>
      <a class="btn btn--outline btn--sm footer__wa" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">
        <svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg>${esc(c.t(UI.whatsapp))}</a>
    </div>
  </div>

  <div class="wrap footer__bottom">
    <p>© ${new Date().getFullYear()} ${esc(c.name)}. ${esc(c.t({ en: "All rights reserved.", zh: "保留所有权利。" }))}</p>
    <div class="footer__bottom-links">
      <a href="${c.u("privacy.html")}">${esc(c.t(PRIVACY.title))}</a>
      ${langSwitch(c, active, "footer")}
      ${SITE.icp ? `<span>${esc(SITE.icp)}</span>` : ""}
    </div>
  </div>
</footer>

<a class="fab" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="${esc(c.t(UI.whatsapp))}">
  <svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg>
</a>
<button class="totop" type="button" data-totop aria-label="${esc(c.t(UI.backToTop))}" hidden>
  <svg class="ico" aria-hidden="true"><use href="#i-up"></use></svg>
</button>

<div class="cookies" id="cookies" hidden>
  <p>${esc(c.t(UI.cookieText))}</p>
  <div class="cookies__actions">
    <button class="btn btn--primary btn--sm" type="button" data-cookie="accept">${esc(c.t(UI.cookieAccept))}</button>
    <button class="btn btn--outline btn--sm" type="button" data-cookie="essential">${esc(c.t(UI.cookieDecline))}</button>
    <a class="cookies__link" href="${c.u("privacy.html")}">${esc(c.t(UI.cookieMore))}</a>
  </div>
</div>

<div class="lightbox" id="lightbox" hidden>
  <button class="lightbox__close" type="button" data-lb-close aria-label="${esc(c.t(UI.close))}"><svg class="ico" aria-hidden="true"><use href="#i-close"></use></svg></button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="${esc(c.t(UI.prev))}"><svg class="ico" aria-hidden="true"><use href="#i-chev"></use></svg></button>
  <figure class="lightbox__fig"><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="${esc(c.t(UI.next))}"><svg class="ico" aria-hidden="true"><use href="#i-chev"></use></svg></button>
</div>`;
}

function sprite() {
  const paths = {
    "i-phone": '<path d="M6.6 2.2 9.3 5c.5.5.6 1.2.2 1.8L8.3 8.6a12.6 12.6 0 0 0 5.1 5.1l1.8-1.2c.6-.4 1.3-.3 1.8.2l2.8 2.7c.6.6.6 1.5 0 2.1l-1.4 1.4c-.9.9-2.2 1.2-3.4.8C9.2 17.6 4.4 12.8 2.5 5.2c-.3-1.2 0-2.5.9-3.4l1.4-1.4c.6-.6 1.5-.6 2.1 0Z"/>',
    "i-mail": '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h11A2.5 2.5 0 0 1 18 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 14.5v-9Zm2.2-.5 5.8 4.3L15.8 5H4.2Z"/>',
    "i-clock": '<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm-.9 1.8v5.1l4 2.4.9-1.5-3-1.8V5.8h-1.9Z"/>',
    "i-pin": '<path d="M10 1.6c-3.1 0-5.6 2.5-5.6 5.6 0 4 5.6 11.2 5.6 11.2s5.6-7.2 5.6-11.2c0-3.1-2.5-5.6-5.6-5.6Zm0 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/>',
    "i-chev": '<path d="M5.3 7.4 10 12l4.7-4.6 1.4 1.4L10 14.8 3.9 8.8l1.4-1.4Z"/>',
    "i-arrow": '<path d="M10.6 3.4 9.2 4.8l4 4H3v2h10.2l-4 4 1.4 1.4L17 10 10.6 3.4Z"/>',
    "i-up": '<path d="M9.2 5.4 4.6 10l1.4 1.4L9.1 8.3V17h1.8V8.3l3.1 3.1L15.4 10 9.2 5.4Z"/>',
    "i-close": '<path d="m5.4 4 4.6 4.6L14.6 4 16 5.4 11.4 10 16 14.6 14.6 16 10 11.4 5.4 16 4 14.6 8.6 10 4 5.4 5.4 4Z"/>',
    "i-whatsapp": '<path d="M10 2a8 8 0 0 0-6.9 12.1L2 18l4-1.1A8 8 0 1 0 10 2Zm0 1.7a6.3 6.3 0 0 1 0 12.6 6.2 6.2 0 0 1-3.2-.9l-.4-.2-2.3.6.6-2.2-.2-.4A6.3 6.3 0 0 1 10 3.7Zm-2.3 3c-.2 0-.5.1-.7.3-.2.3-.8.9-.8 1.9s.6 2.1.7 2.3c.1.1 1.2 1.9 3 2.6 1.5.6 1.8.5 2.2.5.3-.1 1-.4 1.2-.9.2-.4.2-.8.1-.9l-.9-.4c-.3-.1-.5-.1-.7.1l-.5.6c-.1.1-.3.2-.5.1a4.7 4.7 0 0 1-1.4-.8c-.4-.4-.7-.9-.9-1.2 0-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.5-1.1c-.1-.3-.3-.3-.4-.3h-.4Z"/>',
    "i-mail-check": '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h11A2.5 2.5 0 0 1 18 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 14.5v-9Zm2.2-.5 5.8 4.3L15.8 5H4.2Z"/>',
    "i-shield": '<path d="M10 1.8 3.5 4.4v5.9c0 3.8 2.7 6.8 6.5 7.9 3.8-1.1 6.5-4.1 6.5-7.9V4.4L10 1.8Zm-1 11.5L6 10.2l1.4-1.3 1.6 1.6 3.4-3.6 1.4 1.4-4.8 5Z"/>',
    // 「为什么选择」四格用的图标：集团（高低厂房）、全工序（流程箭头）、产能余量（量表）
    "i-group": '<path d="M2 18V9h4.2v9H2Zm5.2 0V3h4.2v15H7.2Zm5.2 0v-6.6h4.2V18h-4.2Z"/>',
    "i-scope": '<path d="M2 5.4 6.6 10 2 14.6V5.4Zm5.6 0L12.2 10l-4.6 4.6V5.4Zm5.6 0L17.8 10l-4.6 4.6V5.4Z"/>',
    "i-gauge": '<path d="M9 5.4h6l-3 5.3-3-5.3ZM2 11.2h16v2H2Z"/>',
    "i-gears": '<path d="M8 2.5 6.6 4l.8 1.6-1.2.7L4.6 5.5l-1.4 1.4 1 1.5-.7 1.2-1.8-.2v2l1.8-.2.7 1.2-1 1.5 1.4 1.4 1.6-.8.7 1.2L6 17.5h4l-.4-1.6 1.2-.7 1.6.8 1.4-1.4-1-1.5.7-1.2 1.8.2v-2l-1.8.2-.7-1.2 1-1.5-1.4-1.4-1.6.8-1.2-.7.4-1.6H8Zm2 3.9a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Z"/>',
    "i-scale": '<path d="M10 2 2.6 5.4v2.3h1.9v6.5H2.6v2.3h14.8v-2.3h-1.9V7.7h1.9V5.4L10 2Zm0 2.2 4.4 2H5.6l4.4-2ZM6.4 7.7h1.9v6.5H6.4V7.7Zm3.7 0h1.9v6.5h-1.9V7.7Z"/>',
    "i-layer": '<path d="m10 2-8 4 8 4 8-4-8-4Zm0 10.2-5.4-2.7-2.6 1.3 8 4 8-4-2.6-1.3-5.4 2.7Zm0 4.1-5.4-2.7L2 14.9l8 4 8-4-2.6-1.3L10 16.3Z"/>',
    "i-globe": '<path d="M10 1.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 0 0 0-16.4Zm5.5 5.3h-2.4a12 12 0 0 0-1-3 6.5 6.5 0 0 1 3.4 3ZM10 3.7c.7 1 1.3 2.1 1.6 3.4H8.4c.3-1.3.9-2.4 1.6-3.4ZM3.6 11.7a6.4 6.4 0 0 1 0-3.4h2.7a16 16 0 0 0 0 3.4H3.6Zm.9 1.9h2.4c.2 1.1.6 2.1 1 3a6.5 6.5 0 0 1-3.4-3Zm2.4-5.3H4.5a6.5 6.5 0 0 1 3.4-3c-.4.9-.8 1.9-1 3ZM10 16.3c-.7-1-1.3-2.1-1.6-3.4h3.2c-.3 1.3-.9 2.4-1.6 3.4Zm1.9-5.3H8.1a13 13 0 0 1 0-3.4h3.8a13 13 0 0 1 0 3.4Zm.2 4.6c.4-.9.8-1.9 1-3h2.4a6.5 6.5 0 0 1-3.4 3Zm1.3-5.3a16 16 0 0 0 0-3.4h2.7a6.4 6.4 0 0 1 0 3.4h-2.7Z"/>',
    "i-play": '<path d="M6.5 4.2 15 10l-8.5 5.8V4.2Z"/>',
    "i-doc": '<path d="M5 2h6.2L16 6.8V18H5V2Zm6 1.6V7.2h3.6L11 3.6ZM7 9h7v1.6H7V9Zm0 3h7v1.6H7V12Z"/>',
    "i-check": '<path d="M8 14.4 3.6 10 5 8.6l3 3 7-7L16.4 6 8 14.4Z"/>',
    "i-excavator": '<path d="M2 15.4V12h3.4l1.2-2.6h3.2V6.6H14l2 3.4h2v5.4H2Zm3-1.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm9 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8ZM12.6 2v7.3H11V2h1.6Z"/>',
    "i-mining": '<path d="m3 16 3.6-6 3 2.6L13.8 5l1.6.9-3.5 7.1 2.4 3H3Zm11.4-9.6-1.6.9L15.6 5l1.6.9-2.8 5.3-1.6-.9 2.6-4.9Z"/>',
    "i-oil": '<path d="M10 2c2.6 3.2 5 5.9 5 8.7A5 5 0 0 1 5 10.7C5 7.9 7.4 5.2 10 2Zm0 12.9v3.1H8v-3.1h4V18h-2v-3.1Z"/>',
    "i-rail": '<path d="M4 3h12v2H4V3Zm1.4 3h9.2l1.2 9H4.2l1.2-9ZM6 11.6h8v1.4H6v-1.4Zm-.6 4.8h9.2l.6 2.6H4.8l.6-2.6Z"/>',
    "i-elevator": '<path d="M4 2h12v16H4V2Zm5 3.4L6.4 8.6h5.2L9 5.4Zm2 11.2 2.6-3.2H8.4L11 16.6Z"/>',
    "i-gearbox": '<path d="M10 4.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 0 0 0-11.2Zm0 3.1a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.2 8.4h1.9v3.2H2.2V8.4Zm13.7 0h1.9v3.2h-1.9V8.4ZM8.4 1.8h3.2v2.5H8.4V1.8Zm0 13.9h3.2v2.5H8.4v-2.5Z"/>',
    "i-machine": '<path d="M3 3h4v14H3V3Zm6 3h8v2.6h-8V6Zm0 4h8v2.6h-8V10Zm0 4h5v2.6h-5V14Z"/>',
    "i-valve": '<path d="M3 6h3.2v8H3V6Zm10.8 0H17v8h-3.2V6ZM6.2 9.2h7.6v1.6H6.2V9.2ZM10 3.4l2.6 2.2H7.4L10 3.4Zm0 13.2 2.6-2.2H7.4L10 16.6Z"/>',
    "i-metallurgy": '<path d="M10 2 3 6v3h14V6l-7-4Zm-4 9v4.4a4 4 0 0 0 8 0V11H6Zm-2.4 5.4h12.8V18.6H3.6v-2.2Z"/>',
    "i-target": '<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 2.6a5.4 5.4 0 1 1 0 10.8A5.4 5.4 0 0 1 10 4.6Zm0 2.6a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z"/>',
    "i-spark": '<path d="M10 1.6 12 8l6.4 2-6.4 2-2 6.4-2-6.4L1.6 10 8 8l2-6.4Z"/>',
  };
  return `<svg class="sprite" aria-hidden="true" focusable="false">${Object.entries(paths)
    .map(([id, d]) => `<symbol id="${id}" viewBox="0 0 20 20">${d}</symbol>`)
    .join("")}</svg>`;
}

function page(c, { file, active, title, desc, body, ogImage, ogType, extraLd, alts = null, noindex = false, baseHref = "" }) {
  const act = alts ? { ...active, alts } : active;
  /* 面包屑在 body 渲染时由 banner() 记录，这里取走并清空，避免串到下个页面 */
  const trail = CRUMB_TRAIL;
  CRUMB_TRAIL = null;
  const ld = [...(extraLd || [])];
  if (trail) ld.push(crumbLd(c, trail));
  return `${head(c, { file, title, desc, ogImage, ogType, extraLd: ld, alts, noindex, baseHref })}
${sprite()}
${topbar(c, act)}
${header(c, act)}
<main id="main">
${body}
</main>
${footer(c, act)}
<script src="${c.a("js/site.js")}" defer></script>
</body>
</html>
`;
}

/* 新闻的语种归属：n.langs 缺省表示四语通发；写了就只在列出的语种出现。
   语种专属稿件（例如土耳其市场的采购指南）只在本地生成页面、进本地列表与 feed。 */
const newsAlts = (n) => n.langs || LANGS;
const visibleNews = (lang) => LIVE_NEWS.filter((n) => newsAlts(n).includes(lang));

/* ------------------------------------------------------------------ 首页 */

function pageHome(c) {
  const products = PRODUCTS.map((p) => `
      <article class="card card--product">
        <a class="card__media" href="${c.u(`product-${p.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, `products/${p.slug}/01`, c.t(p.name), { w: 1200, h: 900, thumb: true, cls: "card__img", sizes: "(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw" })}
        </a>
        <div class="card__body">
          <span class="tag">${p.code}</span>
          <h3 class="card__title"><a href="${c.u(`product-${p.slug}.html`)}">${esc(c.t(p.name))}</a></h3>
          <p class="card__text">${esc(c.t(p.tagline))}</p>
          <span class="card__link">${esc(c.t(UI.viewDetails))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></span>
        </div>
      </article>`).join("\n");

  const why = HOME.why.map((w) => `
      <article class="why__item reveal">
        <span class="why__icon"><svg class="ico ico--lg" aria-hidden="true"><use href="#i-${w.icon}"></use></svg></span>
        <h3 class="why__title">${esc(c.t(w))}</h3>
        <p class="why__text">${esc(c.pick(w, "text"))}</p>
      </article>`).join("\n");

  const processCards = [
    { base: "process/scan-1", en: "3D scan verification", zh: "三维扫描验证" },
    { base: "process/foam-forming-3", en: "Foam pattern moulding", zh: "发泡成型" },
    { base: "process/pattern-1", en: "Pattern assembly", zh: "白模修整组装" },
    { base: "process/pouring-1", en: "Melt &amp; pour", zh: "熔炼浇注" },
    { base: "process/machining-2", en: "CNC machining", zh: "数控加工" },
    { base: "process/paint-1", en: "Coating line", zh: "涂装线" },
  ].map((x) => `
      <figure class="gallery__item gallery__item--wide">
        <button class="gallery__btn" type="button" data-lb-group="cap" data-lb-src="${c.a(`img/${x.base}.jpg`)}" data-lb-cap="${esc(c.t({ en: x.en, zh: x.zh }))}">
          ${img(c, x.base, c.t({ en: x.en, zh: x.zh }), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 92vw, (max-width:1024px) 46vw, 31vw" })}
          <figcaption>${c.t({ en: x.en, zh: x.zh })}</figcaption>
        </button>
      </figure>`).join("\n");

  const gallery = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const n = pad2(i);
    return `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="factory" data-lb-src="${c.a(`img/gallery/factory-${n}.jpg`)}" data-lb-cap="${esc(c.t({ en: "Plant photo", zh: "厂区实拍" }))} ${i}">
          ${img(c, `gallery/factory-${n}`, `${c.t({ en: "Plant photo", zh: "厂区实拍" })} ${i}`, { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 25vw" })}
        </button>
      </figure>`;
  }).join("\n");

  const certScans = CERTIFICATES.scans.map((s) => scanFigure(c, s, {
    meta: false,
    sizes: "(max-width:640px) 46vw, (max-width:1024px) 30vw, 18vw",
  })).join("\n");

  const featured = ["featured/ship-01", "featured/ship-02", "featured/ship-03",
                    "featured/ship-04", "featured/ship-05", "featured/ship-06"]
    .map((p, i) => `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="featured" data-lb-src="${c.a(`img/${p}.jpg`)}" data-lb-cap="${esc(c.t({ en: "Recent production", zh: "近期出货产品" }))} ${i + 1}">
          ${img(c, p, `${c.t({ en: "Recent production", zh: "近期出货产品" })} ${i + 1}`, { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 25vw" })}
        </button>
      </figure>`).join("\n");

  const news = visibleNews(c.lang).slice(0, 3).map((n) => `
      <article class="news__item">
        <a class="news__media" href="${c.u(`news-${n.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, n.image, c.t(n.title), { w: 1600, h: 900, thumb: true, cls: "", sizes: "(max-width:768px) 92vw, 31vw" })}
        </a>
        <div class="news__body">
          <p class="news__meta"><time datetime="${n.date}">${esc(c.t(n.dateText))}</time> · ${esc(c.t(NEWS_META.categoryLabel[n.category]))}</p>
          <h3 class="news__title"><a href="${c.u(`news-${n.slug}.html`)}">${esc(c.t(n.title))}</a></h3>
          <p class="news__text">${esc(c.t(n.summary))}</p>
        </div>
      </article>`).join("\n");

  const body = `
<section class="hero">
  <div class="hero__media">${img(c, "hero/hero-home", c.t({ en: "FAMED Botou plant", zh: "菲美得泊头生产基地厂区" }), { w: 2400, h: 1100, lazy: false, sizes: "100vw" })}</div>
  <div class="hero__scrim"></div>
  <div class="wrap hero__inner">
    <div class="hero__copy">
      <p class="hero__kicker">${esc(c.t(HOME.heroKicker))}</p>
      <h1 class="hero__title">${esc(c.t(HOME.heroTitle))}</h1>
      <p class="hero__text">${esc(c.t(HOME.heroText))}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="${c.u("contact.html")}">${esc(c.t(UI.getQuote))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
        <a class="btn btn--ghost btn--lg" href="${c.u("products.html")}">${esc(c.t(UI.viewProducts))}</a>
      </div>
      <ul class="hero__badges">
        ${HOME.heroBadges.map((b) => `<li><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>${esc(c.t(b))}</li>`).join("\n        ")}
      </ul>
    </div>
    <aside class="hero__card">
      <h2 class="hero__card-title">${esc(c.t(HOME.quickQuoteTitle))}</h2>
      <p class="hero__card-text">${esc(c.t(HOME.quickQuoteText))}</p>
      <ul class="hero__card-list">
        <li><svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg><a href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">${esc(SITE.phoneIntl)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
      </ul>
      <a class="btn btn--outline btn--block" href="${c.u("contact.html")}">${esc(c.t(UI.sendInquiry))}</a>
    </aside>
  </div>
</section>

<section class="stats">
  <div class="wrap stats__grid">
    ${SITE.stats.map((s) => `
    <div class="stats__item">
      <strong class="stats__value">${esc(s.value)}</strong>
      <span class="stats__label">${esc(c.t({ en: s.labelEn, zh: s.labelZh }))}</span>
    </div>`).join("\n    ")}
  </div>
</section>

<section class="culture-hero" id="culture" aria-labelledby="culture-h">
  <div class="culture-hero__media">${img(c, "scene/office-building", c.t(CULTURE.title), { w: 2400, h: 1350, sizes: "100vw", lazy: false })}</div>
  <div class="culture-hero__scrim"></div>
  <div class="wrap culture-hero__inner">
    <div class="culture-hero__main">
      <p class="culture-hero__kicker reveal">${esc(c.t(CULTURE.homeTitle))}</p>
      <h2 class="culture-hero__mission reveal reveal--pop" id="culture-h" style="--d:90ms">${stacked(c.t(CULTURE.mission))}</h2>
      <p class="culture-hero__note reveal" style="--d:170ms">${multi(c.t(CULTURE.missionNote))}</p>
      <div class="culture-hero__vision reveal" style="--d:240ms">
        <p class="culture-hero__label">${esc(c.t(CULTURE.visionTitle))}</p>
        <p class="culture-hero__vision-text">${stacked(c.t(CULTURE.vision))}</p>
        <p class="culture-hero__vision-note">${multi(c.t(CULTURE.visionNote))}</p>
      </div>
      <a class="culture-hero__link reveal" style="--d:320ms" href="${c.u("culture.html")}">${esc(c.t(CULTURE.aboutLink))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </div>
    <aside class="culture-hero__values reveal reveal--pop" style="--d:200ms">
      <p class="culture-hero__values-title">${esc(c.t(CULTURE.homeHabitsLabel))}</p>
      <ul class="culture-hero__list">
        ${CULTURE.values.map((v, i) => `<li class="culture-hero__value"><span class="culture-hero__num">0${i + 1}</span><span class="culture-hero__body"><span class="culture-hero__word">${esc(c.t(v))}</span><span class="culture-hero__def">${esc(c.pick(v, "text"))}</span></span></li>`).join("\n        ")}
      </ul>
      <p class="culture-hero__values-note">${esc(c.t(CULTURE.homeHabitsNote))}</p>
    </aside>
  </div>
</section>

<section class="section" id="products">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(HOME.productsTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.productsSubtitle))}</p>
      <a class="section__link" href="${c.u("products.html")}">${esc(c.t(UI.allProducts))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </header>
    <div class="grid grid--3">
${products}
    </div>
  </div>
</section>

<section class="section section--ink" id="why">
  <div class="wrap">
    <header class="section__head section__head--center">
      <h2 class="section__title">${esc(c.t(HOME.whyTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.whySubtitle))}</p>
    </header>
    <div class="why">
${why}
    </div>
  </div>
</section>

<section class="section" id="capability">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(HOME.capabilityTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.capabilitySubtitle))}</p>
      <a class="section__link" href="${c.u("capabilities.html")}">${esc(c.t(HOME.capabilityLink))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </header>
    <div class="gallery gallery--3">
${processCards}
    </div>
    <p class="gallery__hint">${esc(c.t(UI.galleryHint))}</p>
  </div>
</section>

<section class="section" id="certificates">
  <div class="wrap">
    <header class="section__head section__head--center">
      <h2 class="section__title">${esc(c.t(HOME.certsTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.certsSubtitle))}</p>
    </header>
    <div class="scanstrip">
${certScans}
    </div>
    <div class="center-cta">
      <a class="btn btn--primary" href="${c.u("certificates.html")}#scans">${esc(c.t(CERTIFICATES.allCta))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </div>
  </div>
</section>

<section class="section section--alt" id="featured">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(HOME.featuredTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.featuredSubtitle))}</p>
    </header>
    <div class="gallery gallery--6">
${featured}
    </div>
  </div>
</section>

<section class="section" id="factory">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(ABOUT.galleryTitle))}</h2>
      <p class="section__sub">${esc(c.t(ABOUT.galleryText))}</p>
    </header>
    <div class="gallery gallery--8">
${gallery}
    </div>
  </div>
</section>

<section class="section section--alt" id="news">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(HOME.newsTitle))}</h2>
      <p class="section__sub">${esc(c.t(HOME.newsSubtitle))}</p>
      <a class="section__link" href="${c.u("news.html")}">${esc(c.t(NEWS_META.allNews))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </header>
    <div class="news">
${news}
    </div>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}

<section class="section" id="inquiry">
  <div class="wrap inquiry">
    <div class="inquiry__aside">
      <h2>${esc(c.t(CONTACT.formTitle))}</h2>
      <p>${esc(c.t(CONTACT.lead))}</p>
      <ul class="inquiry__list">
        <li><svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg><a href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">${esc(SITE.phoneIntl)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg><span>${esc(c.hours)}</span></li>
      </ul>
    </div>
    <div class="inquiry__body">${inquiryForm(c, "home")}</div>
  </div>
</section>`;

  return page(c, {
    file: "index.html",
    active: nav("home"),
    title: c.t(HOME.metaTitle),
    desc: c.t(HOME.metaDesc),
    body,
  });
}

/* ---------------------------------------------------------------- 关于我们 */

function pageAbout(c) {
  const sections = ABOUT.sections.map((s) => {
    if (s.timeline) {
      return `
<section class="section" id="${s.id}">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(s.title))}</h2>
    <ol class="timeline">
      ${s.timeline.map((x) => `<li class="timeline__item reveal"><span class="timeline__year">${esc(x.year)}</span><p class="timeline__text">${esc(c.t(x))}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>`;
    }
    if (s.summaryLink) {
      return `
<section class="section section--alt" id="${s.id}">
  <div class="wrap">
    <div class="section__head">
      <h2 class="section__title">${esc(c.t(s.title))}</h2>
      <p class="section__sub">${esc(c.t(CULTURE.aboutIntro))}</p>
    </div>
    <div class="grid grid--5">
      ${CULTURE.values.map((v, i) => `<article class="card card--plain reveal reveal--pop" style="--d:${i * 70}ms"><span class="card__label">${esc(c.t(v))}</span><p class="card__text">${esc(c.pick(v, "text"))}</p></article>`).join("\n      ")}
    </div>
    <p class="center-cta">
      <a class="btn btn--outline" href="${c.u(s.summaryLink)}">${esc(c.t(CULTURE.aboutLink))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
    </p>
  </div>
</section>`;
    }
    if (s.id === "profile") {
      return `
<section class="section" id="${s.id}">
  <div class="wrap split">
    <div class="split__media">
      <figure class="gallery__item gallery__item--hero">
        <button class="gallery__btn" type="button" data-lb-group="about" data-lb-src="${c.a("img/about/gate.jpg")}" data-lb-cap="${esc(c.t({ en: "Company name wall at the plant entrance", zh: "公司招牌墙" }))}">
          ${img(c, "about/gate", c.t({ en: "Company name wall at the plant entrance", zh: "公司招牌墙" }), { w: 1600, h: 900, thumb: true, cls: "", sizes: "(max-width:900px) 92vw, 46vw" })}
        </button>
      </figure>
    </div>
    <div class="split__body">
      <h2 class="section__title">${esc(c.t(s.title))}</h2>
      ${s.paras.map((p) => `<p>${esc(c.t(p))}</p>`).join("\n      ")}
    </div>
  </div>
</section>`;
    }
    return `
<section class="section" id="${s.id}">
  <div class="wrap prose">
    <h2 class="section__title">${esc(c.t(s.title))}</h2>
    ${s.paras.map((p) => `<p>${esc(c.t(p))}</p>`).join("\n    ")}
  </div>
</section>`;
  }).join("\n");

  const gallery = Array.from({ length: 12 }, (_, i) => pad2(i + 1)).map((n, i) => `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="about" data-lb-src="${c.a(`img/gallery/factory-${n}.jpg`)}" data-lb-cap="${esc(c.t({ en: "Plant photo", zh: "厂区实拍" }))} ${i + 1}">
          ${img(c, `gallery/factory-${n}`, `${c.t({ en: "Plant photo", zh: "厂区实拍" })} ${i + 1}`, { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 25vw" })}
        </button>
      </figure>`).join("\n");

  const body = `
${banner(c, { title: c.t(ABOUT.title), sub: c.t(ABOUT.lead), base: "banner/banner-about", file: "about.html", crumbs: [] })}
<nav class="subnav" aria-label="${c.t({ en: "On this page", zh: "本页目录" })}">
  <div class="wrap subnav__inner">
    ${ABOUT.sections.map((s) => `<a class="subnav__link" href="#${s.id}">${esc(c.pick(s, "nav"))}</a>`).join("\n    ")}
    <a class="subnav__link" href="#gallery">${esc(c.t(ABOUT.galleryTitle))}</a>
  </div>
</nav>
${sections}

<section class="section section--alt" id="gallery">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(ABOUT.galleryTitle))}</h2>
    <p class="section__sub">${esc(c.t(ABOUT.galleryText))}</p>
    <div class="gallery gallery--4">
${gallery}
    </div>
    <p class="gallery__hint">${esc(c.t(UI.galleryHint))}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t({ en: "Plant at a glance", zh: "工厂速览" }))}</h2>
    <dl class="factlist">
      ${SITE.facts.map((f) => `<div class="factlist__row"><dt>${esc(c.t({ en: f.kEn, zh: f.kZh }))}</dt><dd>${esc(c.t({ en: f.vEn, zh: f.vZh }))}</dd></div>`).join("\n      ")}
    </dl>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "about.html",
    active: nav("about"),
    title: c.t(ABOUT.metaTitle),
    desc: c.t(ABOUT.metaDesc),
    ogImage: "banner/banner-about",
    body,
  });
}

/* ---------------------------------------------------------------- 企业文化 */

function pageCulture(c) {
  const photos = [
    ["training-01", "公司内部培训", "In-house training session"],
    ["training-02", "内部技术交流会", "Internal technical review"],
  ].map(([n, zh, en]) => `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="culture" data-lb-src="${c.a(`img/people/${n}.jpg`)}" data-lb-cap="${esc(c.t({ en, zh }))}">
          ${img(c, `people/${n}`, c.t({ en, zh }), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:760px) 92vw, (max-width:1024px) 46vw, 30vw" })}
        </button>
      </figure>`).join("");

  /* 数字带只在确有数字时出现，避免页面上留一排"—" */
  const statsFilled = CULTURE.stats.filter((s) => String(s.value || "").trim() !== "");

  const creed = (label, text, note, delay) => `
    <div class="creed__col reveal reveal--pop" style="--d:${delay}ms">
      <p class="creed__label">${esc(label)}</p>
      <p class="creed__text">${stacked(text)}</p>
      <p class="creed__note">${multi(note)}</p>
    </div>`;

  const body = `
${banner(c, { title: c.t(CULTURE.title), sub: c.t(CULTURE.lead), base: "scene/office-building", file: "culture.html", sectionCls: "banner--culture", w: 2400, h: 1350, crumbs: [{ file: "about.html", label: c.t(ABOUT.title) }] })}
<nav class="subnav" aria-label="${c.t({ en: "On this page", zh: "本页目录" })}">
  <div class="wrap subnav__inner">
    <a class="subnav__link" href="#creed">${esc(c.t({ en: "Mission and vision", zh: "使命与愿景" }))}</a>
    <a class="subnav__link" href="#habits">${esc(c.t(CULTURE.valuesTitle))}</a>
    <a class="subnav__link" href="#rules">${esc(c.t(CULTURE.principlesTitle))}</a>
    <a class="subnav__link" href="#people">${esc(c.t(CULTURE.peopleTitle))}</a>
    <a class="subnav__link" href="#hse">${esc(c.t(CULTURE.hseTitle))}</a>
  </div>
</nav>

<section class="section" id="creed">
  <div class="wrap">
    <div class="creed">
      ${creed(c.t(CULTURE.missionTitle), c.t(CULTURE.mission), c.t(CULTURE.missionNote), 0)}
      ${creed(c.t(CULTURE.visionTitle), c.t(CULTURE.vision), c.t(CULTURE.visionNote), 150)}
    </div>
  </div>
</section>

<section class="section section--alt" id="habits">
  <div class="wrap">
    <div class="section__head">
      <h2 class="section__title">${esc(c.t(CULTURE.valuesTitle))}</h2>
      <p class="section__sub">${esc(c.t(CULTURE.valuesNote))}</p>
    </div>
    <div class="grid grid--5">
      ${CULTURE.values.map((v, i) => `<article class="card card--plain reveal reveal--pop" style="--d:${i * 70}ms"><span class="card__label">${esc(c.t(v))}</span><p class="card__text">${esc(c.pick(v, "text"))}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section" id="rules">
  <div class="wrap">
    <div class="section__head">
      <h2 class="section__title">${esc(c.t(CULTURE.principlesTitle))}</h2>
      <p class="section__sub">${esc(c.t(CULTURE.principlesNote))}</p>
    </div>
    <div class="grid grid--3">
      ${CULTURE.principles.map((p, i) => `<article class="card card--plain card--rule reveal reveal--pop" style="--d:${(i % 3) * 90}ms">
        <span class="card__ico"><svg class="ico" aria-hidden="true"><use href="#${p.icon}"></use></svg></span>
        <h3 class="card__title">${esc(c.t(p))}</h3>
        <p class="card__text">${esc(c.pick(p, "text"))}</p>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section--alt" id="people">
  <div class="wrap split">
    <div class="split__media">
      <div class="people-photos reveal reveal--pop">${photos}</div>
    </div>
    <div class="split__body">
      <h2 class="section__title">${esc(c.t(CULTURE.peopleTitle))}</h2>
      <p>${esc(c.t(CULTURE.peopleText))}</p>
      ${statsFilled.length ? `<div class="numband reveal reveal--pop" style="--d:120ms">
        ${statsFilled.map((s) => `<div class="numband__item"><span class="numband__v">${esc(s.value)}</span><span class="numband__l">${esc(c.t({ en: s.labelEn, zh: s.labelZh }))}</span></div>`).join("\n        ")}
      </div>
      <p class="numband__note">${esc(c.t(CULTURE.peopleNote))}</p>` : ""}
      <h3 class="mini-title">${esc(c.t(CULTURE.trainingTitle))}</h3>
      <ul class="ticklist reveal reveal--pop" style="--d:200ms">
        ${CULTURE.training.map((x) => `<li>${esc(c.t(x))}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

<section class="section" id="hse">
  <div class="wrap split">
    <div class="split__body">
      <h2 class="section__title">${esc(c.t(CULTURE.hseTitle))}</h2>
      <p>${esc(c.t(CULTURE.hseText))}</p>
    </div>
    <div class="split__media">
      <ul class="ticklist ticklist--lg reveal reveal--pop" style="--d:120ms">
        ${CULTURE.hse.map((x) => `<li>${esc(c.t(x))}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

${ctaBand(c, { title: c.t(CULTURE.ctaTitle), text: c.t(CULTURE.ctaText), btnLabel: c.t(CULTURE.ctaBtn) })}`;

  return page(c, {
    file: "culture.html",
    active: nav("culture"),
    title: c.t(CULTURE.metaTitle),
    desc: c.t(CULTURE.metaDesc),
    ogImage: "banner/banner-about",
    body,
  });
}

/* ------------------------------------------------------------------ 产品 */

function pageProducts(c) {
  const cards = PRODUCTS.map((p) => `
      <article class="card card--product" data-cat="${esc(c.t(p.name))}" data-code="${p.code}">
        <a class="card__media" href="${c.u(`product-${p.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, `products/${p.slug}/01`, c.t(p.name), { w: 1200, h: 900, thumb: true, cls: "card__img", sizes: "(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw" })}
        </a>
        <div class="card__body">
          <span class="tag">${p.code}</span>
          <h3 class="card__title"><a href="${c.u(`product-${p.slug}.html`)}">${esc(c.t(p.name))}</a></h3>
          <p class="card__text">${esc(c.t(p.tagline))}</p>
          <ul class="card__list">
            ${p.groups.map((g) => `<li>· ${esc(c.t(g.title))}</li>`).join("\n            ")}
          </ul>
          <span class="card__link">${esc(c.t(UI.viewDetails))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></span>
        </div>
      </article>`).join("\n");

  const body = `
${banner(c, { title: c.t(CATEGORIES_TITLE), sub: c.t(CATEGORIES_LEAD), base: "banner/banner-products", file: "products.html", crumbs: [] })}
<section class="section">
  <div class="wrap">
    <div class="grid grid--3 grid--cats">
${cards}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(GEO.sourcing.title))}</h2>
      <p class="section__sub">${esc(c.t(GEO.sourcing.lead))}</p>
    </header>
    ${dataTable(c, GEO.sourcing)}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(GEO.ironCompare.title))}</h2>
    </header>
    ${dataTable(c, GEO.ironCompare)}
  </div>
</section>

<section class="section section--alt">
  <div class="wrap prose">
    <h2 class="section__title">${esc(c.t({ en: "Cannot find your part?", zh: "找不到你的零件？" }))}</h2>
    <p>${esc(c.t({
      en: "The categories above cover our regular range. A large share of our work is custom: drawing review, tooling, first-article approval and then series production. Send a drawing and we will come back within two working days with feasibility, a material recommendation and an indicative price.",
      zh: "以上是按应用场景划分的常规产品线。我们大量工作其实是为客户定制零件：从图纸评审、模具制作到首件确认与批量交付。把图纸发过来，我们会在两个工作日内回复可行性、材质建议与价格区间。",
    }))}</p>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "products.html",
    active: nav("products"),
    title: c.t({ en: "Products | Castings & Machined Parts — FAMED Botou Plant", zh: "产品中心 | 铸造与机加工零部件 — 菲美得泊头基地" }),
    desc: c.t(CATEGORIES_LEAD),
    ogImage: "banner/banner-products",
    body,
  });
}

function pageProduct(c, p) {
  const base = (n) => `products/${p.slug}/${pad2(n)}`;
  const first = base(p.groups[0].imgs[0]);

  // 子组导航
  const groupNav = `<nav class="subnav" aria-label="${c.t({ en: "On this page", zh: "本页目录" })}">
  <div class="wrap subnav__inner">
    ${p.groups.map((g, i) => `<a class="subnav__link" href="#g${i + 1}">${esc(c.t(g.title))}</a>`).join("\n    ")}
    <a class="subnav__link" href="#specs">${esc(c.t({ en: "Specifications", zh: "技术参数" }))}</a>
    <a class="subnav__link" href="#applications">${esc(c.t({ en: "Applications", zh: "应用领域" }))}</a>
  </div>
</nav>`;

  const groups = p.groups.map((g, gi) => `
<section class="section${gi % 2 ? " section--alt" : ""}" id="g${gi + 1}">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(g.title))}</h2>
      <p class="section__sub">${esc(c.t(g.text))}</p>
    </header>
    <div class="gallery gallery--3">
      ${g.imgs.map((n) => `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="${p.slug}-${gi + 1}" data-lb-src="${c.a(`img/${base(n)}.jpg`)}" data-lb-cap="${esc(c.t(g.title))}">
          ${img(c, base(n), c.t(g.title), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 30vw" })}
        </button>
      </figure>`).join("\n      ")}
    </div>
  </div>
</section>`).join("\n");

  const related = PRODUCTS.filter((x) => x.slug !== p.slug).map((x) => `
      <article class="card card--product card--sm">
        <a class="card__media" href="${c.u(`product-${x.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, `products/${x.slug}/01`, c.t(x.name), { w: 1200, h: 900, thumb: true, cls: "card__img", sizes: "(max-width:640px) 90vw, 46vw" })}
        </a>
        <div class="card__body">
          <h3 class="card__title"><a href="${c.u(`product-${x.slug}.html`)}">${esc(c.t(x.name))}</a></h3>
          <p class="card__text">${esc(c.t(x.tagline))}</p>
        </div>
      </article>`).join("\n");

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: c.t(p.name),
    description: c.t(p.tagline),
    image: `${SITE.domain}/assets/img/products/${p.slug}/01.jpg`,
    brand: { "@type": "Brand", name: "FAMED" },
    manufacturer: { "@type": "Organization", name: c.name },
    material: c.t(p.specs[0].v),
    category: c.t(CATEGORIES_TITLE),
    /* 页面上已经公示的规格，同步成结构化属性，便于检索侧按"材质/单重/尺寸"匹配 */
    ...(p.specs?.length
      ? {
          additionalProperty: p.specs.map((s) => ({
            "@type": "PropertyValue",
            name: c.t(s.k),
            value: c.t(s.v),
          })),
        }
      : {}),
  };

  const body = `
${banner(c, {
  title: c.t(p.name), sub: c.t(p.tagline), base: "banner/banner-products", file: `product-${p.slug}.html`,
  crumbs: [{ file: "products.html", label: c.t(CATEGORIES_TITLE) }],
})}
${groupNav}
<section class="section">
  <div class="wrap split">
    <div class="split__media">
      <figure class="gallery__item gallery__item--hero">
        <button class="gallery__btn" type="button" data-lb-group="${p.slug}-1" data-lb-src="${c.a(`img/${first}.jpg`)}" data-lb-cap="${esc(c.t(p.name))}">
          ${img(c, first, c.t(p.name), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:900px) 92vw, 46vw" })}
        </button>
      </figure>
    </div>
    <div class="split__body">
      <span class="tag">${p.code}</span>
      <h2 class="section__title">${esc(c.t(p.name))}</h2>
      ${p.intro.map((x) => `<p>${esc(c.t(x))}</p>`).join("\n      ")}
      <ul class="ticks">
        ${p.typical.slice(0, 5).map((a) => `<li><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>${esc(c.t(a))}</li>`).join("\n        ")}
      </ul>
      <div class="split__actions">
        <a class="btn btn--primary" href="${c.u("contact.html")}">${esc(c.t(UI.getQuote))}</a>
        <a class="btn btn--outline" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">
          <svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg>${esc(c.t(UI.whatsapp))}</a>
      </div>
    </div>
  </div>
</section>

${groups}

<section class="section section--alt">
  <div class="wrap" id="specs">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(p.typicalTitle))}</h2>
    </header>
    <ul class="chips">
      ${p.typical.map((x) => `<li class="chip">${esc(c.t(x))}</li>`).join("\n      ")}
    </ul>
    <h2 class="section__title" style="margin-top:44px">${esc(c.t({ en: "Specifications", zh: "技术参数" }))}</h2>
    <dl class="speclist">
      ${p.specs.map((s) => `<div class="speclist__row"><dt>${esc(c.t(s.k))}</dt><dd>${esc(c.t(s.v))}</dd></div>`).join("\n      ")}
      <div class="speclist__row"><dt>${esc(c.t({ en: "Minimum order", zh: "起订量" }))}</dt><dd>${esc(c.t(p.moq))}</dd></div>
    </dl>
    <p class="note">${esc(c.t({
      en: "Values above are our regular range; the drawing and technical specification agreed with you take precedence.",
      zh: "以上参数为常规范围，实际以双方确认的图纸与技术要求为准。",
    }))}</p>
    <h2 class="section__title" style="margin-top:44px">${esc(c.t(GEO.productFacts.title))}</h2>
    ${dataTable(c, GEO.productFacts)}
  </div>
</section>

<section class="section" id="applications">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t({ en: "Applications", zh: "应用领域" }))}</h2>
    <ul class="ticks ticks--grid">
      ${p.applications.map((a) => `<li><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>${esc(c.t(a))}</li>`).join("\n      ")}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(UI.relatedProducts))}</h2>
    <div class="grid grid--3 grid--tight">
${related}
    </div>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}
<script type="application/ld+json">${ldSafe(productLd)}</script>`;

  return page(c, {
    file: `product-${p.slug}.html`,
    active: { ...nav("products"), file: `product-${p.slug}.html` },
    title: `${c.t(p.name)} | FAMED`,
    /* 一句话卖点 + 首段概述，中间补句号，避免两段文字黏在一起 */
    desc: `${c.t(p.tagline).replace(/[.。!！?？]$/, "")}. ${c.t(p.intro[0])}`,
    ogImage: `products/${p.slug}/01`,
    body,
  });
}

/* ---------------------------------------------------------------- 制造能力 */

function pageCapabilities(c) {
  const flow = CAPABILITIES.flow.map((f) => `
      <li class="flow__item">
        <span class="flow__no">${f.no}</span>
        <h3 class="flow__title">${esc(c.t(f))}</h3>
        <p class="flow__text">${esc(c.pick(f, "text"))}</p>
      </li>`).join("\n");

  const groups = [
    { key: "scan", en: "3D scanning &amp; verification", zh: "三维扫描与验证", n: 3 },
    { key: "foam-forming", en: "Foam pattern moulding", zh: "发泡成型", n: 3 },
    { key: "pattern", en: "Pattern assembly", zh: "白模修整与组装", n: 3 },
    { key: "slurry", en: "Refractory coating &amp; drying", zh: "涂料与烘干", n: 3 },
    { key: "pouring", en: "Moulding &amp; pouring", zh: "造型与浇注", n: 3 },
    { key: "cleaning", en: "Cleaning &amp; heat treatment", zh: "清理与热处理", n: 3 },
    { key: "machining", en: "Machining", zh: "机加工", n: 3 },
    { key: "paint", en: "Coating, inspection &amp; packing", zh: "涂装、检测与包装", n: 3 },
  ];
  const gtitle = (g) => c.t({ en: g.en, zh: g.zh }).replace(/&amp;/g, c.isZh ? "与" : "and");
  const photoGroups = groups.map((g) => {
    // 注意：process 目录下的文件名为 <工序>-1.jpg …（无补零），与 build_assets.py 保持一致
    const items = Array.from({ length: g.n }, (_, i) => String(i + 1)).map((n, i) => `
        <figure class="gallery__item">
          <button class="gallery__btn" type="button" data-lb-group="${g.key}" data-lb-src="${c.a(`img/process/${g.key}-${n}.jpg`)}" data-lb-cap="${esc(gtitle(g))} ${i + 1}">
            ${img(c, `process/${g.key}-${n}`, `${gtitle(g)} ${i + 1}`, { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 30vw" })}
          </button>
        </figure>`).join("\n");
    return `
    <div class="procg">
      <h3 class="procg__title">${gtitle(g)}</h3>
      <div class="gallery gallery--3 gallery--tight">
${items}
      </div>
    </div>`;
  }).join("\n");

  const materials = CAPABILITIES.materials.map((m) => `
      <article class="card card--plain">
        <h3 class="card__title">${esc(c.t(m))}</h3>
        <p class="card__text">${esc(c.t(m.items))}</p>
      </article>`).join("\n");

  const body = `
${banner(c, { title: c.t(CAPABILITIES.title), sub: c.t(CAPABILITIES.lead), base: "banner/banner-capabilities", file: "capabilities.html", crumbs: [] })}

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(CAPABILITIES.flowTitle))}</h2>
      <p class="section__sub">${esc(c.t(CAPABILITIES.flowText))}</p>
    </header>
    <ol class="flow">
${flow}
    </ol>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t({ en: "Process photos", zh: "各工序实拍" }))}</h2>
${photoGroups}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(CAPABILITIES.equipmentTitle))}</h2>
      <p class="section__sub">${esc(c.t(CAPABILITIES.equipmentText))}</p>
    </header>
    ${dataTable(c, {
      title: GEO.equipmentTitle,
      head: [
        { en: "Area", zh: "区域 / 环节" },
        { en: "Equipment and parameters", zh: "设备与参数" },
      ],
      rows: CAPABILITIES.equipment.map((e) => [
        { en: e.kEn, zh: e.kZh },
        { en: e.vEn, zh: e.vZh },
      ]),
    })}
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(CAPABILITIES.materialTitle))}</h2>
    <div class="grid grid--2">
${materials}
    </div>
    <p class="note">${esc(c.t(CAPABILITIES.materialNote))}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(GEO.lostFoamVsSand.title))}</h2>
    </header>
    ${dataTable(c, GEO.lostFoamVsSand)}
  </div>
</section>

<section class="section section--alt">
  <div class="wrap prose">
    <h2 class="section__title">${esc(c.t(GEO.oneSupplier.title))}</h2>
    <p>${esc(c.t(GEO.oneSupplier.text))}</p>
    <ul class="ticks">
      ${GEO.oneSupplier.points.map((x) => `<li><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>${esc(c.t(x))}</li>`).join("\n      ")}
    </ul>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "capabilities.html",
    active: nav("capabilities"),
    title: c.t(CAPABILITIES.metaTitle),
    desc: c.t(CAPABILITIES.metaDesc),
    ogImage: "banner/banner-capabilities",
    body,
  });
}

/* ---------------------------------------------------------------- 质量控制 */

function pageQuality(c) {
  const points = QUALITY.points.map((p, i) => `
      <article class="card card--step reveal">
        <span class="card__no">${pad2(i + 1)}</span>
        <h3 class="card__title">${esc(c.t(p))}</h3>
        <p class="card__text">${esc(c.pick(p, "text"))}</p>
      </article>`).join("\n");

  const body = `
${banner(c, { title: c.t(QUALITY.title), sub: c.t(QUALITY.lead), base: "banner/banner-quality", file: "quality.html", crumbs: [] })}

<section class="section">
  <div class="wrap split split--media-right">
    <div class="split__body">
      <h2 class="section__title">${esc(c.t(QUALITY.systemTitle))}</h2>
      <p>${esc(c.t(QUALITY.systemText))}</p>
      <ul class="ticks">
        ${["GB/T 19001-2016 / ISO 9001:2015", c.t({ en: "Covering design and manufacture of castings and machined parts", zh: "覆盖铸件与加工件的设计与制造" }), c.t({ en: "Currently valid; copy available on request", zh: "证书在有效期内，可应要求提供" })].map((x) => `<li><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>${esc(x)}</li>`).join("\n        ")}
      </ul>
    </div>
    <div class="split__media">
      <figure class="gallery__item gallery__item--hero">
        <button class="gallery__btn" type="button" data-lb-group="qa" data-lb-src="${c.a("img/quality/scan-box.jpg")}" data-lb-cap="${esc(c.t({ en: "3D scan inspection of a large housing casting", zh: "大型箱体铸件三维扫描检测" }))}">
          ${img(c, "quality/scan-box", c.t({ en: "3D scan inspection of a large housing casting", zh: "大型箱体铸件三维扫描检测" }), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:900px) 92vw, 46vw" })}
        </button>
      </figure>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(QUALITY.pointsTitle))}</h2>
    <div class="grid grid--3">
${points}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(QUALITY.equipmentTitle))}</h2>
      <p class="section__sub">${esc(c.t(QUALITY.equipmentNote))}</p>
    </header>
    <ul class="chips">
      ${QUALITY.equipment.map((e) => `<li class="chip">${esc(c.t(e))}</li>`).join("\n      ")}
    </ul>
    <div class="gallery gallery--3 gallery--wide-media">
      ${[
        ["scan-box", "大型箱体铸件三维扫描检测", "3D scan inspection of a housing casting"],
        ["scan-hoist", "吊运状态下的大型箱体铸件三维扫描", "3D scanning of a housing casting under the crane"],
        ["scan-hand", "手持式三维激光扫描铸钢件", "Handheld 3D laser scanning of a steel casting"],
        ["record", "喷涂后检验记录", "Inspection record being taken after coating"],
        ["packing", "成品缠绕膜包装待运", "Finished casting wrapped for shipment"],
      ].map(([n, zh, en]) => `
      <figure class="gallery__item">
        <button class="gallery__btn" type="button" data-lb-group="qa" data-lb-src="${c.a(`img/quality/${n}.jpg`)}" data-lb-cap="${esc(c.t({ en, zh }))}">
          ${img(c, `quality/${n}`, c.t({ en, zh }), { w: 1200, h: 900, thumb: true, cls: "", sizes: "(max-width:640px) 46vw, 30vw" })}
        </button>
      </figure>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(QUALITY.standardsTitle))}</h2>
    <dl class="speclist">
      ${QUALITY.standards.map((s) => `<div class="speclist__row"><dt>${esc(c.t(s))}</dt><dd>${esc(c.pick(s, "v"))}</dd></div>`).join("\n      ")}
    </dl>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <header class="section__head">
      <h2 class="section__title">${esc(c.t(GEO.documents.title))}</h2>
    </header>
    ${dataTable(c, GEO.documents)}
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "quality.html",
    active: nav("quality"),
    title: c.t(QUALITY.metaTitle),
    desc: c.t(QUALITY.metaDesc),
    ogImage: "banner/banner-quality",
    body,
  });
}

/* ---------------------------------------------------------------- 应用领域 */

function pageApplications(c) {
  const items = APPLICATIONS.items.map((a) => `
      <article class="appcard reveal">
        <span class="appcard__icon"><svg class="ico ico--lg" aria-hidden="true"><use href="#i-${a.icon}"></use></svg></span>
        <h3 class="appcard__title">${esc(c.t(a))}</h3>
        <p class="appcard__text">${esc(c.pick(a, "text"))}</p>
      </article>`).join("\n");

  const body = `
${banner(c, { title: c.t(APPLICATIONS.title), sub: c.t(APPLICATIONS.lead), base: "banner/banner-applications", file: "applications.html", crumbs: [] })}

<section class="section">
  <div class="wrap">
    <div class="appgrid">
${items}
    </div>
    <p class="note">${esc(c.t(APPLICATIONS.note))}</p>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t({ en: "Typical parts by industry", zh: "典型零件" }))}</h2>
    <div class="grid grid--3">
      ${PRODUCTS.map((p) => `
      <article class="card card--product card--sm">
        <a class="card__media" href="${c.u(`product-${p.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, `products/${p.slug}/02`, c.t(p.name), { w: 1200, h: 900, thumb: true, cls: "card__img", sizes: "(max-width:640px) 90vw, 30vw" })}
        </a>
        <div class="card__body">
          <h3 class="card__title"><a href="${c.u(`product-${p.slug}.html`)}">${esc(c.t(p.name))}</a></h3>
          <p class="card__text">${esc(c.t(p.tagline))}</p>
        </div>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

${ctaBand(c, { title: c.t(APPLICATIONS.ctaTitle), text: c.t(APPLICATIONS.ctaText) })}`;

  return page(c, {
    file: "applications.html",
    active: nav("applications"),
    title: c.t(APPLICATIONS.metaTitle),
    desc: c.t(APPLICATIONS.metaDesc),
    ogImage: "banner/banner-applications",
    body,
  });
}

/* ---------------------------------------------------------------- 资质荣誉 */

function pageCertificates(c) {
  const honoured = CERTIFICATES.honoured.map((x) => `
      <div class="speclist__row">
        <dt>${esc(c.t({ en: x.titleEn, zh: x.titleZh }))}${x.year && x.year !== "—" ? `<span class="speclist__year">${esc(x.year)}</span>` : ""}</dt>
        <dd>${esc(c.t({ en: x.descEn, zh: x.descZh }))}${scanLink(c, x.img)}</dd>
      </div>`).join("\n      ");

  const compliance = CERTIFICATES.compliance.map((x) => `
      <div class="speclist__row">
        <dt>${esc(c.t({ en: x.titleEn, zh: x.titleZh }))}</dt>
        <dd>${esc(c.t({ en: x.descEn, zh: x.descZh }))}${scanLink(c, x.img)}</dd>
      </div>`).join("\n      ");

  const scans = CERTIFICATES.scans.map((s) => scanFigure(c, s)).join("\n");

  const patents = CERTIFICATES.patents.map((p) => `
      <tr>
        <td>${esc(c.t({ en: p.titleEn, zh: p.titleZh }))}</td>
        <td>${esc(p.id)}</td>
        <td>${esc(p.date)}</td>
      </tr>`).join("\n      ");

  const body = `
${banner(c, { title: c.t(CERTIFICATES.title), sub: c.t(CERTIFICATES.lead), base: "banner/banner-certificates", file: "certificates.html", crumbs: [] })}

<section class="section">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(CERTIFICATES.honouredTitle))}</h2>
    <dl class="speclist">
      ${honoured}
    </dl>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title" id="scans">${esc(c.t(CERTIFICATES.scansTitle))}</h2>
    <p class="section__sub">${esc(c.t(CERTIFICATES.scansLead))}</p>
    <div class="scangrid">
${scans}
    </div>
    <p class="note">${esc(c.t(CERTIFICATES.docsNote))}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(CERTIFICATES.complianceTitle))}</h2>
    <dl class="speclist">
      ${compliance}
    </dl>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(CERTIFICATES.patentsTitle))}</h2>
    <p class="section__sub">${esc(c.t(CERTIFICATES.patentsText))}</p>
    <div class="tablescroll">
      <table class="table">
        <thead>
          <tr>
            <th>${esc(c.t({ en: "Patent", zh: "专利名称" }))}</th>
            <th>${esc(c.t({ en: "Publication no.", zh: "授权公告号" }))}</th>
            <th>${esc(c.t({ en: "Granted", zh: "授权日期" }))}</th>
          </tr>
        </thead>
        <tbody>
      ${patents}
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "certificates.html",
    active: nav("certificates"),
    title: c.t(CERTIFICATES.metaTitle),
    desc: c.t(CERTIFICATES.metaDesc),
    ogImage: "banner/banner-certificates",
    body,
  });
}

/* ---------------------------------------------------------------- 新闻资讯 */

function pageNews(c) {
  const list = visibleNews(c.lang);
  const items = list.map((n) => `
      <article class="news__item" data-category="${esc(n.category)}">
        <a class="news__media" href="${c.u(`news-${n.slug}.html`)}" tabindex="-1" aria-hidden="true">
          ${img(c, n.image, c.t(n.title), { w: 1600, h: 900, thumb: true, cls: "", sizes: "(max-width:768px) 92vw, 46vw" })}
        </a>
        <div class="news__body">
          <p class="news__meta"><time datetime="${n.date}">${esc(c.t(n.dateText))}</time> · ${esc(c.t(NEWS_META.categoryLabel[n.category]))}</p>
          <h2 class="news__title"><a href="${c.u(`news-${n.slug}.html`)}">${esc(c.t(n.title))}</a></h2>
          <p class="news__text">${esc(c.t(n.summary))}</p>
          <a class="card__link" href="${c.u(`news-${n.slug}.html`)}">${esc(c.t(NEWS_META.readMore))}<svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
        </div>
      </article>`).join("\n");

  /* 分类筛选：只渲染"确实有内容"的分类；没有 JS 时全部条目照常显示 */
  const used = NEWS_CATEGORIES.filter((k) => list.some((n) => n.category === k));
  const chips = used.length > 1
    ? `
    <nav class="chips chips--filter" aria-label="${esc(c.t(NEWS_META.filterLabel))}">
      <button class="chip is-active" type="button" data-news-filter="all" aria-pressed="true">${esc(c.t(NEWS_META.filterAll))}<span class="chip__n">${list.length}</span></button>
${used.map((k) => `      <button class="chip" type="button" data-news-filter="${esc(k)}" aria-pressed="false">${esc(c.t(NEWS_META.categoryLabel[k]))}<span class="chip__n">${list.filter((n) => n.category === k).length}</span></button>`).join("\n")}
    </nav>`
    : "";

  const body = `
${banner(c, { title: c.t(NEWS_META.title), sub: c.t(NEWS_META.lead), base: "banner/banner-news", file: "news.html", crumbs: [] })}
<section class="section">
  <div class="wrap">
${chips}
    <div class="news news--list">
${items}
    </div>
    <p class="news__empty" hidden>${esc(c.t(NEWS_META.emptyText))}</p>
    <p class="note">${esc(c.t(NEWS_META.disclaimer))}</p>
    <p class="note">${esc(c.t(NEWS_META.sourceNote))}</p>
  </div>
</section>
${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: "news.html",
    active: nav("news"),
    title: c.t(NEWS_META.metaTitle),
    desc: c.t(NEWS_META.metaDesc),
    ogImage: "banner/banner-news",
    body,
  });
}

function pageNewsItem(c, n) {
  /* 相关阅读：同分类优先，其余按时间补齐——相关性更高的内链对收录与读物体验都更好 */
  const pool = visibleNews(c.lang).filter((x) => x.slug !== n.slug);
  const others = [
    ...pool.filter((x) => x.category === n.category),
    ...pool.filter((x) => x.category !== n.category),
  ].slice(0, 3).map((x) => `
      <li class="mininews"><a href="${c.u(`news-${x.slug}.html`)}">
        <time datetime="${x.date}">${esc(c.t(x.dateText))}</time>
        <span>${esc(c.t(x.title))}</span></a></li>`).join("\n      ");

  /* 行业动态必须标注来源：既是对读者的交代，也是对"摘抄"这条线的合规兜底 */
  const sources = sourcesOf(n);
  const source = sources.length
    ? `
    <p class="article__source">
      <span class="article__source-label">${esc(c.t(NEWS_META.sourceLabel))}</span>
${sources.map((s) => `      <a href="${esc(s.url)}" target="_blank" rel="nofollow noopener">${esc(c.t(s.name))}</a>${s.date ? `<span class="article__source-date"> · ${esc(s.date)}</span>` : ""}`).join("<br>\n")}
    </p>`
    : "";

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: c.t(n.title),
    description: c.t(n.summary),
    datePublished: publishDate(n),
    dateModified: n.updated || publishDate(n),
    author: { "@type": "Organization", name: c.name, url: SITE.domain },
    inLanguage: c.meta.hreflang,
    mainEntityOfPage: c.canon(`news-${n.slug}.html`),
    url: c.canon(`news-${n.slug}.html`),
    image: `${SITE.domain}/assets/img/${n.image}.jpg`,
    articleSection: c.t(NEWS_META.categoryLabel[n.category]),
    publisher: {
      "@type": "Organization",
      name: c.name,
      logo: { "@type": "ImageObject", url: `${SITE.domain}/assets/img/brand/logo-mark-square.png` },
    },
    ...(sources.length
      ? { citation: sources.map((s) => ({ "@type": "CreativeWork", name: c.t(s.name), url: s.url })) }
      : {}),
  };

  /* 正文配图：插在指定段落之后，点击进灯箱（同一篇文章的图为一组） */
  const figures = n.figures || [];
  const charts = n.charts || [];
  const prose = n.body.map((p, i) => {
    const figs = figures
      .filter((f) => (f.after || 1) === i + 1)
      .map((f) => `
      <figure class="prose__figure">
        <button class="prose__zoom" type="button" data-lb-group="news-${n.slug}" data-lb-src="${c.a(`img/${f.img}.jpg`)}" data-lb-cap="${esc(c.t(f.caption))}">
          ${img(c, f.img, c.t(f.caption), { w: f.w, h: f.h, thumb: true, cls: "prose__img", sizes: "(max-width: 900px) 92vw, 720px" })}
        </button>
        <figcaption class="prose__cap">${esc(c.t(f.caption))}</figcaption>
      </figure>`).join("");
    const chs = charts
      .filter((x) => (x.after || 1) === i + 1)
      .map((x) => chart(c, x)).join("");
    return `<p>${esc(c.t(p))}</p>${figs}${chs}`;
  }).join("\n      ");

  const body = `
${banner(c, {
  title: c.t(n.title), sub: c.t(n.summary), base: n.image, file: `news-${n.slug}.html`,
  w: n.imageW || 2000, h: n.imageH || 800,
  crumbs: [{ file: "news.html", label: c.t(NEWS_META.title) }],
})}
<section class="section">
  <div class="wrap article">
    <p class="article__meta">
      <time datetime="${n.date}">${esc(c.t(n.dateText))}</time>
      <span class="tag">${esc(c.t(NEWS_META.categoryLabel[n.category]))}</span>
    </p>
    <!-- 正文与来源同属左栏：分开放进两个网格单元会让来源被自动排到右侧窄栏里 -->
    <div class="article__main">
      <div class="prose">
        ${prose}
      </div>
${source}
    </div>
    <aside class="article__aside">
      <h2 class="article__aside-title">${esc(c.t(NEWS_META.allNews))}</h2>
      <ul class="mininews-list">
      ${others}
      </ul>
    </aside>
  </div>
</section>
${ctaBand(c, { title: c.t(HOME.ctaTitle), text: c.t(HOME.ctaText) })}`;

  return page(c, {
    file: `news-${n.slug}.html`,
    active: { ...nav("news"), file: `news-${n.slug}.html` },
    title: `${c.t(n.title)} | FAMED`,
    desc: c.t(n.summary),
    ogImage: n.image,
    ogType: "article",
    extraLd: [articleLd],
    alts: n.langs || null,
    body,
  });
}

/* ---------------------------------------------------------------- 常见问题 */

function pageFaq(c) {
  const items = FAQ.items.map((f, i) => `
      <div class="acc__item" ${i === 0 ? 'data-open="true"' : ""}>
        <h2 class="acc__h">
          <button class="acc__q" type="button" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="faq-p-${i}" id="faq-q-${i}">
            <span>${esc(c.t(f.q))}</span>
            <svg class="ico ico--chev" aria-hidden="true"><use href="#i-chev"></use></svg>
          </button>
        </h2>
        <div class="acc__a${i === 0 ? "" : " is-closed"}" id="faq-p-${i}" role="region" aria-labelledby="faq-q-${i}">
          <p>${esc(c.t(f.a))}</p>
        </div>
      </div>`).join("\n");

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.items.map((f) => ({
      "@type": "Question",
      name: c.t(f.q),
      acceptedAnswer: { "@type": "Answer", text: c.t(f.a) },
    })),
  };

  const body = `
${banner(c, { title: c.t(FAQ.title), sub: c.t(FAQ.lead), base: "banner/banner-faq", file: "faq.html", crumbs: [] })}
<section class="section">
  <div class="wrap faqwrap">
    <div class="acc">
${items}
    </div>
    <aside class="faqside">
      <h2 class="faqside__title">${esc(c.t(FAQ.stillTitle))}</h2>
      <p class="faqside__text">${esc(c.t(FAQ.stillText))}</p>
      <ul class="inquiry__list">
        <li><svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg><a href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">${esc(SITE.phoneIntl)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
        <li><svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
      </ul>
      <a class="btn btn--primary btn--block" href="${c.u("contact.html")}">${esc(c.t(UI.sendInquiry))}</a>
    </aside>
  </div>
</section>
<script type="application/ld+json">${ldSafe(faqLd)}</script>`;

  return page(c, {
    file: "faq.html",
    active: nav("faq"),
    title: c.t(FAQ.metaTitle),
    desc: c.t(FAQ.metaDesc),
    ogImage: "banner/banner-faq",
    body,
  });
}

/* ---------------------------------------------------------------- 联系我们 */

function pageContact(c) {
  const body = `
${banner(c, { title: c.t(CONTACT.title), sub: c.t(CONTACT.lead), base: "banner/banner-contact", file: "contact.html", crumbs: [] })}

<section class="section">
  <div class="wrap contact">
    <div class="contact__main">
      <h2 class="section__title">${esc(c.t(CONTACT.formTitle))}</h2>
      ${inquiryForm(c, "contact")}
    </div>
    <aside class="contact__side">
      <h2 class="section__title">${esc(c.t(CONTACT.infoTitle))}</h2>
      <ul class="contact-list">
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-phone"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.phone))}</strong>
            <a href="tel:${SITE.phoneIntl.replace(/\s/g, "")}">${esc(SITE.phoneIntl)}</a>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.whatsapp))}</strong>
            <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${esc(SITE.phoneIntl)}</a>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-mail"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.email))}</strong>
            <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-pin"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.plant))}</strong>
            <span>${esc(c.plant)}</span>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-doc"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.office))}</strong>
            <span>${esc(c.reg)} · ${esc(SITE.postcode)}</span>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.hours))}</strong>
            <span>${esc(c.hours)}</span>
          </span>
        </li>
        <li>
          <span class="contact-list__ico"><svg class="ico" aria-hidden="true"><use href="#i-target"></use></svg></span>
          <span class="contact-list__body">
            <strong>${esc(c.t(CONTACT.infoLabels.coords))}</strong>
            <span>${esc(SITE.coordText)}</span>
          </span>
        </li>
      </ul>
      <p class="note">${esc(c.t(CONTACT.contactPersonNote))}</p>
    </aside>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <h2 class="section__title">${esc(c.t(CONTACT.mapTitle))}</h2>
    <div class="mapbox" data-map data-lat="${SITE.lat}" data-lng="${SITE.lng}">
      <div class="mapbox__placeholder">
        <svg class="ico ico--xl" aria-hidden="true"><use href="#i-pin"></use></svg>
        <p class="mapbox__addr">${esc(c.plant)}</p>
        <p class="mapbox__coords">${esc(SITE.coordText)}</p>
        <p class="mapbox__note">${esc(c.t(UI.mapNote))}</p>
        <button class="btn btn--primary" type="button" data-map-load>${esc(c.t(UI.mapLoad))}</button>
        <a class="btn btn--outline" href="https://www.google.com/maps/search/?api=1&amp;query=${SITE.lat},${SITE.lng}" target="_blank" rel="noopener">${esc(c.t(UI.openInMaps))}</a>
      </div>
    </div>
    <div class="visit">
      <h3 class="visit__title">${esc(c.t(CONTACT.visitTitle))}</h3>
      <p>${esc(c.t(CONTACT.visitText))}</p>
    </div>
  </div>
</section>`;

  return page(c, {
    file: "contact.html",
    active: nav("contact"),
    title: c.t(CONTACT.metaTitle),
    desc: c.t(CONTACT.metaDesc),
    ogImage: "banner/banner-contact",
    body,
  });
}

/* ---------------------------------------------------------------- 隐私政策 */

function pagePrivacy(c) {
  const body = `
<section class="section section--top">
  <div class="wrap prose prose--narrow">
    <h1 class="page-title">${esc(c.t(PRIVACY.title))}</h1>
    <p class="note">${esc(c.t(PRIVACY.updated))}</p>
    ${PRIVACY.sections.map((s) => `<h2>${esc(c.t(s.h))}</h2><p>${esc(c.t(s.p))}</p>`).join("\n    ")}
  </div>
</section>`;

  return page(c, {
    file: "privacy.html",
    active: { id: "privacy", file: "privacy.html" },
    title: `${c.t(PRIVACY.metaTitle)} | ${c.t({ en: "FAMED", zh: SITE.nameZh })}`,
    desc: c.t(PRIVACY.metaDesc),
    body,
  });
}

/* ---------------------------------------------------------------- 404 */

function page404(c) {
  const body = `
<section class="section section--top">
  <div class="wrap notfound">
    <p class="notfound__code">404</p>
    <h1 class="page-title">${esc(c.t({ en: "Page not found", zh: "页面不存在" }))}</h1>
    <p class="section__sub">${esc(c.t({
      en: "That link no longer exists. Try one of these instead.",
      zh: "这个链接可能已经失效。你可以从下面的入口继续找。",
    }))}</p>
    <div class="notfound__links">
      <a class="btn btn--primary" href="${c.u("index.html")}">${esc(c.t(UI.breadcrumbHome))}</a>
      <a class="btn btn--outline" href="${c.u("products.html")}">${esc(c.t(UI.allProducts))}</a>
      <a class="btn btn--outline" href="${c.u("contact.html")}">${esc(c.t(UI.getQuote))}</a>
    </div>
  </div>
</section>`;

  return page(c, {
    file: "404.html",
    active: { id: "404", file: "404.html" },
    title: c.t({ en: "Page not found | FAMED", zh: "页面不存在 | 菲美得" }),
    desc: c.t({ en: "The page you requested could not be found.", zh: "页面不存在。" }),
    body,
    noindex: true,
    /* nginx 只把站点根的 404.html 作为错误页（error_page 404 /404.html），
       而它可能在 /foo/bar 这样的深层 URL 上被渲染，相对链接会跟着跑偏；
       用 <base href="/"> 把相对地址固定回站点根目录。zh/tr/ru 的 404 不参与这套机制。 */
    baseHref: c.dir ? "" : "/",
  });
}

/* ------------------------------------------------------------------ 主流程 */

const BASE_ROUTES = [
  { file: "index.html", render: pageHome, priority: "1.0", freq: "weekly" },
  { file: "about.html", render: pageAbout, priority: "0.8", freq: "monthly" },
  { file: "culture.html", render: pageCulture, priority: "0.7", freq: "monthly" },
  { file: "products.html", render: pageProducts, priority: "0.9", freq: "monthly" },
  { file: "capabilities.html", render: pageCapabilities, priority: "0.8", freq: "monthly" },
  { file: "quality.html", render: pageQuality, priority: "0.7", freq: "monthly" },
  { file: "applications.html", render: pageApplications, priority: "0.7", freq: "monthly" },
  { file: "certificates.html", render: pageCertificates, priority: "0.6", freq: "yearly" },
  { file: "news.html", render: pageNews, priority: "0.6", freq: "weekly" },
  { file: "faq.html", render: pageFaq, priority: "0.6", freq: "monthly" },
  { file: "contact.html", render: pageContact, priority: "0.9", freq: "yearly" },
  { file: "privacy.html", render: pagePrivacy, priority: "0.2", freq: "yearly" },
  { file: "404.html", render: page404, priority: "0.1", freq: "yearly" },
  ...PRODUCTS.map((p) => ({ file: `product-${p.slug}.html`, render: (c) => pageProduct(c, p), priority: "0.7", freq: "monthly" })),
];

/* 新闻详情页按语种生成：只给该稿实际覆盖的语种写文件 */
const expectedByLang = new Map();
for (const lang of LANGS) {
  const c = ctx(lang);
  const routes = [
    ...BASE_ROUTES,
    ...visibleNews(lang).map((n) => ({ file: `news-${n.slug}.html`, render: (cc) => pageNewsItem(cc, n) })),
  ];
  expectedByLang.set(lang, new Set(routes.map((r) => r.file)));
  for (const r of routes) {
    write(lang, r.file, r.render(c));
  }
}

/* 清理改名后遗留的旧页面（只删本生成器产出的 .html） */
for (const lang of LANGS) {
  if (!fs.existsSync(OUT[lang])) continue;
  const expected = expectedByLang.get(lang);
  for (const f of fs.readdirSync(OUT[lang])) {
    if (f.endsWith(".html") && !expected.has(f)) {
      fs.unlinkSync(path.join(OUT[lang], f));
      console.log(`  已删除旧页面 ${lang === "zh" ? "zh/" : ""}${f}`);
    }
  }
}

/* --------------------------------------------------------- robots / sitemap */

/* AI 检索型爬虫显式列出：既保证被模型侧收录（GEO 的前提是能被抓），
   也让服务器日志能把这部分流量和传统搜索引擎区分开。
   国内段单列：百度（文心）、字节（豆包/头条搜索）、搜狗（元宝的检索源之一）、
   360、神马/夸克。它们在 robots 里本就被 `User-agent: *` 放行，显式写出来是为了
   让抓取日志与"是否被国内引擎看到"可核对，也避免误加 Disallow 时漏掉它们。 */
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
const CN_CRAWLERS = ["Baiduspider", "Baiduspider-render", "Bytespider", "YisouSpider", "Sogou web spider", "Sogou inst spider", "360Spider", "PetalBot"];

fs.writeFileSync(path.join(ROOT, "robots.txt"), `# Cangzhou FAMED Machinery Equipment Co., Ltd. · ${SITE.domain}
User-agent: *
Allow: /

${AI_CRAWLERS.map((u) => `User-agent: ${u}\nAllow: /`).join("\n\n")}

${CN_CRAWLERS.map((u) => `User-agent: ${u}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE.domain}/sitemap.xml
`, "utf8");
written.push("robots.txt");

/* sitemap：每个 URL 带上"该页真实存在的语种"alternate——新闻稿不是四语通发，
   声明不存在的语种会把爬虫引到 404。 */
{
  const pages = new Map(); // file -> { langs: [], lastmod }
  const add = (file, lang, lastmod) => {
    const rec = pages.get(file) || { langs: [], lastmod: null };
    if (!rec.langs.includes(lang)) rec.langs.push(lang);
    if (lastmod && (!rec.lastmod || lastmod > rec.lastmod)) rec.lastmod = lastmod;
    pages.set(file, rec);
  };
  for (const lang of LANGS) {
    for (const r of BASE_ROUTES) if (r.file !== "404.html") add(r.file, lang);
    for (const n of visibleNews(lang)) add(`news-${n.slug}.html`, lang, publishDate(n));
  }
  const meta = new Map([
    ...BASE_ROUTES.map((r) => [r.file, r]),
    ...LIVE_NEWS.map((n) => [`news-${n.slug}.html`, { priority: "0.6", freq: "monthly" }]),
  ]);
  const urls = [];
  for (const [file, rec] of pages) {
    const m = meta.get(file) || {};
    const alt = rec.langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${LOCALE[l].hreflang}" href="${pageUrl(l, file)}"/>`).join("\n");
    /* 每个语种版本各占一条 <url>，每条都带完整 alternate 组——这是 Google 多语种
       sitemap 的推荐写法，也让每个语言页都能被单独抓取。 */
    for (const l of rec.langs) {
      /* 新闻页用发布日期；静态页用清单里该语言文件的真实变更日期 */
      const relHtml = `${LOCALE[l].dir ? LOCALE[l].dir + "/" : ""}${file}`;
      const lm = rec.lastmod || (lastmodMap[relHtml] && lastmodMap[relHtml].d);
      urls.push(
        `  <url>\n    <loc>${pageUrl(l, file)}</loc>\n` +
          (lm ? `    <lastmod>${lm}</lastmod>\n` : "") +
          `    <changefreq>${m.freq || "monthly"}</changefreq>\n    <priority>${m.priority || "0.5"}</priority>\n${alt}\n  </url>`
      );
    }
  }
  fs.writeFileSync(
    path.join(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    "utf8"
  );
  written.push("sitemap.xml");
  console.log(`sitemap.xml：${urls.length} 个 URL`);
}

/* ------------------------------------------------ IndexNow 验证文件 + lastmod 清单 */

/* IndexNow：提交改动 URL 给 Bing/Yandex/Seznam/Naver 共用的接口，提交后几分钟到
   几小时内被重新抓取（不保证排名）。验证方式是该 key 必须能在站根访问到：
   https://www.czfamed.com/<key>.txt 内容就是 key 本身。key 一旦上线不要再换。 */
{
  const keyFile = path.join(ROOT, "tools", "indexnow-key.txt");
  let key = "";
  try {
    key = fs.readFileSync(keyFile, "utf8").trim();
  } catch {
    key = "";
  }
  if (!/^[0-9a-f]{32}$/.test(key)) {
    key = crypto.randomBytes(16).toString("hex");
    fs.mkdirSync(path.dirname(keyFile), { recursive: true });
    fs.writeFileSync(keyFile, key + "\n", "utf8");
  }
  fs.writeFileSync(path.join(ROOT, `${key}.txt`), key + "\n", "utf8");
  written.push(`${key}.txt`);
  console.log(`IndexNow key：${key}（验证文件 /${key}.txt）`);
}

fs.mkdirSync(path.dirname(LASTMOD_FILE), { recursive: true });
fs.writeFileSync(LASTMOD_FILE, JSON.stringify(lastmodMap, null, 2) + "\n", "utf8");

/* -------------------------------------------------------------------- RSS */

/* 新闻列表的结构化输出，两个语种各一份。
   作用：给搜索引擎和订阅工具一个稳定的"更新信号"，是"收录与自然流量"这条主线里
   成本最低的一环——新文章一上线就出现在 feed 里。 */

const RFC_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const RFC_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function rfc822(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const wd = RFC_DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${wd}, ${pad2(d)} ${RFC_MONTHS[m - 1]} ${y} 08:00:00 +0800`;
}

function feed(c) {
  const home = c.canon("news.html");
  const self = `${SITE.domain}/${c.dir ? c.dir + "/" : ""}feed.xml`;
  const items = visibleNews(c.lang).map((n) => {
    const link = c.canon(`news-${n.slug}.html`);
    return `
    <item>
      <title>${esc(c.t(n.title))}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${rfc822(publishDate(n))}</pubDate>
      <category>${esc(c.t(NEWS_META.categoryLabel[n.category]))}</category>
      <description>${esc(c.t(n.summary))}</description>${sourcesOf(n).slice(0, 1).map((s) => `
      <source url="${esc(s.url)}">${esc(c.t(s.name))}</source>`).join("")}
    </item>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(c.name)} — ${esc(c.t(NEWS_META.title))}</title>
    <link>${home}</link>
    <description>${esc(c.t(NEWS_META.metaDesc))}</description>
    <language>${c.meta.feedLang}</language>
    <lastBuildDate>${rfc822(NEWS_TODAY)}</lastBuildDate>
    <atom:link href="${self}" rel="self" type="application/rss+xml"/>
    <ttl>10080</ttl>${items}
  </channel>
</rss>
`;
}

for (const lang of LANGS) {
  write(lang, "feed.xml", feed(ctx(lang)));
}

/* ------------------------------------------------------------ 待翻译清单 */

/* 生成 tr/ru 时，凡是词典里查不到的英文都会记进 MISSING。把这些键写到
   tools/locales/_missing.<lang>.json，交给翻译流程补齐；生成器不因此中断，
   缺译的条目在页面上暂时回退英文。 */
for (const lang of Object.keys(MISSING)) {
  const keys = [...MISSING[lang]].sort((a, b) => a.localeCompare(b));
  if (!keys.length) {
    console.log(`  ${lang}: 词典覆盖完整，无待翻译条目`);
    continue;
  }
  const dir = path.join(ROOT, "tools", "locales");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `_missing.${lang}.json`), JSON.stringify(keys, null, 2) + "\n", "utf8");
  console.log(`  ${lang}: 待翻译 ${keys.length} 条 → tools/locales/_missing.${lang}.json`);
}

/* ------------------------------------------------------------------ 报告 */

console.log(`新闻发布状态（生成日期 ${NEWS_TODAY}）：已发布 ${LIVE_NEWS.length} 篇 · 排期中 ${SCHEDULED_NEWS.length} 篇 · 草稿 ${DRAFT_NEWS.length} 篇`);
if (SCHEDULED_NEWS.length) {
  console.log(`  下一篇到期的排期稿：${SCHEDULED_NEWS[0].slug}（${publishDate(SCHEDULED_NEWS[0])}）——到期后重新生成即上线`);
}

console.log(`生成 ${written.length} 个文件：`);
for (const f of written) console.log("  " + f);
