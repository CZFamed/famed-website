# 沧州菲美得机械设备有限公司 官网（前期开发版）

中、英、土、俄四语静态官网，按《菲美得官网-模板选型与建站方案》确立的栏目架构与外贸打法实现，
事实与数据来自《沧州菲美得机械设备有限公司-深度调研报告》。

生成日期：2026-09-12

---

## 一、怎么打开

**方式 1（最简单）**：直接双击站点根目录的 `index.html`，浏览器即可打开。
四语切换、图片灯箱、表单校验在 `file://` 协议下都已验证可用。

**方式 2（推荐，效果与上线一致）**：起一个本地服务再访问。

```powershell
cd "D:\agent开发\菲美得\公司网站"
node tools/serve.mjs          # 然后浏览器打开 http://localhost:5173/
```

**方式 3（在手机上看）**：`serve.mjs` 监听所有网卡，手机连同一个 Wi-Fi，
浏览器打开 `http://<电脑局域网IP>:5173/` 即可（电脑 IP 用 `ipconfig` 查无线网卡的 IPv4 地址）。

预览截图已生成在 `_预览截图\`（桌面端 13 张 + 手机端 10 张整页长图），不想开浏览器可以直接看。

---

## 二、交付内容

| 目录 / 文件 | 说明 |
|---|---|
| `index.html` 等 28 个 `.html` | **英文站**（默认，主入口） |
| `zh\*.html` | **中文站**（28 个页面，与英文站一一对应） |
| `tr\*.html` | **土耳其语站**（28 个页面，整站翻译） |
| `ru\*.html` | **俄语站**（28 个页面，整站翻译） |
| `assets\css\site.css` | 全站样式（设计系统 + 组件，无第三方依赖）。响应式断点集中在文件末尾 §9：1240 / 1120 / 1080 / 1024 / 760 / 480 / 420 / 360 |
| `assets\js\site.js` | 全站交互（导航、灯箱、手风琴、表单、Cookie 同意等） |
| `assets\img\` | 已裁切压缩的图片素材（WebP + JPEG 双格式） |
| `assets\img\brand\` | LOGO 与图标（由 `..\LOGO\` 同步而来，不要直接改这里） |
| `assets\video\` | 6 段原始车间视频（共 14 MB）。首页"车间短视频"模块已按要求移除，站内暂无引用，可自行删除 |
| `robots.txt` | 爬虫规则（屏蔽 `tools\` 与素材审阅目录） |
| `tools\` | 站点生成器与素材脚本（**上线时不要上传**）。另含 `audit_mobile.mjs`、`audit_mobile_ui.mjs`、`shots_mobile.mjs` 三个手机端复验脚本 |
| `_素材审阅\` | 336 张原始素材的分析数据、拼版图、选图排名（**上线时不要上传**） |
| `_预览截图\` | 各页面预览截图：桌面端 13 张 + 手机端整页长图 10 张（**上线时不要上传**）；`旧版\` 是改版前的两张手机截图 |
| `交付说明.md` | 设计说明、占位内容清单、待确认事项、上线清单 |

### 页面清单（四语各 28 页）

```
首页                    index.html
关于我们                about.html           公司简介 / 发展历程 / 企业文化（摘要与入口）/ 工厂掠影
企业文化                culture.html         使命与愿景 / 5 条价值观 / 6 条工作规矩 / 铸件背后的人 / 安全与环境
产品中心                products.html
  ├ 机床零部件            product-machine-tool-parts.html
  ├ 工程机械零部件        product-construction-machinery-parts.html
  └ 泵阀壳体与本体零部件  product-pump-valve-parts.html
制造能力                capabilities.html    8 道工序 + 设备产能表 + 可生产材质
质量控制                quality.html         质量体系 / 6 个控制点 / 检测设备 / 执行标准
应用领域                applications.html    9 个下游行业
资质荣誉                certificates.html    4 项认定 + 5 张证书扫描件 + 5 项合规 + 专利表
新闻资讯                news.html + 18 篇详情（含分语种稿）
常见问题                faq.html             10 问，带 FAQ 结构化数据
联系我们                contact.html         询盘表单 + 联系方式 + 点击加载地图
隐私政策                privacy.html         GDPR/Cookie 说明
404                     404.html
```

---

## 三、怎么改内容

站点是**生成**出来的：改数据文件 → 重新生成 → HTML 自动更新。
不要直接改 HTML，否则下次生成会被覆盖。

```powershell
cd "D:\agent开发\菲美得\公司网站"
node tools/generate_site.mjs      # 重新生成全部 124 个 HTML（4 语 × 31 页）
```

| 想改什么 | 改哪个文件 |
|---|---|
| 公司电话、邮箱、地址、域名、备案号、关键数字 | `tools\content.mjs` → `SITE` |
| 导航菜单 | `tools\content.mjs` → `NAV` |
| 首页各区块文案 | `tools\content.mjs` → `HOME` |
| 关于我们 / 制造能力 / 质量 / 应用 / 资质 / FAQ / 联系 / 隐私 | `tools\content.mjs` 对应导出对象 |
| 产品品类、参数表、图片张数 | `tools\products.mjs` |
| 新闻条目（公司动态、全球行业动态） | `tools\news.mjs` |
| 土/俄专属新闻稿 | `tools\news-locale.mjs` |
| 通用按钮文字（"获取报价"等） | `tools\content.mjs` → `UI` |

> 所有文案都是 `{ en: "…", zh: "…" }` 结构，中英文在一起改，不会漏。
> 土耳其语、俄语不放数据文件，放在 `tools\locales\tr.json` / `ru.json`，以英文原文为键；
> 改完英文后重跑生成器，终端会提示缺失条数，并写 `tools\locales\_missing.<语言>.json`。
> 新增语种：在 `tools\i18n.mjs` 的 `LOCALES` 里加一项，再补一份 `tools\locales\<语言>.json` 即可。

### 新闻详情页的正文配图

每篇新闻的顶部大图是 `tools\news.mjs` 里的 `image` 字段；**正文里的配图**是同一个条目的
`figures` 数组。下面以"涂装线改造"那篇为例：

```js
figures: [
  {
    img: "process/paint-2",   // 路径相对 assets\img\，不带扩展名
    w: 1200, h: 900,          // 成品图尺寸，用于占位避免加载时跳动
    after: 1,                 // 插在第几段正文之后（1 = 第一段之后）
    caption: { en: "…", zh: "…" },   // 图注，中英文
  },
],
```

正文配图会**自动接入灯箱**（点击放大、同篇文章的图可用左右键翻页），
不需要额外写 HTML。`img` 只能用 `assets\img\` 下已存在的成品图；
想用新照片，先按上一节"换图片"把图生成出来，再在这里引用。
选图前建议先在 `assets\img\manifest.json` 里查 `rag_description`
确认那张照片的实际画面内容，别按文件名猜（历史上踩过这个坑）。

### 分语种新闻（`langs` 字段）

默认一篇稿子四语都发。只想发某几个语种时，在条目里加 `langs`，例如：

```js
langs: ["en", "zh"],   // 只在英文、中文站出现
```

规则：列表、分类筛选、相关阅读、首页最新三条和 RSS 都按当前语种过滤；`langs` 里没有的语种不生成该详情页，`hreflang` 也只声明实际存在的语种。语言菜单切到缺稿语种时，会落到该语种的 `news.html`。

土/俄专属稿放在 `tools\news-locale.mjs`（结构与 `news.mjs` 相同，只写自己语种的字段），与通用稿合并后一起排期。改完重跑生成器，`node tools/check_site.mjs` 会按 `langs` 校验字段是否齐全。

### 换图片

1. 把新照片放进 `D:\agent开发\菲美得\菲美得产品图片\` 对应子目录；
2. 打开 `tools\build_assets.py`，找到 `ITEMS` 列表里对应那行，
   把源图路径改成新文件名（格式：`槽位, 输出路径, 源图相对路径, 裁切锚点, 画面描述`）；
3. 重新跑：

```powershell
python tools/build_assets.py            # 全部重跑
python tools/build_assets.py --only hero      # 只重做首页大图
python tools/build_assets.py --only products/valve-bodies-cocks   # 只重做一个品类
python tools/build_assets.py --clean    # 先清空脚本管理的输出目录（改名后建议加）
```

脚本会自动处理手机拍照的 EXIF 旋转、按锚点裁切、输出 WebP + JPEG 两种格式。
每个输出的来源都会记录在 `assets\img\manifest.json`，方便溯源。

> **配图必须对照 RAG 知识库。** `agent\RAG知识库\图片描述\` 下有 336 张图与 22 段视频的逐条画面描述
> （各目录的 `00_汇总索引.md` 是总表）。给某个坑位换图前先在索引里确认那张图到底拍的是什么，
> 并把这句描述填进 `ITEMS` 的第 5 个字段，它会一并写进 `manifest.json`。

### 换证书扫描件

资质荣誉页的 5 张证书（高新技术企业 / 科技型中小企业 / 绿色铸造示范企业 / ISO9001 / 排污许可证）
走的是单独的预处理脚本，因为 PDF 正本和手机拍的证件需要先转正、去掉相框与四周留白：

1. 把新的 PDF 或照片路径写进 `tools\build_certs.py` 顶部的常量（或直接替换 `TASKS` 里那一行）；
2. `python tools/build_certs.py` —— 生成母版到 `..\菲美得产品图片\资质证书\`；
3. `python tools/build_assets.py` —— 母版转成 WebP + JPEG 双格式，写进 `assets\img\certs\`；
4. 改 `tools\content.mjs` → `CERTIFICATES.scans`（证书名称、编号、发证机关、有效期），
   再 `node tools/generate_site.mjs`。

> 证书类素材用的是"等比缩放 + 留白"（`build_assets.py` 里的 `cert` / `certp` 槽位），
> 不会像车间照片那样裁切，证件内容完整。上传时字号小的证书点开灯箱可以放大看原图。

---

## 四、询盘表单怎么接后端

**收件邮箱**：`czfamed1@outlook.com`。整个站点（页头、页脚、联系页、询盘表单、
结构化数据）都从 `tools\content.mjs` → `SITE.email` 取这个地址，改一处即可全站生效；
生成器还会把它写进每个页面的 `window.SITE_CONFIG.mailTo`，询盘脚本优先读这个配置，
不再依赖 JS 里的硬编码兜底。

**当前行为（已接 Formspree，询盘自动进 Outlook）**：点提交后校验必填项，然后 `fetch` POST 到
Formspree，由它转成邮件发到 `czfamed1@outlook.com`；成功后表单会清空并提示"已提交（发往 czfamed1@outlook.com）"。
接口地址配在 `tools\content.mjs` → `SITE.formEndpoint`，改一处全站生效：

```html
<script>
  window.SITE_CONFIG = {
    formEndpoint: "https://formspree.io/f/meaqbowe",
    mailTo: "czfamed1@outlook.com"
  };
</script>
```

配套的细节（都在 `assets\js\site.js`）：

- 提交体除表单字段外，还带 Formspree 的 `_subject`（邮件标题含产品与公司名）、
  `_replyto`（在 Outlook 点"回复"直接回买家）、`_language`（中/英）。
- 表单里有一个蜜罐字段 `_gotcha`（CSS 移出屏幕），机器人填了就会被 Formspree 丢弃，
  不需要 JS 校验；要更严格可以在 Formspree 后台再开 reCAPTCHA。
- 提交期间提交按钮会置灰，避免买家连点产生重复询盘。
- 出错分两种处理：**字段级错误**（Formspree 返回 `errors[]`）会把对应输入框标红、就地提示，
  不打断买家；**表单级错误**（邮箱未验证、被限流、接口不可用）才回退到"打开访客的邮件客户端"，
  收件人仍是 `czfamed1@outlook.com`，保证询盘不丢。
- 表单下方始终保留**直接发邮件**入口（邮箱可点击、可一键复制），作为最后兜底。

> 注意：`formEndpoint` 置空字符串，就会回到"打开访客邮件客户端"的兜底模式；
> 那种情况下记得把 `tools\content.mjs` → `UI.formDemoNote` 的文案恢复（现在为空）。

### 换服务商 / 加保险，另外两条路

1. **自建一个小接口**（最稳，可存档）：在国内服务器或云函数上放一个 HTTP 接口，
   收到 JSON 后用 SMTP（`smtp-mail.outlook.com:587`，用这个 Outlook 账号的
   应用密码登录）把询盘发到 `czfamed1@outlook.com`，同时写一份到数据库/表格。
   接口地址填进上面的 `formEndpoint` 即可。

2. **Microsoft Forms + Power Automate**（不用写代码，全在微软生态里）：
   用公司 Outlook 账号建一个 Microsoft Form 收集询盘，再用 Power Automate 建一个
   「表单有新回复 → 发送邮件到 czfamed1@outlook.com」的流程，把 Form 嵌到联系页。

提交内容是 JSON：`name / company / country / email / phone / interest / quantity / message`，
接口需返回 HTTP 2xx。表单已内置必填校验与蜜罐，**上线后建议在 Formspree 后台
打开 reCAPTCHA，并把首封邮件标为"非垃圾"**。

改完记住：`node tools/generate_site.mjs` 重新生成页面，再跑一遍
`node tools/audit_inquiry.mjs` 确认收件邮箱没跑偏。

---

## 五、上线前必须替换的占位内容

站点里所有"占位"都集中在这里，替换后重新生成即可。清单详见 `交付说明.md`，
核心几项是：

- ~~邮箱~~ **已确定**：`czfamed1@outlook.com`（`tools\content.mjs` → `SITE.email` / `SITE.emailService`）
- ~~域名~~ **已确定**：`https://www.czfamed.com`（2026-12-04 统一了 canonical / hreflang / JSON-LD）
- 备案号 `冀ICP备00000000号-1`
- ~~网站 Logo~~ **已确定**：公司提供的 LOGO 已转成矢量与全套位图，见 `..\LOGO\`；
  网站上用到的是它的同步副本，改 LOGO 请改 `LOGO\input\logo-source.jpg` 后重跑生成脚本
- 地图（现为"点击加载"，上线前确认用 Google Maps 还是高德/百度）
- 中英双语对接人姓名与联系方式

---

## 六、已完成的验证

用无头 Edge 实测（这一版用的是 `tools\` 里自带的 CDP 脚本，不再依赖 Playwright），结论如下：

| 检查项 | 结果 |
|---|---|
| 38 个页面（中英各 19）HTTP 状态 | 全部 200 |
| 控制台报错 / JS 异常 | 0 |
| 引用的 392 个静态资源 | 全部 200，无 404 |
| 图片加载完整性（滚动到底） | 无破图 |
| 横向溢出（1440 / 768 / 390 三种宽度） | 0 处（表格与页内导航为设计内横滑） |
| 每页 h1 数量 / meta description | 各 1 个 / 均存在 |
| 移动端抽屉、图片灯箱、FAQ 手风琴、Cookie 同意、表单校验 | 全部通过 |
| 中英切换 | 互跳正确，`<html lang>` 同步 |
| `file://` 双击直接打开 | 样式、图片、交互均正常 |

### 手机端响应式复验（2026-09-13 补充）

用无头 Edge 按真机参数（DPR、`width=device-width` 移动端行为）复验了
320 / 360 / 390 / 414 / 768 / 1440 六种宽度 × 19 个代表页面（含中文站），
并把原有的一处小屏缺陷修掉了：

> **修掉的缺陷**：页头（LOGO + 品牌字 + "获取报价" + 汉堡按钮）在 320–360px 的机器上
> 最小宽度是 362px，超过屏幕宽度，浏览器会把整个布局视口撑到 362px，
> 也就是页面上所有文字与按钮都被缩小约 10%（安卓 360px 机型同样受影响）。
> 现在 `site.css` 里新增了 `max-width: 480px` / `360px` 两档：压缩 LOGO、品牌字、
> 报价按钮与汉堡按钮的尺寸与间距，并允许品牌字在极窄时省略，320px 也不再需要横向缩放。

| 复验项 | 结果 |
|---|---|
| 6 种宽度 × 19 页 = 114 次渲染，布局视口宽 | 与设备宽完全一致（320/360/390/414/768/1440），无一次被撑宽 |
| 页面级横向溢出 | 0 处 |
| 溢出屏幕的元素 | 0 处（表格、页内锚点导航为设计内的横滑容器；另有 1 个刻意移出屏幕的"跳到主要内容"无障碍链接） |
| 滚动触发懒加载后的断图 | 0 张 |
| 导航形态（≤1080 换成汉堡菜单，桌面为横向菜单） | 6 种宽度全部正确 |
| 手机端交互 32 项（320 / 390 各 16 项）：布局视口没被撑宽、抽屉开关与滚动锁、抽屉不溢出、点按区域 ≥44px、图片灯箱放大与关闭、FAQ 手风琴、空表单必填校验、Cookie 条不越界、锚点导航横滑 | 32/32 通过 |

复验怎么重跑（`tools\` 不上线，只在本机用）：

```powershell
cd "D:\agent开发\菲美得\公司网站"
node tools/serve.mjs 5173            # 终端 A：起本地服务
node tools/audit_mobile.mjs          # 终端 B：布局体检，明细写进 tools\mobile-audit.json
node tools/audit_mobile_ui.mjs       # 终端 B：手机端交互体检，逐项打印通过/失败
node tools/shots_mobile.mjs          # 终端 B：重生成 _预览截图\手机-*.jpg 整页长图
```

> 三个脚本都要求本机装有 Edge（默认路径 `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`，
> 可用环境变量 `AUDIT_EDGE` 覆盖），并用无头模式跑，不会弹窗口。

---

## 七、SEO 基础设施（2026-12-06 新增）

这一节的东西全部由生成器产出，**不要直接改生成的 `sitemap.xml` / `robots.txt`**，
下次 `node tools/generate_site.mjs` 会覆盖。

### 1. 站点地图与 robots

| 产出 | 说明 |
|---|---|
| `sitemap.xml` | 108 条 `<url>`（112 页减去 4 个语言版 404），每条带 `lastmod`、`changefreq`、`priority`，并用 `xhtml:link rel="alternate"` 声明 en / zh-Hans / tr / ru 四语互指 |
| `robots.txt` | 屏蔽 `tools/` 与 `_素材审阅/` 等内部目录，末尾声明 `Sitemap: https://www.czfamed.com/sitemap.xml` |
| robots 同文件 | 显式 `Allow: /` 给 GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、PerplexityBot、Google-Extended、Applebot-Extended、CCBot（AI 搜索收录口） |

新闻页按真实发布日期写 `lastmod`，所以周更之后重跑一次生成器，`lastmod` 会自动变成当天。

### 2. 统计与站长验证：填 ID 就生效

> **根目录的 `BingSiteAuth.xml` 不要删**——Bing 站长平台靠这个文件验证域名所有权，删了验证会失效。

打开 `tools/content.mjs` 顶部的 `SITE.seo`，把 ID 填进去再重跑生成器即可，
**留空则一个字都不输出**（不产生空的 `gtag`、不加载 404 脚本）：

```js
seo: {
  ga4: "",     // GA4 衡量 ID，形如 "G-XXXXXXXXXX"（需要能登录 Google 账号才有）
  clarity: "zp545ctwj3", // Microsoft Clarity 项目 ID（已接入，2026-12-07）
  gsc: "",     // Search Console 验证码（google-site-verification 的 content 值）
  bing: "",    // Bing 站长验证码（msvalidate.01 的 content 值）
  baidu: "",   // 百度站长验证码（baidu-site-verification 的 content 值）
  sameAs: [],  // 企业主页/地图/领英/Facebook 等权威链接，喂给 Organization 的 sameAs
},
```

统计脚本（GA4 / Clarity）都**在 Cookie 同意之后才加载**：`head` 里只注入一个 `window.__loadAnalytics`
函数，点同意条「接受」时才真正 append `gtag.js` / Clarity 脚本。所以
① 没点同意之前，任何统计请求都不会发出；
② 站长平台的「验证」不需要等同意——`<meta>` 验证标签是静态输出的，与同意条无关；
③ 加载 Clarity 时务必先确认 nginx 的 CSP 已放行 `https://www.clarity.ms`、`https://scripts.clarity.ms`（`script-src`）与 `https://*.clarity.ms`（`connect-src`、`img-src`），否则浏览器直接拦掉，页面里看不出任何报错。

> 2026-12-07 已接入 Clarity（项目 `zp545ctwj3`），并用无头浏览器对线上站点实测：首次访问 `window.clarity` 为 `undefined`、`clarity.ms` 请求 0 个；点「接受」后变 `function`、出现 3 个 `clarity.ms` 资源请求。若日后站点报表里"没数据"，先看 visitors 有没有点过同意条。

### 3. 标题与描述自动收口

生成器现在统一过一遍 `serpTitle()` / `serpDesc()`：标题按**显示宽度**（中文 2、英文 1）
截到 60 以内，描述截到 158 以内，超长时先去掉 `| FAMED` 品牌后缀、再去副标题，
最后按词或逗号边界切断并补 `…`（不会出现"半个单词""半个数字"或停在 `and` / `ve` / `и` 上）。

所以以后再往 `content.mjs` 里写 metaTitle 时**不必自己数长度**，但**词序要保证前半句能独立成立**，
因为被截断时后半句会消失。土耳其语、俄语的译文普遍比英文长 1.5–1.8 倍，被截到 158 宽时
结尾可能出现 `…`，这属于正常截断；想让某种语言不出现省略号，就把该语种的英文源句再写短一点。

`node tools/check_seo.mjs` 会把超过 60 / 158 的页面列出来（按显示宽度算），周更后跑一次即可。

### 4. 结构化数据

- `Organization` 同时声明 `LocalBusiness`，带 `openingHoursSpecification`（周一至周六 08:00–18:00，来自 `SITE.openDays/opens/closes`）
- 内页（除首页、隐私政策外）自动输出 `BreadcrumbList`，与页面可见面包屑一一对应
- 新闻详情页 `NewsArticle` 补了 `author`（Organization）与 `dateModified`（有 `updated` 用 `updated`，否则用发布日期）
- 产品页 `Product` 补了 `additionalProperty`（材质、单重、铸造工艺、加工、表面处理、执行标准、随件文件）
- `404.html`（四语各一）输出 `noindex, follow`；站点根的 `404.html` 额外带 `<base href="/">`，
  这样它在 `/foo/bar` 这类深层 URL 上被 nginx 渲染时，页面里的相对链接仍指向站点根

### 5. 自查

```powershell
cd "D:\agent开发\菲美得\公司网站"
node tools/generate_site.mjs     # 重新生成
node tools/check_site.mjs        # 图标/链接/新闻一致性
node tools/check_seo.mjs         # sitemap ↔ 页面一致性、JSON-LD、面包屑、noindex
node tools/serve.mjs 5173        # 本地预览 http://localhost:5173
```

### 6. 访问统计：自建，不装任何第三方脚本

百度统计的「分析」模块已改为会员制、免费版看不到报表，且它的脚本域名会被本站的
CSP（`script-src 'self'`）拦掉，所以**统计改在服务器侧做，网页里一行第三方脚本都不加**：

| 项目 | 值 |
|---|---|
| 报表地址 | `https://www.czfamed.com/stats/`（HTTP 口令保护） |
| 账号口令 | 见服务器 `/etc/nginx/.htpasswd_stats`；改口令用 `htpasswd -cb /etc/nginx/.htpasswd_stats famed '新密码'` 后 `systemctl reload nginx` |
| 数据源 | nginx 访问日志（含 `logrotate` 轮转的 `.gz`，保留 10 天） |
| 生成方式 | `/usr/local/bin/famed-stats.sh`，cron `/etc/cron.d/famed-stats` 每 5 分钟跑一次，输出 `/var/www/stats/index.html`（约 1 MB） |
| nginx 挂载 | `include /etc/nginx/conf.d/famed-stats.inc;` 写在 `www.czfamed.com.conf` 的 443 server 块内；片段本身在 `/etc/nginx/conf.d/famed-stats.inc` |
| 运行日志 | `/var/log/famed-stats.log` |

报表里有请求量、独立访客、带宽、来源、国家/地区、页面排行、状态码、爬虫（Baiduspider / GPTBot 等都计在内）、访问时段。
因为是读原始日志，**它统计的是真实 HTTP 请求**，比自己写 JS 上报更准（不会漏掉不执行 JS 的爬虫）。

想加"页面内点击/表单提交"这类行为统计，再考虑装自建 Umami（要 Node + 数据库），目前不需要。

`SITE.seo.baiduTongji` 因此**保持空串**；将来若要接 GA4，填 `seo.ga4` 即可，
并在 nginx 的 CSP 里放行 `https://www.googletagmanager.com`（`script-src`）与
`https://*.google-analytics.com`（`connect-src`）。

上线后在 Search Console / Bing / 百度站长里各提交一次 `https://www.czfamed.com/sitemap.xml`，
之后靠 `lastmod` 让搜索引擎自己来抓。

### 7. 可引用事实块（GEO）

AI 检索侧只摘"能整段拿走、带数字、带标准号"的内容，散文段落基本不会被引。所以
`tools/content.mjs` 末尾有 `GEO` 数据块，由 `tools/generate_site.mjs` 里的 `dataTable()`
渲染成带 `<caption>` 与 `th scope="row"` 的真表格：

| 位置 | 内容 | 回答的问题 |
|---|---|---|
| `products.html` | Sourcing at a glance（MOQ、模具、交期、公差、文件、条款） | 询价前的常规问题 |
| `products.html` | 球墨铸铁 vs 灰铸铁（牌号、抗拉、延伸率、承压、阻尼、切削、典型件） | 材质怎么选 |
| `capabilities.html` | 厂区与设备参数（能力页原 `dl` 改为表） | 产能与设备 |
| `capabilities.html` | 消失模 vs 粘土砂（模具、砂芯、分型线、小批量、设计自由度、砂处理、典型件） | 工艺怎么选 |
| `capabilities.html` | 铸造 + 机加工同一供应商 | 是否会互相扯皮 |
| `quality.html` | 随货文件清单（材质证明、尺寸报告、硬度、NDT、装箱单、第三方） | 外贸采购要什么单证 |
| `product-*.html` | 公差 / 交期 / 文件 | 每个产品页都要能独立回答 |
| `faq.html` | 新增"尺寸公差能做到多少" | 高频问答 |

**改这些表只有一条铁律：数字必须是站内既有口径**（`FAQ`、`CAPABILITIES.equipment`、`products.mjs` 的
`moq` 与 `specs`），不许为了"看起来专业"新编 MOQ、交期、公差或产能。
承诺性表述统一收敛到 `GEO.productFacts` 与 `GEO.sourcing` 两处，改一处即可全站生效。

**新增/修改表格的步骤**：

1. 在 `tools/content.mjs` 的 `GEO` 里加数据（`head` 是表头，`rows` 是二维数组，每个单元格是 `{ en, zh }`）。
2. 在对应页面函数里调用 `${dataTable(c, GEO.xxx)}`，标题用外层 `<h2 class="section__title">`。
3. `node tools/generate_site.mjs`，再看生成日志有没有 `待翻译 N 条`；有的话把英文原文作为键补进
   `tools/locales/tr.json` 与 `ru.json`（键必须与英文原文逐字符一致，含 `–`）。
4. 四套检查：`check_site.mjs`、`check_seo.mjs`、`check_i18n.mjs`、`check_untranslated.mjs`。

样式在 `assets/css/site.css` 的 `.table--data`（长文本换行、首列 row header、caption 只留给读屏）。

---

## 八、已知限制

1. **配图有推断成分**。原始素材没有目录说明，"首页大图""熔炼浇注""配重铁"这几处的看图选片
   是按画面指标（亮度/对比度/细节度/饱和度）+ 目录语义推断的，需要你复核。
   `_素材审阅\` 里有 336 张素材的编号拼版图，你可以直接告诉我"第几号换成第几号"。
2. **图片未做多倍图**。目前每个坑位 1 个尺寸 + 1 个缩略图，够用；若要进一步提速可加 2x 输出。
3. **新闻为公开信息整理**，行文口径请公司确认后再发布。
4. 专利表中 6 项只有名称与授权日期（授权公告号在公开渠道被遮挡），已按实际可核实的信息填写。
5. **车间短视频模块已移除**（首页 `#video` 区块、文案与样式一并删除）。6 段原始视频仍留在
   `assets\video\`，未做任何页面引用；若确定不再使用，直接删掉该目录即可。

---

## 九、下一步

见 `交付说明.md` 的"待确认事项"一节。确认后即可进入高保真视觉定稿与后端对接阶段。

---

## 十、把源码发布到 GitHub

只推送**站点源码**（页面、`assets/css`、`assets/js`、`assets/img`、`tools`、README 等），
不推送 `_预览截图\`（42 MB 预览长图）、`_素材审阅\`（素材分析中间产物）、
`assets\video\`（页面未引用的原始视频）。发布副本放在 `..\网站源码-GitHub\`（同级目录），
它是**自动生成的**，不要手动改，改内容一律改本目录再重跑下面的命令。

```powershell
cd "D:\agent开发\菲美得\公司网站"

# 第一次：给发布副本配置仓库地址并推送（会弹一次 GitHub 登录）
powershell -File tools\publish_github.ps1 -RepoUrl https://github.com/用户名/仓库.git

# 以后每次改完网站，重新生成页面后推一次即可（地址已记住）
node tools/generate_site.mjs
powershell -File tools\publish_github.ps1 -Message "改了什么"

# 想把预览截图 / 素材审阅 / 原始视频也推上去，加这个开关
powershell -File tools\publish_github.ps1 -IncludeNonSource
```

仓库里的文件是**网站根目录**（`index.html` 在最外层）。不再建议开 GitHub Pages 做预览：仓库曾经公开，预览会把源码和运维说明一起暴露；预览用本地 `node tools/serve.mjs` 即可（只监听 localhost）。

---

## 十一、部署上线（腾讯云 Lighthouse + nginx）

线上地址：<https://www.czfamed.com/>（英文在根目录，中文 `/zh/`，土耳其语 `/tr/`，俄语 `/ru/`）。
链路：**改内容 → 重新生成 → 推 GitHub → 服务器 `git pull`**。

服务器：腾讯云轻量应用服务器 `43.172.68.85`（OpenCloudOS），网站目录 `/var/www/famed-website`
就是这个仓库的克隆；nginx 直接把它当网站根目录，配置在
`/etc/nginx/conf.d/www.czfamed.com.conf`。

```powershell
cd "D:\agent开发\菲美得\网站源码-GitHub"
node tools\generate_site.mjs                 # 重新生成整站（四语共 112 页 + sitemap.xml + robots.txt）
node tools\check_site.mjs                    # 上线前自检
git add -A; git commit -m "改了什么"; git push origin main
ssh root@43.172.68.85 "cd /var/www/famed-website && git pull --ff-only"
```

拉取完即生效，静态文件不需要重启 nginx。

### 自动拉取（2026-11-16 已配置）

服务器上装了每分钟执行一次的同步任务，**push 到 `main` 之后不用再手动 pull**，
最多 1 分钟内官网自动更新：

| 项目 | 位置 |
|---|---|
| 同步脚本 | `/usr/local/bin/famed-site-pull.sh` |
| cron 条目（root） | `* * * * * /usr/local/bin/famed-site-pull.sh` |
| 运行日志 | `/var/log/famed-site-pull.log`（weekly 轮转，保留 4 份） |
| 锁文件 | `/var/lock/famed-site-pull.lock`（上一轮没跑完就跳过） |

脚本做三件事：`git fetch origin main` → 与本地 HEAD 比对 → 不一致就 `git reset --hard origin/main`。

注意两点：

1. **服务器目录是只读镜像**，不要在服务器上直接改文件——下次同步会被 GitHub 上的版本覆盖。
2. 想临时停用：`crontab -e` 删掉那一行，或把脚本 `chmod -x`。

### 怎么确认上线成功

1. 服务器上看版本：`cd /var/www/famed-website && git log --oneline -1`，应为刚推的提交；
2. 线上探活：`curl -s -o /dev/null -w "%{http_code}\n" https://www.czfamed.com/`；
3. 浏览器 `Ctrl+F5` 强刷（CSS/JS 有缓存）。

### 出问题时先看这里

| 现象 | 处理 |
|---|---|
| 推了但线上没变 | 服务器没拉：`cd /var/www/famed-website && git pull --ff-only` |
| pull 报冲突 | 服务器上有手工改过的文件：`git status` 看清后备份，再 `git checkout -- .` 或 `git reset --hard origin/main` |
| 页面 404 | 确认 nginx 的 `root` 仍是 `/var/www/famed-website`；改过配置就 `nginx -t && nginx -s reload` |
| 样式没更新 | 强刷页面；再确认 `/assets/css/site.css` 返回的是新文件 |
| 证书到期 | 证书在 `/etc/nginx/ssl/czfamed/`，换文件后 `nginx -s reload` |

### 安全性：仓库内部文件不对外

站点根目录就是仓库，所以 nginx 里做了拦截（2026-11-16）：`/tools/`、`/.github/`、点文件、
`*.md`、`*.bak`、`*.mjs`、`*.py`、`*.yml` 一律返回 404。改配置前的原件备份在
`/root/www.czfamed.com.conf.bak-20261116`。

发布脚本（`tools/publish_github.ps1`）和站点 `.gitignore` 都会排除
`_tmp_chrome/`（Chrome 自动化配置，含 Cookie/登录库）和 `.tmp/`；nginx 里也建议加
`location ~ ^/(_tmp_chrome|\.tmp|\.git)/ { return 404; }` 兜底。

### 安全响应头（2026-12-04 新增，待服务器执行）

线上原本缺 CSP/HSTS/X-Frame-Options 等全套安全头。配置片段已写好：
`D:\agent开发\菲美得\nginx-security-headers.conf`，复制进
`/etc/nginx/conf.d/www.czfamed.com.conf` 的 `server {}` 块后 `nginx -t && nginx -s reload`。
其中 CSP 是给当前站量身写的（允许本站、内联脚本、Google 地图 iframe、Formspree），
不要直接套用到别的站点。验证：

```bash
curl -sI https://www.czfamed.com/ | grep -iE 'content-security|strict-transport|x-frame|x-content|referrer|permissions'
```

### 询盘接口 Formspree 的加固（需要后台操作）

`https://formspree.io/f/meaqbowe` 写在每个联系页的 `SITE_CONFIG` 里，静态站在**代码侧无法隐藏**
（任何人查看源码都能拿到）；`_gotcha` 蜜罐只是提高机器人成本，不构成防护。真正的控制在 Formspree 后台：

1. 表单 → Settings → **Restrict to domain**，填 `www.czfamed.com`（以及 `czfamed.com` 若同时用）；
2. 打开 **reCAPTCHA / 垃圾过滤**（Formspree 自带 spam filter 建议全开）；
3. 在 Dashboard 看提交量，异常时直接轮换表单 endpoint（改 `tools\content.mjs` 的 `formEndpoint` 后重新生成）。

若被刷得严重，也可以把 `formEndpoint` 置空，回到 `mailto:` 兜底模式。

### Cloudflare Workers 遗留文件（2026-12-04 已清理）

`wrangler.jsonc`、`.assetsignore`、`.github/workflows/deploy-cloudflare.yml` 已从站点源码删除
（主站早已走腾讯云 nginx，Workers 只在早期用过）。如果 Cloudflare 后台还有 `famed-website`
的 Git 构建，需要手动删掉，避免仓库转私有后它拉不到代码。