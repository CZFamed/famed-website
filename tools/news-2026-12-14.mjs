/**
 * 2026-12-14 周更：12 条稿件，按"每个语种 3 条、只放该市场内容"编排。
 *
 * 结构与 news.mjs 的 BASE_NEWS 一致；每条只在一个语种出现，因此只写该语种
 * 字段并声明 langs，写法与 news-locale.mjs 的 LOCALE_NEWS、上周的
 * news-2026-12-07.mjs 相同。
 *
 * 数字全部取自来源原文（2026-12-14 复核）：
 * - BigMint 全球废钢周报（12-12）、乌克兰废钢出口关税（12-11）
 * - SteelOrbis 乌克兰 €180/吨 关税延长（12-03）、乌克兰国家海关署公告（12-02）
 * - Drewry WCI（12-10，经 Daily Cargo News）
 * - Mysteel 全国生铁（12-11 16:35）、Mysteel 废钢破碎料调研（12-11 16:37）
 * - 上海航运交易所 SCFI（12-11，经工商时报）
 * - SMM 土耳其螺纹钢周评（12-11）、BigMint 南亚废钢（12-11）
 * - SteelHome 土耳其 ÇİB 非洲/东南亚拓展（12-03）
 * - Metaltorg ЕВРАЗ ЗСМК 商品生铁扩产（12-07）
 * - РЖД-Партнер 白俄罗斯—中国集装箱过境运价（12-09）
 * - SteelOrbis 欧亚经济委员会乌克兰不锈钢管反倾销（12-02）
 *
 * 封面图为 Pexels 示意图，出处与许可见 assets/img/news/CREDITS.json。
 */
export const NEWS_2026_12_14 = [
  /* ======================= 英文站：国际买家 ======================= */
  {
    slug: "global-ferrous-scrap-december-2026",
    date: "2026-12-14",
    dateText: { en: "14 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-global-ferrous-scrap-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "Global ferrous scrap stays sluggish as Turkey holds and US exporters stand firm",
    },
    summary: {
      en: "Deep-sea scrap in Turkey held near USD 398/t CFR in the week to 12 December on thin mill buying, while US exporters kept firm offers after strong December domestic settlements. Japan's Kanto export tender slipped, Pakistan improved and Bangladesh stayed sidelined by financing costs.",
    },
    caption: {
      en: "Deep-sea HMS 80:20 in Turkey held near USD 398/t CFR in the week to 12 December, with US-origin material at USD 395–398/t. Source: BigMint.",
    },
    body: [
      {
        en: "Global ferrous scrap markets were mixed in the week ended 12 December. Turkey and India held steady on cautious buying, Pakistan showed improving demand, Bangladesh stayed subdued on financing constraints, and Japan's Kanto export tender price declined in the December round.",
      },
      {
        en: "Turkey's deep-sea market was largely stable, with HMS 80:20 assessed at about USD 398/t CFR amid subdued trading, limited mill buying and weak downstream demand. US-origin material traded in a USD 395–398/t range, so the spread between the two origins has all but closed.",
      },
      {
        en: "US exporters kept offers firm, supported by strong December domestic settlements, and extended selective discounts only to regular buyers. That is the clearest signal that the US floor is holding even as export demand thins.",
      },
      {
        en: "The Japanese tender decline points the other way: Asian supply is looser than the Atlantic basin, which is why the Kanto benchmark softened while US offers did not. Pakistan's improvement is the only demand-side positive in the report.",
      },
      {
        en: "For buyers, this is a flat-to-firm market rather than a rally. January cargoes may tick up on restocking, but with Turkish mills buying hand-to-mouth there is no case for chasing volume now; keep offer validity short and price the January risk separately.",
      },
    ],
    source: [
      {
        name: { en: "BigMint — weekly round-up, global ferrous scrap, 12 December 2026" },
        url: "https://www.bigmint.co/insights/detail/weekly-round-up-global-ferrous-scrap-markets-remain-sluggish-japan-s-kanto-tender-price-declines-in-dec-26-817322",
        date: "2026-12-12",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          en: "Deep-sea scrap import price, HMS 80:20 (USD/t CFR)",
        },
        items: [
          { label: { en: "Turkey, 12 Dec 2026" }, value: 398, text: "398" },
          { label: { en: "US-origin tradable" }, value: 396, text: "395–398" },
        ],
        note: { en: "Source: BigMint, week ended 12 December 2026." },
      },
    ],
  },
  {
    slug: "ukraine-scrap-export-duty-2036",
    date: "2026-12-14",
    dateText: { en: "14 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-ukraine-scrap-export-duty-2036",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "Ukraine locks its scrap export duty at EUR 180/t until September 2036",
    },
    summary: {
      en: "Ukraine has doubled the application period of its ferrous scrap export duty from ten to twenty years under Law No. 4903, keeping the rate at EUR 180/t and the zero export quota in place until 15 September 2036. The State Customs Service confirmed the change on 2 December.",
    },
    caption: {
      en: "Ukraine's ferrous scrap export duty stays at EUR 180/t with a zero export quota, now until 15 September 2036 under Law No. 4903. Source: State Customs Service of Ukraine / BigMint.",
    },
    body: [
      {
        en: "Ukraine's State Customs Service confirmed on 2 December that the country has extended its export duty on ferrous waste and scrap from ten to twenty years. The change comes under Law No. 4903 of 9 June 2026, and the duty will apply until 15 September 2036.",
      },
      {
        en: "The rate is unchanged at EUR 180 per tonne, but the horizon is not: a measure that would have lapsed is now a two-decade policy anchor. Ukraine is also keeping its zero export quota on ferrous scrap, so in practice any legal export has to clear a duty-paid shipment above that quota.",
      },
      {
        en: "The same law introduces, from 7 December, Ukraine's first export duty on granite and building stone, also for ten years. Kyiv is taxing raw-material exports across the board, not only in metals.",
      },
      {
        en: "The rationale is domestic. Ukraine's steel sector is rebuilding around electric steelmaking and reconstruction demand, and scrap is the input it cannot afford to ship out. In September the European Business Association asked to keep the zero quota in place, and its members proposed a EUR 180/t duty for all destinations if the restriction were ever lifted, subject to Ukraine's international obligations.",
      },
      {
        en: "For buyers this is structural rather than temporary. Turkey, the world's largest scrap importer, used Ukrainian material as a short-sea alternative to deep-sea cargoes, and that channel is now closed for twenty years, tightening the Black Sea balance while Atlantic supply is firm. Foundries quoting castings out of Turkey or the EU are working from a higher raw-material floor than Chinese suppliers priced off domestic pig iron.",
      },
    ],
    source: [
      {
        name: { en: "SteelOrbis — Ukraine extends EUR 180/mt scrap export duty until September 2036" },
        url: "https://www.steelorbis.com/steel-news/latest-news/ukraine-extends-180mt-scrap-export-duty-until-september-2036-1495650.htm",
        date: "2026-12-03",
      },
      {
        name: { en: "BigMint — Ukraine extends ferrous scrap export duty until Sep'36" },
        url: "https://www.bigmint.co/insights/detail/ukraine-extends-ferrous-scrap-export-duty-until-sep36-817242",
        date: "2026-12-11",
      },
    ],
  },
  {
    slug: "drewry-wci-10-december-2026",
    date: "2026-12-14",
    dateText: { en: "14 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-drewry-wci-10-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "Drewry index edges up 1% as Asia–Europe rates lead",
    },
    summary: {
      en: "The World Container Index rose 1% to USD 4,358 per 40ft on 10 December, led by Asia–Europe. Shanghai–Rotterdam gained 6% to USD 4,244 and Shanghai–Genoa 4% to USD 5,793, while transpacific west coast rates slipped.",
    },
    caption: {
      en: "Drewry's WCI rose 1% to USD 4,358 per 40ft on 10 December; Shanghai–Rotterdam gained 6% to USD 4,244. Source: Drewry.",
    },
    body: [
      {
        en: "The Drewry World Container Index edged up 1% to USD 4,358 per 40ft container this week, ending a run of declines and turning on Asia–Europe.",
      },
      {
        en: "Shanghai–Rotterdam rose 6% to USD 4,244 per 40ft and Shanghai–Genoa 4% to USD 5,793, supported by robust demand and persistent congestion at European ports.",
      },
      {
        en: "Carriers are pushing mid-December FAK increases to strengthen their position ahead of the contract renewal season, with a pre-Chinese New Year demand surge already visible.",
      },
      {
        en: "Capacity is being managed tighter: two blank sailings are announced for next week, up from one this week, which supports the rate push on the headhaul.",
      },
      {
        en: "The risk sits on the other side of the ledger. If the Suez return accelerates and capacity re-enters faster than demand absorbs it, the pre-holiday gains can unwind quickly; for January deliveries to Europe, book early and treat the FAK increase as a separate line rather than a blended rate.",
      },
    ],
    source: [
      {
        name: { en: "Drewry / Daily Cargo News — World Container Index, 10 December 2026" },
        url: "https://www.thedcn.com.au/news/world-container-index-10-december-2026",
        date: "2026-12-10",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          en: "WCI spot rates by lane, 10 December 2026 (USD per 40ft)",
        },
        items: [
          { label: { en: "Shanghai–Genoa" }, value: 5793, text: "5,793" },
          { label: { en: "Shanghai–Rotterdam" }, value: 4244, text: "4,244" },
          { label: { en: "WCI composite" }, value: 4358, text: "4,358" },
        ],
        note: { en: "Source: Drewry World Container Index, 10 December 2026." },
      },
    ],
  },

  /* ======================= 中文站：中国市场 ======================= */
  {
    slug: "zh-pig-iron-11-december-2026",
    date: "2026-12-14",
    dateText: { zh: "2026年12月14日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-zh-pig-iron-11-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "全国生铁价格主稳个调，铸造生铁 Z18 均价 2968 元/吨",
    },
    summary: {
      zh: "12 月 11 日全国生铁市场主稳个调、成交偏弱。10 城炼钢生铁 L8-L10 均价 2628 元/吨，较上一交易日下调 2 元；铸造生铁 Z18 均价 2968 元/吨、球墨铸铁 Q10 均价 2994 元/吨，均持稳。",
    },
    caption: {
      zh: "12 月 11 日，10 城铸造生铁 Z18 均价 2968 元/吨、8 城球墨铸铁 Q10 均价 2994 元/吨，均持稳；炼钢生铁 L8-L10 均价 2628 元/吨。来源：我的钢铁网。",
    },
    body: [
      {
        zh: "12 月 11 日，全国生铁价格主稳个调，市场成交偏弱。10 城炼钢生铁 L8-L10 均价报 2628 元/吨，较上一交易日下调 2 元/吨。",
      },
      {
        zh: "铸造端持平：10 城铸造生铁 Z18 均价 2968 元/吨，8 城球墨铸铁 Q10 均价 2994 元/吨，均与上一交易日持平。铸造生铁已连续两个报价周期维持在 2968 元/吨。",
      },
      {
        zh: "成本端，焦炭市场暂稳，铁矿石窄幅震荡，原料价格波动有限，对生铁价格底部仍有支撑。",
      },
      {
        zh: "供需两弱格局延续：生铁企业高炉开工率维持低位，在产企业库存尚可，供应端压力不大；下游铸造企业受终端订单不足影响，以按需采购为主，批量补库意愿不强。",
      },
      {
        zh: "期螺偏弱震荡、废钢价格低位运行，贸易商多持稳观望，实际成交以议价为主。综合看，成本有支撑但需求缺增量，预计短期继续持稳运行，个别市场小幅调整。对采购方而言，这是锁量不锁价的窗口，可把 1 月用量分批下单、逐批议价。",
      },
    ],
    source: [
      {
        name: { zh: "我的钢铁网 — Mysteel日报：全国生铁价格主稳个调" },
        url: "https://shengtie.mysteel.com/a/26121113/6B4882A8A90D206B.html",
        date: "2026-12-11",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          zh: "全国生铁均价，12 月 11 日（元/吨）",
        },
        items: [
          { label: { zh: "球墨铸铁 Q10（8 城）" }, value: 2994, text: "2,994" },
          { label: { zh: "铸造生铁 Z18（10 城）" }, value: 2968, text: "2,968" },
          { label: { zh: "炼钢生铁 L8-L10（10 城）" }, value: 2628, text: "2,628" },
        ],
        note: { zh: "来源：我的钢铁网，2026 年 12 月 11 日。" },
      },
    ],
  },
  {
    slug: "zh-scrap-shredder-december-2026",
    date: "2026-12-14",
    dateText: { zh: "2026年12月14日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-zh-scrap-shredder-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "废钢破碎线开工率微升至 35.25%，结束连续三周持平",
    },
    summary: {
      zh: "截至 12 月 11 日，华东废钢破碎料价格指数 1942.53 元/吨，周环比下调 0.98 元。全国 242 条破碎线开工率升至 35.25%，较上周增加 0.41 个百分点，产能利用率 10.10%。",
    },
    caption: {
      zh: "截至 12 月 9 日，全国 242 条废钢破碎线开工率 35.25%、产能利用率 10.10%，结束连续三周持平。来源：我的钢铁网。",
    },
    body: [
      {
        zh: "截至 12 月 11 日，华东地区废钢破碎料价格指数为 1942.53 元/吨，较上周下调 0.98 元/吨；Mysteel 全国破碎料价格指数 1884.96，较前一日增 0.54。",
      },
      {
        zh: "价格已在底部区间：钢厂亏损微降，但加工、运输、人工成本刚性，多数破碎线处于微利甚至倒挂状态，这是开工率不敢再降、也不敢大幅提产的根本原因。",
      },
      {
        zh: "供给端出现拐点。截至 12 月 9 日，Mysteel 统计全国 242 条废钢破碎线开工率 35.25%，较上周增加 0.41 个百分点，结束了此前连续三周的持平；产能利用率 10.10%，周环比上涨 0.02 个百分点。",
      },
      {
        zh: "产量与库存同步小幅回升：破碎料实际产量 15.47 万吨，周环比增加 0.04 万吨；库存量 22.78 万吨，周环比增加 0.43 万吨。35.25% 仍处历史低位，242 条样本中超过六成停产或半停产。",
      },
      {
        zh: "钢厂冬储意愿不佳，废钢市场供需双弱格局未改，但累库速度已放缓，价格底部特征渐显。对铸造和电炉用户而言，1 月废钢难有大跌也难有大涨，按 1950–2000 元/吨的区间安排冬储节奏，比赌方向更稳妥。",
      },
    ],
    source: [
      {
        name: { zh: "我的钢铁网 — Mysteel调研：破碎线开工率微升 破碎料价格窄幅盘整" },
        url: "https://feigang.mysteel.com/a/26121115/A1F17C2A68B63EBB.html",
        date: "2026-12-11",
      },
    ],
    charts: [
      {
        after: 3,
        title: {
          zh: "全国废钢破碎线开工率与产能利用率（%）",
        },
        items: [
          { label: { zh: "开工率" }, value: 35.25, text: "35.25%" },
          { label: { zh: "产能利用率" }, value: 10.1, text: "10.10%" },
        ],
        note: { zh: "来源：我的钢铁网，样本 242 条，截至 2026 年 12 月 9 日。" },
      },
    ],
  },
  {
    slug: "zh-scfi-11-december-2026",
    date: "2026-12-14",
    dateText: { zh: "2026年12月14日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-zh-scfi-11-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "SCFI 三连涨至 3715.63 点，欧洲线单周涨 15.85%",
    },
    summary: {
      zh: "12 月 11 日上海出口集装箱运价指数上涨 109.19 点至 3715.63 点，涨幅 3.03%，连涨三周。欧洲线涨 15.85% 至 4707 美元/FEU，地中海线涨 9.48%，美西线续跌 3.15%。",
    },
    caption: {
      zh: "12 月 11 日 SCFI 报 3715.63 点，周涨 3.03%；远东—欧洲 4707 美元/FEU、涨 15.85%，远东—美西 5899 美元/FEU、跌 3.15%。来源：上海航运交易所。",
    },
    body: [
      {
        zh: "12 月 11 日，上海航运交易所公布最新一期 SCFI，上涨 109.19 点至 3715.63 点，周涨幅 3.03%，实现三连涨。",
      },
      {
        zh: "欧洲线领涨：远东到欧洲每 FEU 大涨 644 美元至 4707 美元，涨幅 15.85%；远东到地中海上涨 575 美元至 6639 美元，涨幅 9.48%。",
      },
      {
        zh: "美线分化：远东到美西续跌 192 美元至 5899 美元，跌幅 3.15%；远东到美东反弹 19 美元至 8115 美元，涨幅 0.23%。",
      },
      {
        zh: "船公司计划 12 月 15 日起再推涨价函：美西每 40 尺柜喊涨约 1000–1100 美元、现货价 7300–7500 美元；美东喊涨 1500–2000 美元、现货价逼近 10000 美元；欧洲喊涨约 800 美元、现货价 4300–4500 美元。",
      },
      {
        zh: "能否落地取决于春节前出货量与船公司控舱。明年春节在 2 月初，节前备货 12 月中下旬启动，现货价预计从 12 月中至 1 月走升。对出口企业，欧洲线 1 月船期建议本周内锁舱，并把 15 日后的涨价函单独列价、不要混进长约比价。",
      },
    ],
    source: [
      {
        name: { zh: "工商时报 — SCFI连三红 船公司喊涨节前行情" },
        url: "https://wantrich.chinatimes.com/news/20261211900429-420101",
        date: "2026-12-11",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          zh: "SCFI 主要航线运价周变动，12 月 11 日（%）",
        },
        items: [
          { label: { zh: "远东—欧洲" }, value: 15.85, text: "+15.85%" },
          { label: { zh: "远东—地中海" }, value: 9.48, text: "+9.48%" },
          { label: { zh: "远东—美东" }, value: 0.23, text: "+0.23%" },
          { label: { zh: "远东—美西" }, value: -3.15, text: "-3.15%" },
        ],
        note: { zh: "来源：上海航运交易所，2026 年 12 月 11 日。" },
      },
    ],
  },

  /* ======================= 土耳其站 ======================= */
  {
    slug: "tr-rebar-december-2026",
    date: "2026-12-14",
    dateText: { tr: "14 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-tr-rebar-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "Türkiye'de inşaat demiri 608 dolara geriledi, alıcılar yıl sonunda çekildi",
    },
    summary: {
      tr: "Türkiye inşaat demiri fabrika çıkış fiyatı haftalık 9 dolar düşüşle 608 dolar/ton EXW oldu. Yıl sonu durgunluğu ve nakit sıkışıklığı nedeniyle düzenli alıcıların alımı durdurduğu, talebin ocak sonuna kadar toparlanmayacağı belirtiliyor.",
    },
    caption: {
      tr: "11 Aralık 2026'da Türkiye inşaat demiri fabrika çıkış fiyatı 608 dolar/ton EXW'ye geriledi; Marmara 615–630, İskenderun 596–609 dolar/ton. Kaynak: SMM.",
    },
    body: [
      {
        tr: "Bu hafta Türkiye inşaat demiri fabrika çıkış fiyatı haftalık 9 dolar/ton düşüşle 608 dolar/ton EXW (KDV hariç) seviyesine geriledi.",
      },
      {
        tr: "Bölgesel fiyatlar: Marmara 615–630 dolar, İskenderun'da iki fabrika 596 ve 609 dolar, kazadan etkilenen tesis 600–602 dolar/ton EXW. İzmir'de alıcı 597 dolar peşin teklif etti, fabrika kabul etmedi; peşin ile vadeli arasındaki fark yaklaşık 10 dolar/ton.",
      },
      {
        tr: "Asıl haber talep tarafında: yıl sonu inşaat durgunluğu ve nakit sıkışıklığı nedeniyle düzenli alıcıların alımı durdurduğu, piyasanın ocak sonuna kadar iyileşme beklemediği belirtiliyor.",
      },
      {
        tr: "İhracat 610–625 dolar/ton FOB aralığında, işlem yok. Kütük ithalatı 510 dolar/ton CFR'de sabit; sıcak haddelenmiş rulo ihracatı 12 dolar artışla 660 dolar/ton FOB'a çıkarken ithalat 548 dolar/ton CFR oldu, iç piyasa 648 dolar/ton EXW'ye geriledi. Merkez Bankası politika faizini %36'da tuttu.",
      },
      {
        tr: "Yorumumuz: fabrikalar peşin ödemeye iskonto yapıyor, yani nakit talebi fiyattan daha belirleyici. Ocak teslimi için fiyatı şimdi sabitlemek yerine teslim penceresini ocak ortasına alıp peşin iskontosunu ayrı müzakere etmek daha avantajlı.",
      },
    ],
    source: [
      {
        name: { tr: "SMM — Türkiye market haftalık değerlendirmesi, 11 Aralık 2026" },
        url: "https://news.smm.cn/live/detail/3DJC2WBLYDAPQFH77HHVJCKZ6JIXMIJ4DXHWVIQ",
        date: "2026-12-11",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          tr: "Türkiye inşaat demiri fabrika çıkış fiyatları, 11 Aralık 2026 (dolar/ton EXW)",
        },
        items: [
          { label: { tr: "Marmara (üst)" }, value: 630, text: "615–630" },
          { label: { tr: "Ülke ortalaması" }, value: 608, text: "608" },
          { label: { tr: "İskenderun (alt)" }, value: 596, text: "596–609" },
        ],
        note: { tr: "Kaynak: SMM, 11 Aralık 2026." },
      },
    ],
  },
  {
    slug: "tr-scrap-import-december-2026",
    date: "2026-12-14",
    dateText: { tr: "14 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-tr-scrap-import-december-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "Türkiye hurda ithalatı 398 dolarda sabit kaldı, ABD teklifleri sert",
    },
    summary: {
      tr: "12 Aralık haftasında Türkiye'nin derin deniz hurda ithalatı HMS 80:20 bazında 398 dolar/ton CFR civarında sabit kaldı. ABD'li ihracatçılar, güçlü aralık iç piyasa anlaşmalarının desteğiyle tekliflerini yüksek tutuyor.",
    },
    caption: {
      tr: "Türkiye'de HMS 80:20 hurda ithalatı 12 Aralık haftasında 398 dolar/ton CFR'de sabit kaldı; ABD menşeli mal 395–398 dolar/ton. Kaynak: BigMint.",
    },
    body: [
      {
        tr: "12 Aralık ile biten haftada Türkiye'nin derin deniz hurda ithalat fiyatı HMS 80:20 bazında 398 dolar/ton CFR civarında sabit kaldı; işlem hacmi sınırlı.",
      },
      {
        tr: "ABD menşeli malın işlem gördüğü aralık 395–398 dolar/ton. Yani menşe farkı neredeyse kapandı; alıcı için ABD ile diğer menşeler arasında fiyat avantajı kalmadı.",
      },
      {
        tr: "ABD'li ihracatçılar tekliflerini sert tutuyor: aralık ayı iç piyasa anlaşmaları güçlü geçti, satıcılar yalnızca düzenli alıcılara sınırlı indirim yapıyor.",
      },
      {
        tr: "Bölgesel tablo karışık: Hindistan sabit, Pakistan'da talep iyileşiyor, Bangladeş finansman kısıtı nedeniyle durgun. Ukrayna ise hurda ihracat vergisini 2036'ya kadar uzattı; Karadeniz'den kısa deniz yolu arzı yirmi yıl boyunca kapalı kalacak.",
      },
      {
        tr: "Yorumumuz: taban sağlam ama talep yok, bu yüzden ocakta sınırlı bir artış bekliyoruz, ralli değil. Ocak üretimi için hurda tarafını şimdi kilitlemek yerine ocak ilk yarısında kademeli alım yapmak ve teklif geçerliliğini kısa tutmak daha doğru.",
      },
    ],
    source: [
      {
        name: { tr: "BigMint — Güney Asya hurda ithalat piyasası, 11 Aralık 2026" },
        url: "https://www.bigmint.co/insights/detail/south-asia-ferrous-scrap-import-markets-remain-muted-as-buyers-show-price-resistance-817366",
        date: "2026-12-11",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          tr: "Türkiye hurda ithalat fiyatı, HMS 80:20 (dolar/ton CFR)",
        },
        items: [
          { label: { tr: "ABD menşeli işlem aralığı" }, value: 396.5, text: "395–398" },
          { label: { tr: "Türkiye değerlendirmesi" }, value: 398, text: "398" },
        ],
        note: { tr: "Kaynak: BigMint, 12 Aralık 2026 haftası." },
      },
    ],
  },
  {
    slug: "tr-cib-africa-expansion-2026",
    date: "2026-12-14",
    dateText: { tr: "14 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-tr-cib-africa-expansion-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "ÇİB Senegal'e çıkarma yaptı, sırada Libya ve Kamboçya var",
    },
    summary: {
      tr: "Türkiye Çelik İhracatçıları Birliği (ÇİB), 29 Kasım–2 Aralık'ta Dakar'da 16 firma ve 20 temsilciyle 300'den fazla ikili görüşme yaptı. Birlik, Libya ve Kamboçya'ya da heyet planlıyor.",
    },
    caption: {
      tr: "ÇİB, 29 Kasım–2 Aralık'ta Dakar'da 16 firma ve 300'den fazla ikili görüşme gerçekleştirdi; sırada Libya ve Kamboçya var. Kaynak: SteelHome.",
    },
    body: [
      {
        tr: "ÇİB, 29 Kasım–2 Aralık 2026 tarihlerinde Senegal'in başkenti Dakar'da bir heyet programı düzenledi: 16 Türk firmasından 20 temsilci ve komşu ülkelerden 55 iş insanı katıldı, 300'den fazla ikili görüşme yapıldı.",
      },
      {
        tr: "Programa ÇİB Başkanı Uğur Dalbeler, Yönetim Kurulu Üyesi Mehmet Ali Fincan ve Türkiye'nin Dakar Büyükelçisi ile Ticaret Müşaviri katıldı.",
      },
      {
        tr: "Sıradaki durak Libya: 4. Türkiye–Afrika Zirvesi 8–9 Aralık'ta Trablus'ta yapıldı; DEİK bünyesindeki Türkiye–Libya İş Konseyi bir heyet organize ediyor. Libya'nın yeniden inşa gündemi çelik ve yapı malzemesi talebi açısından en somut fırsat olarak görülüyor.",
      },
      {
        tr: "Üçüncü durak Güneydoğu Asya: Türkiye–Kamboçya İş Konseyi 15–20 Aralık'ta Phnom Penh'e özel sektör heyeti götürüyor; görüşmelerde inşaat ve yapı malzemesi firmalarına öncelik verilecek.",
      },
      {
        tr: "Yorumumuz: bu rota değişikliğinin nedeni AB'de dördüncü çeyrek kotasının tükenmesi ve Avrupa talebinin zayıflığı. Türk üreticiler ihracat pazarlarını Afrika ve Asya'ya kaydırıyor; bu iç piyasada rekabeti artırırken AB'ye giden tedarik zincirlerinde Türk oyuncuların payını azaltabilir. Türkiye'den alım yapıyorsanız, ihracat odaklı üreticilerle çalışırken teslim tarihlerini kotaya değil, üreticinin ihracat yoğunluğuna göre planlayın.",
      },
    ],
    source: [
      {
        name: { tr: "SteelHome — Türkiye çelik sektörü Afrika ve Güneydoğu Asya'ya açılıyor" },
        url: "https://en.steelhome.com/news/3634588",
        date: "2026-12-03",
      },
    ],
  },

  /* ======================= 俄语站 ======================= */
  {
    slug: "ru-evraz-zsmk-pig-iron-2026",
    date: "2026-12-14",
    dateText: { ru: "14 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-ru-evraz-zsmk-pig-iron-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "ЕВРАЗ ЗСМК увеличил мощности по товарному чугуну в 1,5 раза — до 800 тыс. тонн в год",
    },
    summary: {
      ru: "Западно-Сибирский металлургический комбинат ЕВРАЗа в Новокузнецке увеличил мощности по выпуску товарного чугуна в 1,5 раза, до 800 тыс. т в год. В 2026 году запущен новый участок разливочных машин доменного цеха, инвестиции превысили 3 млрд рублей.",
    },
    caption: {
      ru: "ЕВРАЗ ЗСМК увеличил мощности по товарному чугуну до 800 тыс. т в год, инвестиции — более 3 млрд рублей. Источник: Metaltorg.",
    },
    body: [
      {
        ru: "ЕВРАЗ ЗСМК в Новокузнецке увеличил производственные мощности по выпуску товарного чугуна в 1,5 раза — до 800 тыс. тонн в год.",
      },
      {
        ru: "Об этом сообщил губернатор Кемеровской области Илья Середюк на осмотре цехов предприятия с участием министра экономического развития Максима Решетникова.",
      },
      {
        ru: "В 2026 году на комбинате запустили новый участок разливочных машин доменного цеха. Инвестиции превысили 3 млрд рублей, на новом участке создано 40 рабочих мест.",
      },
      {
        ru: "Показательно, что расширение идёт «несмотря на сложную ситуацию на рынке»: в металлургии сейчас спад, но товарный чугун — экспортный и литейный продукт с более устойчивым спросом, чем сляб.",
      },
      {
        ru: "Что это значит для покупателей: предложение российского товарного чугуна на внутреннем и экспортном рынке вырастет, и у литейных заводов появится альтернатива китайскому и украинскому чугуну по цене и логистике. На 2027 год имеет смысл запросить у российских поставщиков цену на чушковый чугун как второй ориентир при сравнении с китайской котировкой.",
      },
    ],
    source: [
      {
        name: { ru: "Metaltorg — ЕВРАЗ ЗСМК увеличил мощности по товарному чугуну" },
        url: "https://www.metaltorg.ru/n/9B9EA1",
        date: "2026-12-07",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          ru: "Мощности ЕВРАЗ ЗСМК по товарному чугуну (тыс. т в год)",
        },
        items: [
          { label: { ru: "До расширения" }, value: 533, text: "≈533" },
          { label: { ru: "После расширения" }, value: 800, text: "800" },
        ],
        note: { ru: "Источник: Metaltorg, 7 декабря 2026." },
      },
    ],
  },
  {
    slug: "ru-rzd-belarus-china-transit-2026",
    date: "2026-12-14",
    dateText: { ru: "14 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-ru-rzd-belarus-china-transit-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "РЖД утвердили спецтарифы на транзит контейнеров из Беларуси в Китай",
    },
    summary: {
      ru: "Правление РЖД установило тарифные ставки на транзит грузов в приватных контейнерах по маршруту Красное — Озинки/Канисай/Карталы. Ставка на 20-футовый контейнер — 326 швейцарских франка, на 40-футовый — 632 франка.",
    },
    caption: {
      ru: "РЖД установили ставки на транзит из Беларуси в Китай: 326 швейцарских франка за 20-футовый и 632 — за 40-футовый контейнер по маршруту Красное — Озинки/Канисай. Источник: РЖД-Партнер.",
    },
    body: [
      {
        ru: "Правление ОАО «РЖД» установило тарифные ставки на транзитные перевозки грузов в приватных контейнерах по маршруту Красное — Озинки/Канисай/Карталы.",
      },
      {
        ru: "Ставки действуют на 2026 фрахтовый год в соответствии с Тарифной политикой железных дорог стран СНГ. По маршруту Красное — Озинки/Канисай это 326 швейцарских франков за 20-футовый гружёный универсальный контейнер и 632 франка за 40-футовый.",
      },
      {
        ru: "По маршруту Красное — Карталы ставки выше: 405 и 784 франка соответственно. Опасные грузы под действие тарифов не попадают.",
      },
      {
        ru: "Важное ограничение: тариф применяется только к дополнительному объёму перевозок из Беларуси в Китай сверх 70 тыс. ДФЭ в 2026 году и при выполнении условий по объёмам.",
      },
      {
        ru: "Почему это касается импортёров: обратный поток Беларусь — Китай загружает контейнеры в направлении, где их обычно не хватает, и снижает порожний пробег. Скорее всего, это стабилизирует доступность оборудования на маршрутах Китай — Россия в первом квартале, но не изменит ставки на прямом направлении; при планировании на январь стоит запросить у экспедитора расчёт с учётом обратной загрузки.",
      },
    ],
    source: [
      {
        name: { ru: "РЖД-Партнер — РЖД утвердили специальные тарифы на транзит контейнеров из Беларуси в Китай" },
        url: "https://www.rzd-partner.ru/zhd-transport/news/rzhd-utverdili-spetsialnye-tarify-na-tranzit-konteynerov-iz-belarusi-v-kitay/",
        date: "2026-12-09",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          ru: "Тариф на транзит из Беларуси в Китай (швейцарских франков за контейнер)",
        },
        items: [
          { label: { ru: "Красное — Озинки/Канисай, 40-фут." }, value: 632, text: "632" },
          { label: { ru: "Красное — Озинки/Канисай, 20-фут." }, value: 326, text: "326" },
          { label: { ru: "Красное — Карталы, 40-фут." }, value: 784, text: "784" },
          { label: { ru: "Красное — Карталы, 20-фут." }, value: 405, text: "405" },
        ],
        note: { ru: "Источник: РЖД-Партнер, 9 декабря 2026." },
      },
    ],
  },
  {
    slug: "ru-eec-ukraine-pipe-duty-2026",
    date: "2026-12-14",
    dateText: { ru: "14 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-ru-eec-ukraine-pipe-duty-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "ЕЭК предлагает продлить антидемпинговую пошлину на украинские бесшовные трубы ещё на пять лет",
    },
    summary: {
      ru: "Евразийская экономическая комиссия по итогам повторного расследования предложила продлить действующую антидемпинговую пошлину на бесшовные трубы из нержавеющей стали украинского происхождения ещё на пять лет. Ставка сохранится на уровне 4,32–18,96%.",
    },
    caption: {
      ru: "ЕЭК предлагает сохранить пошлину 4,32–18,96% на украинские бесшовные трубы из нержавеющей стали до 426 мм ещё на пять лет. Источник: SteelOrbis.",
    },
    body: [
      {
        ru: "ЕЭК по итогам повторного пересмотра предложила продлить действующую антидемпинговую пошлину на бесшовные трубы из коррозионностойкой (нержавеющей) стали украинского происхождения ещё на пять лет.",
      },
      {
        ru: "Ставка сохраняется на уровне 4,32–18,96%, установленном решением 2016 года: 4,32% для Centravis Production Ukraine и Interpipe Niko Tube, 18,96% для Oscar Production Association и всех прочих украинских производителей.",
      },
      {
        ru: "Меры действуют в отношении горяче- и холоднодеформированных бесшовных труб диаметром до 426 мм; сейчас они временно продлены до 29 апреля 2027 года.",
      },
      {
        ru: "Расследование начато 30 апреля 2026 года по заявлению ТМК, ТМК-ИНОКС и Cybersteel. Комиссия установила риск возобновления демпинга: в 2025 году маржа при поставках в третьи страны составила 10,16%, хотя отгрузки в ЕАЭС остаются незначительными.",
      },
      {
        ru: "Контекст жёсткий: с 2023 по 2025 год видимое потребление такой продукции в ЕАЭС упало на 25,3%, выпуск — на 14,7%, продажи — на 10,5%, прибыль производителей — на 24%. Для покупателей это сигнал, что ЕАЭС продолжит защищать внутренних производителей нержавеющего сортамента; при закупках трубной продукции из третьих стран стоит заранее проверять код ТН ВЭД и риск пошлины.",
      },
    ],
    source: [
      {
        name: { ru: "SteelOrbis — ЕЭК предлагает продлить пошлину на украинские бесшовные трубы" },
        url: "https://cn.steelorbis.com/hang-ye-dong-tai/hang-ye-dong-tai/ouyajingjiweiyuanhuitiyijiangduiwukelanwufengbuxiugangguanzhengshoudefanqingxiaoshuiyanzhangwu-1495024.htm",
        date: "2026-12-02",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          ru: "ЕАЭС: динамика рынка нержавеющих бесшовных труб, 2023–2025 (%)",
        },
        items: [
          { label: { ru: "Видимое потребление" }, value: -25.3, text: "-25.3%" },
          { label: { ru: "Выпуск" }, value: -14.7, text: "-14.7%" },
          { label: { ru: "Продажи" }, value: -10.5, text: "-10.5%" },
          { label: { ru: "Прибыль производителей" }, value: -24, text: "-24%" },
        ],
        note: { ru: "Источник: SteelOrbis / ЕЭК, 2 декабря 2026." },
      },
    ],
  },
];
