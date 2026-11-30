/**
 * 语言配置与翻译词典。
 *
 * 站点内容以英文为源语言（content.mjs / products.mjs / news.mjs 里的 en 文案），
 * 中文直接来自数据里的 zh 字段；土耳其语、俄语没有逐条改写数据源，而是放在
 * tools/locales/tr.json、ru.json 里，以"英文原文"为键。这样加语言时数据文件
 * 保持原样，翻译可以独立校对、独立替换。
 *
 * 词典键统一做一次实体解码与空白归一，避免 "&amp;" 这类 HTML 实体在源文案和
 * 词典里写法不一致导致查不到。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));

/** 站点支持的语言；dir 为空表示输出在站点根目录 */
export const LOCALES = [
  { key: "en", htmlLang: "en", hreflang: "en", dir: "", ogLocale: "en_US", feedLang: "en", label: "English", short: "EN" },
  { key: "zh", htmlLang: "zh-CN", hreflang: "zh-Hans", dir: "zh", ogLocale: "zh_CN", feedLang: "zh-cn", label: "中文", short: "中文" },
  { key: "tr", htmlLang: "tr", hreflang: "tr", dir: "tr", ogLocale: "tr_TR", feedLang: "tr", label: "Türkçe", short: "TR" },
  { key: "ru", htmlLang: "ru", hreflang: "ru", dir: "ru", ogLocale: "ru_RU", feedLang: "ru", label: "Русский", short: "RU" },
];

export const LANGS = LOCALES.map((l) => l.key);
export const LOCALE = Object.fromEntries(LOCALES.map((l) => [l.key, l]));

/** 词典键：解码常用 HTML 实体、折叠空白 */
export const normKey = (s) =>
  String(s)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** 读取某个语言的词典（en/zh 返回空对象，它们的文案在数据源里） */
function loadDict(key) {
  if (key === "en" || key === "zh") return {};
  const file = path.join(DIR, "locales", `${key}.json`);
  if (!fs.existsSync(file)) {
    console.warn(`  ! 缺少词典 tools/locales/${key}.json，${key} 页面将回退英文`);
    return {};
  }
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string" && v.trim()) out[normKey(k)] = v;
  }
  return out;
}

export const DICTS = Object.fromEntries(LANGS.map((k) => [k, loadDict(k)]));

/** 需要补翻译的英文（运行生成器时收集） */
export const MISSING = Object.fromEntries(LANGS.filter((k) => k !== "en" && k !== "zh").map((k) => [k, new Set()]));
