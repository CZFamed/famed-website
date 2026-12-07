/**
 * 2026-12-07 周更：12 条稿件，按"每个语种 3 条、只放该市场内容"编排。
 *
 * 结构与 news.mjs 的 BASE_NEWS 一致；因为每条只在一个语种出现，所以只写该语种
 * 字段并声明 langs，写法与 news-locale.mjs 的 LOCALE_NEWS 相同。
 *
 * 数字全部取自来源原文（2026-12-07 复核）：
 * - Fastmarkets 美国废钢月度展望（12-01）、BigMint 废钢出口（12-04）
 * - ESG Today / Regfollower 报道的 CBAM 扩围临时协议（12-01）
 * - Drewry WCI（12-03，经 Daily Cargo News）
 * - Mysteel 全国生铁（12-04 16:35）、Mysteel 废钢破碎料（12-05 11:42）
 * - 上海航运交易所 SCFI（12-04）
 * - SMM 土耳其螺纹钢周评（12-04）
 * - IndexBox 转 worldsteel 全球/土耳其生铁产量（12-03）
 * - ROLLINGSTOCK 报道彼得罗扎沃茨克机械铸造厂新工段（12-06）
 * - SeaNews 报道 FESCO 与汕头商会、河南新宁智运合作（12-03/12-04）
 * - 生意人报报道"俄罗斯钢铁"协会反对俄铁加价（12-03）
 *
 * 封面图为 Pexels 示意图，出处与许可见 assets/img/news/CREDITS.json。
 */
export const NEWS_2026_12_07 = [
  /* ======================= 英文站：国际买家 ======================= */
  {
    slug: "us-scrap-december-2026-outlook",
    date: "2026-12-07",
    dateText: { en: "7 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-us-scrap-december-2026-outlook",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "US scrap set for a further 6.8% rise in December while export prices slip",
    },
    summary: {
      en: "Fastmarkets' 1 December outlook points to a 6.8% month-on-month rise in US scrap prices for December after a 5.1% increase in November, with its trend indicator at 72.6 and sellers more bullish than buyers. Export prices moved the other way: HMS 80:20 fell USD 5 to USD 358/t FOB, while southeast mini-mills raised December bids by USD 10–12/t.",
    },
    body: [
      {
        en: "Fastmarkets' monthly outlook for 1 December 2026 expects US scrap prices to rise a further 6.8% month on month in December, after a 5.1% increase in November. Its trend indicator stands at 72.6, with brokers and sellers at 75.0 and buyers at 67.9. When sellers are more optimistic than buyers, it usually signals tightening supply rather than stronger end demand, and the agency notes that availability on the supply side is narrowing.",
      },
      {
        en: "The more useful signal this week is the split between export and domestic prices. According to BigMint's assessment on 4 December, US-origin HMS 80:20 on the export market fell USD 5 to USD 358/t FOB, and shredded scrap fell USD 5 to USD 378/t FOB. Domestic demand went the other way: southeast mini-mills raised their December bids by USD 10–12/t against November, and the market expects a further USD 20–22/t. Midwest hot-rolled coil traded at USD 1,540–1,550/t, up USD 20–22.",
      },
      {
        en: "Overseas markets diverge along the same line. Turkey bought US-origin HMS 80:20 at USD 399/t CFR, down from USD 402 a week earlier. In Europe, Rotterdam bulk HMS rose USD 2 to USD 352/t FOB, with dockside prices around EUR 295/t (USD 319/t). In Germany several mills have idled electric arc furnaces because of high power prices, and scrap demand there is running 35–40% below normal — which is why European prices are not following the American print.",
      },
      {
        en: "For a buyer ordering castings from China, the relevant question is which of these prices sits in the supplier's cost base. Chinese foundries price off domestic pig iron and scrap settled in renminbi, not off the US export print, so a falling HMS FOB number does not translate into a cheaper quote on its own. What does move a quote is the direction of the domestic mill bids, and those have now risen two months running while foundry order books stay thin.",
      },
      {
        en: "What this means for buyers — our view: the cost floor under a casting quote is moving up, but weak demand means not all of it reaches the price. That combination is why suppliers neither raise prices sharply nor hold them for long, and why we cost an offer against raw material prices on the day of the order. If you are planning Q1 2027 purchases, cut quote validity from 30 days to 15, or add an adjustment clause tied to published pig iron and scrap indices; split large lots rather than fixing a quarter at one price. Watch two variables into late December: whether more furnaces go into maintenance, and whether mills start restocking earlier than usual.",
      },
    ],
    source: [
      {
        name: { en: "Fastmarkets — US scrap trends outlook, December 2026" },
        url: "https://www.fastmarkets.com/insights/us-scrap-trends-outlook-december-2026/",
        date: "2026-12-01",
      },
      {
        name: { en: "BigMint — ferrous scrap export markets, 4 December 2026" },
        url: "https://www.bigmint.co/insights/detail/ferrous-scrap-export-markets-diverge-as-us-domestic-prices-strengthen-european-demand-weakens-814896",
        date: "2026-12-04",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          en: "Fastmarkets scrap trend indicator — overall and by sample, December 2026 (points)",
        },
        items: [
          { label: { en: "Brokers and sellers" }, value: 75.0, text: "75.0" },
          { label: { en: "Overall indicator" }, value: 72.6, text: "72.6" },
          { label: { en: "Buyers" }, value: 67.9, text: "67.9" },
        ],
        note: {
          en: "Source: Fastmarkets, US scrap trends outlook, 1 December 2026.",
        },
      },
    ],
  },
  {
    slug: "eu-cbam-downstream-extension-2026",
    date: "2026-12-07",
    dateText: { en: "7 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-eu-cbam-downstream-extension-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "EU agrees to extend CBAM to 417 downstream products from 2028, covering EUR 265 billion of imports",
    },
    summary: {
      en: "The European Parliament and the Council reached a provisional deal on 1 December to widen the carbon border adjustment mechanism from basic materials to 417 downstream goods from 1 January 2028, taking covered import value from about EUR 111 billion to EUR 265 billion. The text still needs formal adoption, and the product list and default values are not yet published.",
    },
    body: [
      {
        en: "On 1 December 2026 the European Parliament and the Council reached a provisional political agreement to extend the carbon border adjustment mechanism beyond basic steel, aluminium, cement, fertiliser, electricity and hydrogen. The European Commission puts the value of imports covered before the extension at about EUR 111 billion a year, and at about EUR 265 billion once the new categories apply — roughly a fifth of all goods entering the single market by value.",
      },
      {
        en: "The extension adds 417 product codes from 1 January 2028. Around 80% of them, by weight, are steel or aluminium intensive, and the list runs through fasteners, wire products, tubes and profiles, radiators, household appliances, metal furniture, and parts for machinery and vehicles. Products qualified against three tests: a 5% share of the product's cost exposed to the carbon price, a 10% share of the EU market, and 150,000 tonnes of embedded emissions. The Commission's original December 2025 proposal had listed 180 codes.",
      },
      {
        en: "The deal also carries flanking measures: an anti-circumvention instrument aimed at slight product modifications and re-routing through third countries, a possible temporary exemption for importers, rules on the emissions intensity of imported electricity, and coverage of e-commerce consignments whatever their value from 1 July 2028. The regime is to be reviewed annually from 2028. Climate commissioner Wopke Hoekstra framed the extension as closing the gap that let carbon-intensive downstream goods enter the EU without a carbon price.",
      },
      {
        en: "Nothing is final yet. Both institutions must formally adopt the text, which then enters into force 20 days after publication in the Official Journal — a timetable that points at the first quarter of 2027. The delegated acts that matter to a purchasing department, the definitive product list and the default values and verification rules, are still unpublished, so the difference between a reported 80% carbon cost share and a supplier's actual figure cannot yet be tested.",
      },
      {
        en: "What this means for buyers — our view: this is not a tax you meet in 2028, it is a line that starts appearing in 2027 quotations. Castings carry their emissions mainly in melting the blank and in heat treatment, so the figure depends on the foundry's electricity and on where its pig iron or scrap came from. Expect requests for embedded emissions per part, and expect the answer to require tracing back to your blank supplier rather than to the machining shop. A supplier who can give a verifiable kgCO2e per piece, with a methodology and boundary, moves up the shortlist; one who cannot will be priced on default values, which are set deliberately high.",
      },
    ],
    source: [
      {
        name: { en: "ESG Today — EU reaches deal to expand CBAM to downstream products" },
        url: "https://www.esgtoday.com/eu-reaches-deal-to-expand-cbam-carbon-import-tax-to-more-than-400-downstream-products/",
        date: "2026-12-01",
      },
      {
        name: { en: "Regfollower — EU agrees to expand CBAM scope from 2028" },
        url: "https://regfollower.com/eu-agrees-to-expand-cbam-scope-to-more-products-from-2028/",
        date: "2026-12-01",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          en: "Import value covered by CBAM — 2025 proposal versus 1 December 2026 agreement (EUR billion)",
        },
        items: [
          { label: { en: "After extension" }, value: 265, text: "265" },
          { label: { en: "Before extension" }, value: 111, text: "111" },
        ],
        note: {
          en: "Source: European Commission estimates as reported by ESG Today, 1 December 2026.",
        },
      },
    ],
  },
  {
    slug: "drewry-wci-3-dec-2026",
    date: "2026-12-07",
    dateText: { en: "7 December 2026" },
    category: "industry",
    langs: ["en"],
    image: "news/news-drewry-wci-3-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      en: "Shanghai–Genoa rates jump 16% in a week as Drewry index ends five-week slide",
    },
    summary: {
      en: "Drewry's World Container Index rose 7% to USD 4,308 per 40ft container on 3 December, ending five consecutive weekly declines. Shanghai–Genoa gained 16% to USD 5,577 and Shanghai–Rotterdam 15% to USD 3,994, while Shanghai–New York fell 3% to USD 7,405. Three blank sailings are announced on the transpacific for next week, down from five.",
    },
    body: [
      {
        en: "Drewry's assessment for 3 December 2026 put the World Container Index at USD 4,308 per 40ft container, up 7% week on week and the first increase after five consecutive declines. The move is concentrated on Asia–Europe, which had been the weakest leg through November; the transpacific hardly moved, and one lane fell. A single weekly print is not a trend, but it does mark a change of direction that shippers had been waiting for since early November.",
      },
      {
        en: "By route, Shanghai–Genoa rose 16% to USD 5,577 and Shanghai–Rotterdam 15% to USD 3,994, while the composite went from roughly USD 4,030 to USD 4,308. Shanghai–Los Angeles added 4% to USD 6,696 and Shanghai–New York fell 3% to USD 7,405. The gap between the two transpacific lanes is itself informative: west coast capacity is tighter than the east coast, where new services have been adding slots.",
      },
      {
        en: "Three factors sit behind the Asia–Europe jump. Carriers pushed peak season surcharges and raised FAK rates into the contract season, with Chinese New Year loading starting earlier than usual. The return of services to the Suez Canal has brought vessels on both routings into European ports at the same time, adding to berth congestion at a handful of hubs. And December is when annual contracts are negotiated, so published spot indices tend to move before the contract numbers settle.",
      },
      {
        en: "The transpacific points the other way. Three blank sailings are announced for next week against five this week, so effective capacity rises and Drewry expects rates on that lane to ease. For a buyer shipping from China, that means two different conversations: on Europe, book early and expect surcharges; on the US west coast, there may be a window in the next two weeks before pre-Chinese New Year demand arrives.",
      },
      {
        en: "What this means for buyers — our view: sea freight is the most volatile line in a landed-cost calculation and the one most often left undated in a quotation. Ask for the exact port pair, keep ocean freight separate from the casting price with its own validity, and treat peak season surcharges as a separate line with the conditions under which they bite written down. Castings are heavy, so the volumetric-to-weight ratio decides whether you pay by cubic metre or by tonne; check which basis a forwarder is quoting before comparing two offers.",
      },
    ],
    source: [
      {
        name: { en: "Daily Cargo News — World Container Index, 3 December 2026" },
        url: "https://www.thedcn.com.au/news/world-container-index-3-december-2026",
        date: "2026-12-04",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          en: "World Container Index by route — 3 December 2026 (USD per 40ft container)",
        },
        items: [
          { label: { en: "Shanghai–New York" }, value: 7405, text: "7,405" },
          { label: { en: "Shanghai–Los Angeles" }, value: 6696, text: "6,696" },
          { label: { en: "Shanghai–Genoa" }, value: 5577, text: "5,577" },
          { label: { en: "WCI composite" }, value: 4308, text: "4,308" },
          { label: { en: "Shanghai–Rotterdam" }, value: 3994, text: "3,994" },
        ],
        note: {
          en: "Source: Drewry World Container Index, assessment for 3 December 2026, via Daily Cargo News.",
        },
      },
    ],
  },

  /* ======================= 中文站：中国市场 ======================= */
  {
    slug: "china-pig-iron-price-4-dec-2026",
    date: "2026-12-07",
    dateText: { zh: "2026 年 12 月 7 日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-china-pig-iron-price-4-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "全国生铁价格稳中有涨，铁厂检修增多、挺价惜售情绪抬头",
    },
    summary: {
      en: "Mysteel 12 月 4 日数据显示，全国炼钢生铁 L8-L10 均价 2632 元/吨（涨 2 元），铸造生铁 Z18 均价 2968 元/吨（涨 1 元），球墨铸铁 Q10 均价 2994 元/吨（涨 1 元）。焦炭暂稳、铁矿石偏强，成本底部小幅抬升；部分铁厂因前期亏损和高炉检修减少供应，但下游铸造订单不足，价格难以趋势性上涨。",
      zh: "Mysteel 12 月 4 日数据显示，全国炼钢生铁 L8-L10 均价 2632 元/吨（涨 2 元），铸造生铁 Z18 均价 2968 元/吨（涨 1 元），球墨铸铁 Q10 均价 2994 元/吨（涨 1 元）。焦炭暂稳、铁矿石偏强，成本底部小幅抬升；部分铁厂因前期亏损和高炉检修减少供应，但下游铸造订单不足，价格难以趋势性上涨。",
    },
    body: [
      {
        zh: "12 月 4 日，我的钢铁网（Mysteel）全国生铁价格显示，10 个城市的炼钢生铁 L8-L10 均价 2632 元/吨，较上一交易日上涨 2 元；10 个城市的铸造生铁 Z18 均价 2968 元/吨，上涨 1 元；8 个城市的球墨铸铁 Q10 均价 2994 元/吨，上涨 1 元。以上为当日最后一次网价，现款含税。涨幅不大，但三个品种同向，说明底部在抬。",
      },
      {
        zh: "成本端是这轮小涨的主要来源。焦炭市场暂稳，铁矿石价格震荡偏强，铁厂成本底部小幅抬升。对以生铁为原料的铸造企业来说，这意味着单吨原料成本的重心在往上移，但因为幅度只有几元到十几元，还没有到需要立即调价的程度。",
      },
      {
        zh: "供应端在收紧。受前期亏损和需求淡季影响，部分铁厂高炉检修、停产增多，供应量有所下降。多数铁厂库存压力不大，局部地区厂家挺价惜售的意愿增强——这是价格能站住的原因，而不是需求好转。",
      },
      {
        zh: "需求端依旧是拖累。下游铸造企业订单不足，多按需采购、随用随采，贸易商和下游对高价接受度有限，观望情绪较浓。同时废钢对生铁的替代还在持续，尤其在电炉和部分冲天炉企业里，废钢价差合适时就减少生铁用量。Mysteel 的判断是：成本支撑略增强、供应收缩、铁厂挺价，形成底部支撑，但淡季特征明显、废钢替代持续，价格难以出现趋势性上涨，预计短期主稳运行。",
      },
      {
        zh: "对采购方意味着什么（我们的判断）：生铁这几元的涨幅本身不影响报价，值得关注的是它背后的两个方向——铁厂在减供，下游在缩需。这两个方向同时存在时，价格通常是横盘而不是上涨，一旦下游订单在春节后回来，减供的影响才会显性化。我们的做法是按接单当日的生铁和废钢价格核算铸件成本，报价有效期控制在 15 天以内。如果您在规划明年一季度的采购，建议把大单拆成小批、分批锁价，并在合同里写清原料价格波动的调整口径，而不是一次性锁一个季度的价格。",
      },
    ],
    source: [
      {
        name: { zh: "我的钢铁网（Mysteel）— 全国生铁价格稳中有涨" },
        url: "https://gc.mysteel.com/a/26120414/D2271C14B8A55366.html",
        date: "2026-12-04",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          zh: "全国主要生铁品种均价（元/吨，2026 年 12 月 4 日）",
        },
        items: [
          { label: { zh: "球墨铸铁 Q10（8 城）" }, value: 2994, text: "2994" },
          { label: { zh: "铸造生铁 Z18（10 城）" }, value: 2968, text: "2968" },
          { label: { zh: "炼钢生铁 L8-L10（10 城）" }, value: 2632, text: "2632" },
        ],
        note: {
          zh: "来源：我的钢铁网（Mysteel），2026 年 12 月 4 日，现款含税价。",
        },
      },
    ],
  },
  {
    slug: "china-steel-scrap-inventory-dec-2026",
    date: "2026-12-07",
    dateText: { zh: "2026 年 12 月 7 日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-china-steel-scrap-inventory-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "废钢破碎料价格止跌企稳，破碎线产能利用率仅 10.08%",
    },
    summary: {
      en: "Mysteel 数据显示，截至 12 月 4 日全国废钢破碎料价格指数 1889.29 元/吨，较上周五上涨 3.68 元，连续三周下跌后止跌企稳。全国 242 条破碎线开工率 34.84%、产能利用率 10.08%，产量 15.43 万吨、库存 22.34 万吨。钢厂压价意愿仍强，反弹空间有限。",
      zh: "Mysteel 数据显示，截至 12 月 4 日全国废钢破碎料价格指数 1889.29 元/吨，较上周五上涨 3.68 元，连续三周下跌后止跌企稳。全国 242 条破碎线开工率 34.84%、产能利用率 10.08%，产量 15.43 万吨、库存 22.34 万吨。钢厂压价意愿仍强，反弹空间有限。",
    },
    body: [
      {
        zh: "截至 12 月 4 日，全国废钢破碎料价格指数为 1889.29 元/吨，较上周五上涨 3.68 元/吨，涨幅很小。更值得注意的是趋势：Mysteel 废钢绝对价格指数在连续三周下跌后，本周止跌企稳。价格已经跌到年内低位区域，继续向下的空间有限，这是本周最重要的信息。",
      },
      {
        zh: "压制价格的力量仍在钢厂一侧。成材端利润持续承压，高炉利润被压缩到微利甚至亏损边缘，钢厂压价采购的意愿较强，对破碎料价格形成压制。铁废价差方面，破碎料相对铁水的成本优势不明显，所以需求释放有限——换句话说，即使价格便宜，钢厂也没有要多用的理由。",
      },
      {
        zh: "支撑来自供应。贸易商的避险情绪有所减弱，部分区域到货量减少，供应端收紧对价格形成一定支撑。这与价格的绝对水平有关：跌到年内低位后，继续降价出货的意愿下降，货源自然就紧了。",
      },
      {
        zh: "生产端的数据能说明供给的冷清程度。截至 12 月 2 日，Mysteel 统计全国 242 条废钢破碎线，开工率 34.84%，周环比持平；产能利用率 10.08%，周环比仅增 0.09 个百分点；破碎料实际产量 15.43 万吨，周环比增 0.14 万吨；库存量 22.34 万吨，周环比增 0.28 万吨。开工率稳定、产能利用率在 10% 附近，说明大量产能处于闲置状态，供应端相对稳定，市场波动性不大。",
      },
      {
        zh: "对采购方意味着什么（我们的判断）：破碎料价格横盘，对铸件报价的传导很弱，但这组数据有两个用处。一是判断废钢替代生铁的空间——废钢便宜且供应宽松时，铸造企业会多用废钢，生铁需求被挤压；二是判断春节前的备货节奏，如果钢厂冬储启动或利润修复，破碎料需求会先动。Mysteel 的建议是：加工企业在价格反弹至 1950–2000 元/吨区间时适度控制进货规模，避免高价囤货。我们给采购端的同类建议是：不要在这个位置追量，把安全库存维持在能覆盖春节停工的 4–6 周即可，同时盯住钢厂到货量和成材利润这两个先行指标。",
      },
    ],
    source: [
      {
        name: { zh: "我的钢铁网（Mysteel）— 供需弱稳，废钢破碎料价格止跌企稳" },
        url: "https://feigang.mysteel.com/a/26120511/CA891D0124DCE078.html",
        date: "2026-12-05",
      },
    ],
    charts: [
      {
        after: 4,
        title: {
          zh: "全国废钢破碎线开工率与产能利用率（%，2026 年 12 月 2 日）",
        },
        items: [
          { label: { zh: "破碎线开工率" }, value: 34.84, text: "34.84%" },
          { label: { zh: "产能利用率" }, value: 10.08, text: "10.08%" },
        ],
        note: {
          zh: "来源：我的钢铁网（Mysteel），全国 242 条废钢破碎线统计，2026 年 12 月 2 日。",
        },
      },
    ],
  },
  {
    slug: "scfi-export-rates-4-dec-2026",
    date: "2026-12-07",
    dateText: { zh: "2026 年 12 月 7 日" },
    category: "industry",
    langs: ["zh"],
    image: "news/news-scfi-export-rates-4-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      zh: "SCFI 止跌微涨 1% 至 3606.44 点，欧洲航线单周上涨 8.49%",
    },
    summary: {
      en: "上海航运交易所 12 月 4 日数据显示，上海出口集装箱综合运价指数（SCFI）报 3606.44 点，较上期上涨 1.0%，结束连续下跌。欧洲航线 4063 美元/TEU，涨 8.49%；地中海航线 6064 美元/TEU，涨 5.20%；美西、美东分别下跌 4.18% 和 2.01%。",
      zh: "上海航运交易所 12 月 4 日数据显示，上海出口集装箱综合运价指数（SCFI）报 3606.44 点，较上期上涨 1.0%，结束连续下跌。欧洲航线 4063 美元/TEU，涨 8.49%；地中海航线 6064 美元/TEU，涨 5.20%；美西、美东分别下跌 4.18% 和 2.01%。",
    },
    body: [
      {
        zh: "上海航运交易所 12 月 4 日发布的上海出口集装箱综合运价指数（SCFI）报 3606.44 点，较上期上涨 1.0%，结束了此前的连续下跌。综合指数只涨了 1%，但分航线的分化很明显：欧洲和地中海在涨，美西和美东在跌。对中国出口企业来说，看综合指数不如看自己走的那条航线。",
      },
      {
        zh: "欧洲航线运价 4063 美元/TEU，较上期上涨 8.49%；地中海航线 6064 美元/TEU，上涨 5.20%。两条航线同步上涨，原因主要在欧洲一侧：船公司推动运价上调并开征旺季附加费，同时部分航线回归苏伊士运河后船舶集中到港，欧洲枢纽港的拥堵加剧。",
      },
      {
        zh: "美西航线 6091 美元/FEU，下跌 4.18%；美东航线 8096 美元/FEU，下跌 2.01%。跨太平洋方向运力相对宽松，加上部分航次空班减少，有效运力增加，运价承压。这与欧洲方向形成对比，也说明当前不是全局性的运价上涨，而是区域性的运力紧张。",
      },
      {
        zh: "同期中国出口集装箱运价指数（CCFI）报 1885.80 点，下跌 1.1%，与 SCFI 的方向略有差异。两个指数的口径不同：SCFI 反映即期市场报价，波动更大；CCFI 包含长协，变动更平缓。做年度合同的企业更适合参考 CCFI，做即期小批量出货的更适合参考 SCFI。",
      },
      {
        zh: "对采购方意味着什么（我们的判断）：如果您的货物走欧洲或地中海，未来 2–3 周的舱位和运价都不友好，建议提前 4–6 周订舱，并把旺季附加费的生效条件和金额单独写进报价，不要打包进海运费里。如果走美西，下周有价格窗口，但不要拖过 1 月中旬，春节前的集中出货会把价格推回去。铸件属于重货，计费方式按重量还是按体积对最终成本影响很大，比较两家货代报价前先确认计费吨的口径是否一致。",
      },
    ],
    source: [
      {
        name: { zh: "上海航运交易所 — 上海出口集装箱运价指数（SCFI）" },
        url: "https://www.sse.net.cn/index/singleIndex?indexType=scfi",
        date: "2026-12-04",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          zh: "SCFI 分航线运价涨跌（%，2026 年 12 月 4 日）",
        },
        items: [
          { label: { zh: "欧洲航线" }, value: 8.49, text: "+8.49%" },
          { label: { zh: "地中海航线" }, value: 5.2, text: "+5.20%" },
          { label: { zh: "综合指数" }, value: 1.0, text: "+1.00%" },
          { label: { zh: "美西航线" }, value: -4.18, text: "−4.18%" },
          { label: { zh: "美东航线" }, value: -2.01, text: "−2.01%" },
        ],
        note: {
          zh: "来源：上海航运交易所，2026 年 12 月 4 日。欧洲、地中海按美元/TEU 计，美西、美东按美元/FEU 计。",
        },
      },
    ],
  },

  /* ======================= 土耳其站：当地进口方 ======================= */
  {
    slug: "turkiye-rebar-weekly-4-dec-2026",
    date: "2026-12-07",
    dateText: { tr: "7 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-turkiye-rebar-weekly-4-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "İnşaat demiri 617 dolara çıktı, AB kotası yıl sonunda tükendi",
    },
    summary: {
      tr: "SMM verilerine göre 4 Aralık'ta Türkiye iç piyasada inşaat demiri 617 $/t EXW seviyesine yükseldi; Marmara 620–625, İzmir 611–612, İskenderun 603–611 $/t bandında işlem gördü. İhracatta 2.000–3.000 tonluk partiler Batı Afrika'ya 615–618 $/t FOB'a bağlandı. Dördüncü çeyrek AB kotası tükendiği için Avrupalı alıcılar ocak ayını bekliyor.",
    },
    body: [
      {
        tr: "SMM'nin 4 Aralık tarihli haftalık değerlendirmesine göre Türkiye iç piyasada inşaat demiri fiyatı 617 $/t EXW seviyesine yükseldi. Artış 7 $/t düzeyinde ve hafta ortasındaki toparlanmanın ardından fiyat bu seviyede tutundu. Bölgesel olarak Marmara 620–625 $/t, İzmir 611–612 $/t, İskenderun 603–611 $/t bandında işlem gördü; hafta başında 2.000 tonluk bir parti 620 $/t üzerinden el değiştirdi.",
      },
      {
        tr: "İhracat tarafı iç piyasadan ayrıştı. Batı Afrika'ya ocak ayı sevkiyatlı 2.000–3.000 tonluk partiler 615–618 $/t FOB aralığında bağlandı. Marmara çıkışlı 620 $/t FOB seviyesine ise alıcı teklifi gelmedi; Avrupalı alıcılar dördüncü çeyrek kotası tükendiği için ocak ayındaki yeni kotayı bekliyor. Bu nedenle ihracat fiyatının iç piyasanın altında kalması şaşırtıcı değil.",
      },
      {
        tr: "Yassı ürün tarafında tablo daha yatay. Sıcak haddelenmiş rulo ihracat fiyatı 3 $/t artarken iç piyasa ve ithal CFR kotasyonları değişmedi. Uzun üründe görülen hareketin yassı ürüne henüz geçmemesi, talebin inşaat kaynaklı olduğunu, sanayi tarafında ise zayıf seyrettiğini gösteriyor.",
      },
      {
        tr: "Türk üreticiler için asıl kısıt fiyat değil kota. AB pazarına dördüncü çeyrek kotası dolduğu için ocak ayına kadar sevkiyat yapılamıyor; bu da üreticilerin iç piyasaya ve Afrika'ya yönelmesine yol açıyor. İç piyasada fiyatın yükselmesinin bir nedeni de bu: ihracat kanalı tıkanınca tonaj içeriye kayıyor ve iç arz dengeleri sıkılaşıyor.",
      },
      {
        tr: "Alıcılar için ne anlama geliyor — görüşümüz: Bu haftaki artış, çelik maliyetinin yukarı döndüğünü gösteriyor ama talep kaynaklı bir yükseliş değil. Döviz kuru ve enerji maliyeti bu seviyeyi koruyup koruyamayacağını belirleyecek. Döküm parça alımlarınız için önerimiz: aralık sonuna kadar üretim slotunuzu teyit edin, zammı ocak ayına bırakmayın; teklifleri $/t ve $/parça olarak ayrı ayrı isteyin, böylece çelik hareketi ile işçilik ve enerji kalemlerini ayırt edebilirsiniz. Kota kaynaklı gecikmeleri önlemek için sevkiyat tarihini sözleşmeye yazın.",
      },
    ],
    source: [
      {
        name: { tr: "SMM — Türkiye inşaat demiri haftalık değerlendirmesi" },
        url: "https://news.smm.cn/live/detail/WA7IMRKX6HGN5VXHAOQATRTN6CFNBFLM3LMZ5JI",
        date: "2026-12-04",
      },
    ],
    charts: [
      {
        after: 2,
        title: {
          tr: "Haftalık fiyat değişimi, 4 Aralık 2026 ($/t)",
        },
        items: [
          { label: { tr: "İnşaat demiri, iç piyasa" }, value: 7, text: "+7" },
          { label: { tr: "Sıcak haddelenmiş rulo, ihracat" }, value: 3, text: "+3" },
          { label: { tr: "Sıcak haddelenmiş rulo, iç piyasa" }, value: 0, text: "0" },
          { label: { tr: "İthal sıcak rulo, CFR" }, value: 0, text: "0" },
        ],
        note: {
          tr: "Kaynak: SMM, 4 Aralık 2026 haftalık değerlendirmesi.",
        },
      },
    ],
  },
  {
    slug: "turkiye-deep-sea-scrap-4-dec-2026",
    date: "2026-12-07",
    dateText: { tr: "7 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-turkiye-deep-sea-scrap-4-dec-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "Derin deniz hurda 399 $/t CFR'a geriledi, Avrupa'da talep zayıf",
    },
    summary: {
      tr: "BigMint'in 4 Aralık değerlendirmesine göre Türkiye, ABD menşeli HMS 80:20 hurdayı 399 $/t CFR'dan aldı; bu, bir hafta önceki 402 $/t seviyesinin altında. Avrupa'da Rotterdam dökme HMS 352 $/t FOB'a yükselirken Almanya'da yüksek elektrik fiyatları nedeniyle elektrik ark ocakları durduruldu ve hurda talebi normalin %35–40 altında.",
    },
    body: [
      {
        tr: "BigMint'in 4 Aralık tarihli değerlendirmesine göre Türkiye, ABD menşeli HMS 80:20 hurdayı 399 $/t CFR seviyesinden aldı. Bir hafta önce aynı kalem 402 $/t CFR'dan işlem görüyordu; 3 $/t'lik gerileme küçük ama yön açısından anlamlı, çünkü ABD iç piyasasında fiyatlar aynı hafta yukarı gitti.",
      },
      {
        tr: "ABD iç piyasası ile ihracat fiyatı arasındaki makas bu haftanın en dikkat çekici verisi. ABD menşeli HMS 80:20 ihracat fiyatı 358 $/t FOB'a, parçalanmış hurda 378 $/t FOB'a geriledi; ikisi de haftalık 5 $/t düştü. Buna karşılık güneydoğudaki mini değirmenler aralık alımlarını 10–12 $/t yükseltti ve piyasa 20–22 $/t daha artış bekliyor.",
      },
      {
        tr: "Avrupa'da tablo tersine. Rotterdam'da dökme HMS 352 $/t FOB'a 2 $/t arttı, rıhtım fiyatı yaklaşık 295 euro/t (319 $/t) seviyesinde. Ancak Almanya'da birçok değirmen yüksek elektrik fiyatları nedeniyle elektrik ark ocağını geçici olarak durdurdu ve hurda talebi normalin %35–40 altına indi. Avrupa fiyatlarının ABD'yi izlememesinin nedeni bu: talep yok, arz var.",
      },
      {
        tr: "Türk üretici için bu, hammadde maliyetinin bir süre daha yatay kalacağı anlamına geliyor. Ama kalıcı olduğu anlamına gelmiyor: ABD iç piyasasındaki artış ihracat fiyatlarına birkaç hafta gecikmeyle yansır, ayrıca aralık sonunda değirmenlerin stok yapmaya başlaması fiyatı yukarı çevirebilir. Hurda maliyeti, döküm parça fiyatının en büyük tek kalemi olduğu için bu gecikme doğrudan teklif fiyatlarını etkiler.",
      },
      {
        tr: "Alıcılar için ne anlama geliyor — görüşümüz: Hurda fiyatındaki 3 $/t'lik gerileme tek başına bir indirim gerekçesi değil; asıl belirleyici, teklifin hangi hurda fiyatına göre hesaplandığı. Tedarikçinize teklifin içindeki hurda varsayımını sorun: 358 $/t FOB mi, yoksa teslim tarihindeki endeks mi? Cevap «sabit» ise teklif geçerliliğini 15 günle sınırlayın; cevap «endeks» ise hangi endeksin, hangi tarihte ve hangi kurla kullanıldığını sözleşmeye yazın. Ocak ayına kadar ABD iç piyasasındaki hareketi izlemenizi öneririz; yön yukarı.",
      },
    ],
    source: [
      {
        name: { tr: "BigMint — Ferrous scrap export markets, 4 Aralık 2026" },
        url: "https://www.bigmint.co/insights/detail/ferrous-scrap-export-markets-diverge-as-us-domestic-prices-strengthen-european-demand-weakens-814896",
        date: "2026-12-04",
      },
    ],
  },
  {
    slug: "turkiye-pig-iron-output-jan-oct-2026",
    date: "2026-12-07",
    dateText: { tr: "7 Aralık 2026" },
    category: "industry",
    langs: ["tr"],
    image: "news/news-turkiye-pig-iron-output-jan-oct-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      tr: "Pik demir üretimi ocak–ekimde %15,2 artışla 9,12 milyon tona çıktı",
    },
    summary: {
      tr: "Dünya Çelik Birliği (worldsteel) verilerine göre Türkiye'nin pik demir üretimi ocak–ekim döneminde %15,2 artışla 7,92 milyon tondan 9,12 milyon tona yükseldi; ekim ayında üretim %2 artışla 888 bin ton oldu. Türkiye her iki dönemde de dünyanın en büyük dokuzuncu üreticisi. Küresel üretim aynı dönemde %1,95 düşüşle 1,02 milyar tona geriledi.",
    },
    body: [
      {
        tr: "Dünya Çelik Birliği (worldsteel) verilerine göre Türkiye'nin pik demir üretimi ocak–ekim 2026 döneminde yüzde 15,2 artışla 7,92 milyon tondan 9,12 milyon tona yükseldi. Ekim ayında üretim yüzde 2 artışla 888 bin ton oldu. Türkiye, hem ekim ayında hem de on aylık dönemde dünyanın en büyük dokuzuncu pik demir üreticisi konumunda.",
      },
      {
        tr: "Küresel tablo ters yönde. Ocak–ekim döneminde dünya pik demir üretimi yüzde 1,95 düşüşle 1,02 milyar tona geriledi; ekim ayı üretimi ise 96,44 milyon tonla geçen yılın aynı ayına göre yüzde 3,52 daha düşük. Çin dışındaki üreticilerin toplamı ise 334,6 milyon tonla geçen yıla yakın seyretti. Yani düşüşün büyük kısmı Çin kaynaklı.",
      },
      {
        tr: "Türkiye'nin ayrışması tesadüf değil. Artan pik demir üretimi, hurda fiyatına olan bağımlılığı azaltma ve yüksek katma değerli döküm ürünlerinde iç üretimi artırma yönündeki uzun vadeli eğilimin parçası. Hurda ithalatına bağımlı bir üretim yapısında, pik demir kapasitesi arttıkça maliyet dalgalanmasına karşı direnç de artıyor.",
      },
      {
        tr: "Döküm alıcısı açısından bu verinin anlamı dolaylı ama önemli. Türkiye'de pik demir arzının artması, yerel dökümhanelerin hammadde temininde daha esnek olması anlamına geliyor; bu da teslim sürelerinde ve fiyat istikrarında kendini gösterebilir. Ancak pik demir üretiminin artması, döküm parça fiyatının otomatik olarak düşeceği anlamına gelmez — belirleyici olan enerji, işçilik ve kapasite kullanımı.",
      },
      {
        tr: "Alıcılar için ne anlama geliyor — görüşümüz: Tedarik kaynağınızı değerlendirirken üretim kapasitesinin yanında hammadde esnekliğine de bakın. Hem pik demir hem hurda kullanabilen bir dökümhane, hammadde fiyatı hareket ettiğinde teklifini daha az oynatır ve teslim tarihini daha iyi tutar. Bu hafta bir teklif alacaksanız, sorulacak soru şu: «Son 12 ayda hurda ve pik demir fiyatı değiştiğinde teklifiniz ne kadar değişti?» Cevap, tedarikçinin maliyet disiplinini en iyi gösteren tek veridir.",
      },
    ],
    source: [
      {
        name: { tr: "IndexBox — Küresel pik demir üretimi, ocak–ekim 2026 (worldsteel verisi)" },
        url: "https://www.indexbox.io/blog/global-pig-iron-output-falls-195-in-january-october-2026/",
        date: "2026-12-03",
      },
    ],
    charts: [
      {
        after: 1,
        title: {
          tr: "Türkiye pik demir üretimi, ocak–ekim (milyon ton)",
        },
        items: [
          { label: { tr: "2026" }, value: 9.12, text: "9,12" },
          { label: { tr: "2025" }, value: 7.92, text: "7,92" },
        ],
        note: {
          tr: "Kaynak: worldsteel verisi, IndexBox aktarımı, 3 Aralık 2026.",
        },
      },
    ],
  },

  /* ======================= 俄语站：当地进口方 ======================= */
  {
    slug: "petrozavodskmash-large-castings-2026",
    date: "2026-12-07",
    dateText: { ru: "7 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-petrozavodskmash-large-castings-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "«Петрозаводскмаш» открыл участок крупногабаритного чугунного литья",
    },
    summary: {
      ru: "1 декабря на Литейном заводе «Петрозаводскмаш» в Карелии открыт участок, где будут выпускать чугунные блоки цилиндров массой от 1,5 до 14 т и размером от 2 до 5 м для двигателей большой мощности. Объёмы выпуска вырастут почти втрое, время обработки отливок сократится на 20%. По данным ТМХ, подобного производства крупногабаритного точного чугунного литья в России до сих пор не было.",
    },
    body: [
      {
        ru: "Церемония открытия нового производственного участка на Литейном заводе «Петрозаводскмаш» в Карелии, входящем в «ТМХ-Энергетические решения», прошла 1 декабря. На участке будут выпускать чугунные блоки цилиндров весом от 1,5 до 14 т и размером от 2 до 5 м — наиболее габаритные элементы современных среднеоборотных двигателей. Это первое в России производство высокоточного крупногабаритного чугунного литья для двигателей большой мощности.",
      },
      {
        ru: "Такие блоки — основание двигателя: они несут на себе коленчатый вал, цилиндровые втулки и всю нагрузку при работе. Поэтому требования к ним выше, чем к обычному литью: помимо химического состава и механических свойств, критичны внутренняя плотность, отсутствие усадочных раковин в зонах подшипников и стабильность геометрии после механообработки. Применяются они на железнодорожном, речном и морском транспорте, в энергетике и в карьерной технике.",
      },
      {
        ru: "По сообщению ТМХ, открытие участка позволит почти втрое увеличить объёмы выпуска блоков и сократить время обработки отливок на 20%. Главный эффект — не столько в тоннаже, сколько в сокращении цикла: крупногабаритная отливка обычно определяет срок изготовления двигателя целиком, и именно на ней копятся задержки. Сокращение обработки на пятую часть означает, что сборку можно планировать плотнее.",
      },
      {
        ru: "Для рынка литья значение события в том, что в России появляется внутренняя альтернатива импорту крупногабаритных точных отливок. До сих пор такие блоки в значительной части приходили из-за рубежа — из Китая, Турции и Европы. Локализация снижает зависимость от логистики и валютных колебаний, но не отменяет конкуренции по цене: у зарубежных поставщиков остаются преимущества в серийности и в гибкости по небольшим партиям.",
      },
      {
        ru: "Что это значит для покупателей — наше мнение: если вы закупаете крупное чугунное литьё, стоит пересмотреть карту поставщиков, но не спешить с выводами. Российский участок только запущен: реальные сроки, стабильность размеров на серии и поведение цены станут видны через два-три квартала. Разумная тактика на 2027 год — держать два источника: локальный как основной по крупным позициям и зарубежный как резервный по номенклатуре, которую локально не делают. При любом выборе просите протокол контроля внутренней плотности (УЗК) и отчёт по геометрии после обработки — именно на этих двух пунктах чаще всего расходятся обещания и результат.",
      },
    ],
    source: [
      {
        name: { ru: "ROLLINGSTOCK — ЛЗ «Петрозаводскмаш» запустил производство блоков цилиндров" },
        url: "https://rollingstockworld.ru/komponenty/lz-petrozavodskmash-zapustil-proizvodstvo-blokov-czilindrov-dlya-dizelej-novogo-pokoleniya/",
        date: "2026-12-06",
      },
    ],
  },
  {
    slug: "fesco-china-russia-containers-2026",
    date: "2026-12-07",
    dateText: { ru: "7 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-fesco-china-russia-containers-2026",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "FESCO открывает новые контейнерные маршруты из Китая в Россию",
    },
    summary: {
      ru: "На выставке CILF 2026 в Шэньчжэне FESCO 4 декабря подписала меморандум с палатой импорта и экспорта Шаньтоу о контейнерных перевозках из этого города в Россию, а 3 декабря — соглашение о стратегическом сотрудничестве с Henan Xinning Zhiyun Logistics (Чжэнчжоу). Обе договорённости расширяют южное и центральное направления китайско-российского контейнерного транзита.",
    },
    body: [
      {
        ru: "На международной выставке логистики CILF 2026 в Шэньчжэне FESCO 4 декабря подписала меморандум о взаимопонимании с палатой импорта и экспорта города Шаньтоу. Документ касается организации контейнерных перевозок из Шаньтоу в Россию; палата со своей стороны будет знакомить с маршрутом свои предприятия и помогать с загрузкой. Для юга Китая, где сосредоточена значительная часть экспортного производства, это первый прямой выход на российское направление через крупного оператора.",
      },
      {
        ru: "Днём раньше, 3 декабря, FESCO подписала соглашение о стратегическом сотрудничестве с Henan Xinning Zhiyun Logistics — оператором из Чжэнчжоу, работающим на центральном Китае. Речь идёт о мультимодальных перевозках через Владивосток и Санкт-Петербург, а также о прямых железнодорожных отправках через пограничные переходы. Чжэнчжоу — крупный промышленный узел провинции Хэнань, и для него это второй выход к российской границе после существующих маршрутов.",
      },
      {
        ru: "Логика двух соглашений проста: китайско-российская торговля растёт быстрее, чем пропускная способность действующих коридоров. За десять месяцев 2026 года грузооборот железных дорог Китая вырос на 5,4% до 130,2 млн тонн, контейнерные отправки — на 12,8%. При этом на переходе Маньчжурия — Забайкальск время нахождения вагонов составляет 14–21 день, и это узкое место определяет сроки поставки для значительной части грузов.",
      },
      {
        ru: "Для покупателя литья это означает, что логистика становится не только дороже или дешевле, но и вариативнее. Если раньше поставка из Китая в Россию почти всегда шла через один-два перехода, то теперь появляются варианты через Шаньтоу и Чжэнчжоу с разной скоростью и разной ценой. Выбор маршрута начинает влиять на срок поставки сильнее, чем выбор перевозчика.",
      },
      {
        ru: "Что это значит для покупателей — наше мнение: новые маршруты стоит проверить на практике, но не перестраивать под них всю логистику сразу. Запросите у форвардера расчёт по двум-трём вариантам с одинаковым базисом поставки и одинаковым сроком — иначе сравнение бессмысленно. В контракте фиксируйте не только срок, но и допустимое отклонение: на новых маршрутах первые рейсы почти всегда идут с задержкой. И помните, что смена маршрута меняет не только цену, но и набор документов и точку таможенного оформления.",
      },
    ],
    source: [
      {
        name: { ru: "SeaNews — FESCO подписала меморандум с ТПП импорта и экспорта Шаньтоу" },
        url: "https://seanews.ru/2026/12/04/ru-fesco-podpisala-memorandum-s-tpp-importa-i-jeksporta-shantou/",
        date: "2026-12-04",
      },
      {
        name: { ru: "SeaNews — соглашение между FESCO и Henan Xinning Zhiyun Logistics" },
        url: "https://seanews.ru/2026/12/03/ru-soglashenie-mezhdu-fesco-i-henan-xinning-zhiyun-logistics/",
        date: "2026-12-03",
      },
    ],
  },
  {
    slug: "rzd-tariff-indexation-2027",
    date: "2026-12-07",
    dateText: { ru: "7 декабря 2026" },
    category: "industry",
    langs: ["ru"],
    image: "news/news-rzd-tariff-indexation-2027",
    imageW: 1600,
    imageH: 900,
    title: {
      ru: "«Русская сталь» против дополнительной индексации тарифов РЖД",
    },
    summary: {
      ru: "Ассоциация «Русская сталь» направила главе Минэкономразвития Максиму Решетникову письмо с возражениями против предложений РЖД по дополнительной индексации тарифов: рост на 10% за порожний пробег и сокращение скидки на инновационные вагоны дадут отрасли дополнительные 5,5 млрд рублей расходов. Правительство рассматривает параметры тарифной кампании на 2027 год.",
    },
    body: [
      {
        ru: "Правительство рассматривает предложения РЖД по параметрам тарифной кампании на 2027 год, и часть из них вызывает возражения у грузоотправителей. Ассоциация «Русская сталь», объединяющая крупнейших производителей металлургической продукции, направила письмо главе Минэкономразвития Максиму Решетникову с просьбой не поддерживать дополнительную индексацию сверх уже согласованных параметров.",
      },
      {
        ru: "Речь идёт о двух мерах. Первая — индексация тарифа на порожний пробег на 10%: для предприятий, которые вывозят продукцию в одном направлении, а вагоны возвращают порожними, это прямой рост расходов. Вторая — сокращение скидки на инновационные вагоны, которая сейчас стимулирует обновление парка. По оценке ассоциации, вместе эти меры дадут отрасли дополнительные 5,5 млрд рублей расходов в год.",
      },
      {
        ru: "Аргумент металлургов строится на том, что нагрузка на железнодорожную логистику уже выросла по независящим от них причинам. Экспортные отправки через Азово-Черноморские порты в этом году фактически остановились, и грузы пришлось переориентировать на северо-западные порты, что удлинило плечо и увеличило стоимость перевозки. Дополнительная индексация ложится на ту же себестоимость второй раз.",
      },
      {
        ru: "Есть и второй риск, о котором говорят грузоотправители: при дальнейшем росте железнодорожных тарифов часть грузов уйдёт на автомобильный транспорт и внутренние водные пути. Для РЖД это означает потерю объёма, а для отрасли — рост стоимости там, где альтернативы нет: крупногабаритные и тяжёлые грузы, к которым относится и литьё, автомобильным транспортом на дальние расстояния невыгодны.",
      },
      {
        ru: "Что это значит для покупателей — наше мнение: для импортёра литья это сигнал о том, что железнодорожная составляющая в цене поставки в 2027 году, скорее всего, вырастет — независимо от того, примут дополнительные меры или нет. Поэтому имеет смысл уже сейчас выделять логистику в контракте отдельной строкой и фиксировать, кто и в каком объёме несёт риск изменения тарифа. Формулировка «цена включает доставку до станции назначения» без оговорки о тарифах переносит весь риск на продавца — и он заложит его в цену заранее, с запасом.",
      },
    ],
    source: [
      {
        name: { ru: "«Коммерсантъ» — «Русская сталь» против дополнительной индексации тарифов РЖД" },
        url: "https://www.kommersant.ru/doc/9162457",
        date: "2026-12-03",
      },
    ],
  },
];
