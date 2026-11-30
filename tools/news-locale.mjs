/**
 * 语种专属新闻稿。
 *
 * 收录思路：公司新闻（扩建、涂装线、资质）四语通发；行业动态按受众筛选——
 * 土耳其与俄罗斯买家更关心本地认证、物流与采购实务，而不是中国境内荣誉或
 * 美国关税个案。所以 tr/ru 各自有 3 篇本地化稿件，同时通过 langs 字段把
 * 不适配的全球稿从本地列表里去掉。
 *
 * 每条稿件的结构见 news.mjs 顶部说明；这里只写 langs、title/summary/body/
 * figures/caption/source 的本地语种字段（无需 en/zh，因为不会在其它语种出现）。
 */

export const LOCALE_NEWS = [
  {
    "slug": "dokum-kalite-dosyasi",
    "date": "2026-11-26",
    "dateText": {
      "tr": "26 Kasım 2026"
    },
    "category": "production",
    "langs": [
      "tr"
    ],
    "image": "process/inspection-2",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "tr": "Çin'den döküm alırken kalite dosyası: EN 10204 3.1 ve ilk numune onayı"
    },
    "summary": {
      "tr": "EN 10204 3.1 belgesi, kimyasal ve mekanik deney sonuçlarını şarj numarasına bağlar; ancak boyutsal rapor, ilk numune onayı ve izlenebilirlik kayıtları olmadan kalite dosyası tamamlanmaz. Çin'den döküm alan Türk alıcılar için sipariş öncesi kontrol listesi."
    },
    "body": [
      {
        "tr": "Çin'den döküm parça alan bir Türk alıcısı için kalite dosyası, siparişin eki değil sözleşmenin parçasıdır. EN 10204:2004, metalik ürünlerde muayene belgesi tiplerini tanımlar; 3.1 tipi, üreticinin üretimden bağımsız muayene temsilcisi tarafından imzalanan ve partinin spesifik deney sonuçlarını içeren belgedir. 3.2 tipinde buna bağımsız bir muayene kuruluşunun doğrulaması eklenir. Teklif aşamasında hangi tipin istendiği, hangi standart ve kabul kriterlerine göre düzenleneceği yazılı olarak netleştirilmelidir."
      },
      {
        "tr": "Kimyasal bileşim, dökümhane analizinde ocak veya şarj numunesinden, gerektiğinde ürün analizinden raporlanır; sonuçlar EN 1561 gri dökme demir, EN 1563 küresel grafitli dökme demir veya EN 10283 paslanmaz çelik dökümler gibi ilgili ürün standardına ya da müşteri teknik resmine göre değerlendirilir. Mekanik özellikler için ayrı dökülen deney çubukları üzerinde çekme deneyi EN ISO 6892-1, sertlik ölçümü EN ISO 6506-1 kapsamında yapılır. Belgede yalnızca sonuç değil, numunenin hangi şarja ait olduğu ve deney tarihi de bulunmalıdır."
      },
      {
        "tr": "Boyutsal rapor, teknik resmin revizyon numarası ve datam referanslarıyla birlikte okunmalıdır. Döküm toleransları ISO 8062-3, işlenmiş yüzeylerin toleransları ise teknik resimde belirtilen ISO 2768 sınıfı veya doğrudan müşteri toleranslarına göre değerlendirilir; konum ve profil toleransları ISO 1101 diliyle raporlanır. İlk numune onayı, seri üretimden önce boyut, malzeme ve yüzey koşullarının birlikte onaylandığı aşamadır. Onaylanan numunenin bir kopyası, üzerinde revizyon ve onay tarihiyle saklanmalı; seri parçalar bu numuneye göre kontrol edilmelidir."
      },
      {
        "tr": "İzlenebilirlik, parça üzerindeki şarj veya döküm numarasının ocak kaydı, ısıl işlem kaydı ve deney belgesiyle eşleşmesiyle kurulur; numara silinmemeli, boya veya etiketle okunabilir kalmalıdır. Yüzey ve hacim muayeneleri, müşteriyle kararlaştırılan kabul seviyesine göre yapılır: sıvı penetrant EN 1371-1, manyetik parçacık EN 1369, ultrasonik muayene EN 12680-1, radyografi EN 12681-1 standartlarına dayanır. Görsel yüzey değerlendirmesi ISO 11971, kumlama kalitesi ISO 8501-1 üzerinden tanımlanabilir. Her muayenenin tarihi, operatörü ve sonucu aynı dosyada yer almalıdır."
      },
      {
        "tr": "Alıcılar için ne anlama geliyor — görüşümüz: Kalite dosyasını sipariş öncesinde bir kontrol listesine dönüştürün ve şunları sözleşmeye yazın: belge tipi ve standardı, deney sıklığı, kabul seviyesi, rapor dili, dijital ve basılı teslim, saklama süresi ve denetime erişim. Yalnızca 3.1 belgesi, parçanın teknik resme uyduğunu göstermez; boyutsal rapor ve ilk numune onayı olmadan belge paketi eksiktir. Belge maliyeti ve teslim süresi teklife baştan eklenmeli, aksi halde numune onayı ile sevkiyat arasında telafi edilemeyecek gecikmeler doğar."
      }
    ],
    "figures": [
      {
        "img": "process/machining-3",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "tr": "Talaşlı imalat ve ölçüm: işlenmiş yüzeyler ilk numune onayındaki boyutlarla karşılaştırılır."
        }
      }
    ],
    "source": {
      "name": {
        "tr": "TSE — Türk Standardları Enstitüsü"
      },
      "url": "https://www.tse.org.tr/",
      "date": "2026-11-26"
    }
  },
  {
    "slug": "cin-turkiye-dokum-lojistigi",
    "date": "2026-11-19",
    "dateText": {
      "tr": "19 Kasım 2026"
    },
    "category": "industry",
    "langs": [
      "tr"
    ],
    "image": "gallery/factory-15",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "tr": "Çin'den Türkiye'ye döküm lojistiği: Mersin, Ambarlı ve Incoterms 2020"
    },
    "summary": {
      "tr": "Shanghai ve Ningbo'dan Mersin ile Ambarlı'ya deniz yolu yaklaşık 25–40 gün sürer; Orta Koridor demiryolu 18–25 gün olarak bildirilir. Incoterms 2020 teslim şekilleri, ISPM 15 ambalaj ve ağır dökümlerde yükleme sınırları toplam maliyeti belirler."
    },
    "body": [
      {
        "tr": "Çin'den Türkiye'ye döküm sevkiyatında iki ana kapı vardır: Akdeniz'de Mersin, Marmara'da İstanbul Ambarlı. Shanghai ve Ningbo limanlarından Mersin'e doğrudan veya Pire, Port Said gibi aktarma limanları üzerinden, Ambarlı'ya ise doğrudan ya da aktarmalı servislerle konteyner sevk edilir. Limandan limana süre yaklaşık 25–40 gün aralığında değişir; Süveyş yerine Ümit Burnu rotasının kullanılması, aktarma beklemesi, sezon ve boş konteyner dengesi bu aralığı belirgin biçimde etkiler. Bu süreler taahhüt değil, planlama varsayımıdır."
      },
      {
        "tr": "Orta Koridor, diğer adıyla Trans-Hazar Uluslararası Ulaşım Güzergâhı, Çin'den Kazakistan'a demiryolu, Hazar feribotu, Bakü–Tiflis–Kars hattı ve Türkiye üzerinden Avrupa'ya bağlanır. Blok trenlerle Avrupa'ya ulaşım yaklaşık 18–25 gün olarak bildirilir; ancak Hazar geçişi, ray açıklığı değişimleri ve feribot kapasitesi nedeniyle bu süre dalgalanır. Hat, yüksek değerli ve acil parçalar için deniz yoluna göre avantajlı olabilir; ağır dökümlerde çoklu elleçleme, ambalaj ve hasar riski nedeniyle genellikle deniz taşımacılığı tercih edilir."
      },
      {
        "tr": "Incoterms 2020, riskin ve maliyetin nerede el değiştirdiğini tanımlar; teslim şekli sevkiyatın kontrolünü doğrudan etkiler. EXW'da mal satıcının tesisinde teslim edilir; Çin'den ihracat gümrüğü, yükleme ve navlun alıcıya aittir. FOB'da satıcı malı gemide teslim eder, risk gemiye yüklendiği anda geçer; deniz navlunu ve sigorta alıcıdadır. CIF'te satıcı navlunu ve sözleşme bedelinin yüzde 110'u üzerinden, asgari Institute Cargo Clauses C kapsamında sigortayı öder; risk yine gemide geçer. DAP'ta satıcı malı varış yerinde boşaltmaya hazır teslim eder, ithalat gümrüğü ve vergiler alıcıda kalır."
      },
      {
        "tr": "Ambalaj, deniz yoluyla taşınan dökümlerde maliyet belirleyicisidir. Ahşap sandık ve paletler ISPM 15 standardına uygun işlem görmüş olmalı ve IPPC işaretini taşımalıdır. Nem, tuzlu hava ve uzun transit için VCI film, nem alıcı ve darbe göstergesi kullanılabilir; ağır parçalarda kaldırma kulakları, ağırlık merkezi ve brüt ağırlık ambalaj üzerinde okunur olmalıdır. Konteyner içinde yük dağılımı ve bağlama, kapasite sınırlarına göre yapılmalı; açık üst konteyner veya flat rack gerekip gerekmediği önceden nakliyeciyle doğrulanmalıdır. Türkiye'de karayolu ağırlık sınırları, varış limanından fabrikaya teslimatta ayrıca kontrol edilmelidir."
      },
      {
        "tr": "Alıcılar için ne anlama geliyor — görüşümüz: Navlunu tek başına değil, kapıdan kapıya toplam maliyet ve toplam süre üzerinden karşılaştırın. Varış limanını nihai teslim noktasına göre seçin; Mersin, İç Anadolu ve Akdeniz sanayisine, Ambarlı ise Marmara ve Trakya sanayisine genellikle daha kısa karayolu mesafesi verir. Sözleşmede teslim şeklini, boşaltma sorumluluğunu, sigorta kapsamını ve gümrük müşavirini açıkça belirtin. Konşimento, ticari fatura, çeki listesi ve menşe belgesinin sevkiyattan önce hazır olduğunu doğrulayın; süre planına hava koşulları, liman yoğunluğu ve gümrük için tampon ekleyin."
      }
    ],
    "figures": [
      {
        "img": "process/machining-4",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "tr": "İşleme hattı: parçalar sevkiyat öncesi ölçülür, temizlenir ve paketlenir."
        }
      }
    ],
    "source": {
      "name": {
        "tr": "ICC — Incoterms 2020 kuralları"
      },
      "url": "https://iccwbo.org/resources-for-business/incoterms-rules/",
      "date": "2026-11-19"
    }
  },
  {
    "slug": "ab-cbam-turk-ihracatcilari",
    "date": "2026-11-12",
    "dateText": {
      "tr": "12 Kasım 2026"
    },
    "category": "environment",
    "langs": [
      "tr"
    ],
    "image": "process/paint-2",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "tr": "CBAM 2026: Türk döküm ihracatçıları için veri zinciri nasıl kurulur"
    },
    "summary": {
      "tr": "CBAM 1 Ocak 2026'dan beri kesin rejimde; yükümlü AB'deki ithalatçı, veri sağlayan ise Türk ihracatçı. Gümrük Birliği çelikte muafiyet vermiyor; Türk üretici Çinli dökümcüden doğrudan emisyon, öncül madde ve enerji verisi istemeli."
    },
    "body": [
      {
        "tr": "AB'nin Sınırda Karbon Düzenleme Mekanizması olan CBAM, 1 Ocak 2026'dan itibaren kesin rejimiyle uygulanıyor. (AB) 2023/956 sayılı Tüzük kapsamında çimento, demir-çelik, alüminyum, gübre, elektrik ve hidrojen sektörlerindeki belirli eşya, Ek I'deki CN kodlarıyla tanımlanır. Yükümlü taraf AB'de yerleşik ithalatçı ya da dolaylı gümrük temsilcisidir; yılda 50 tonluk eşiği aşan ithalatçı yetkili CBAM beyan sahibi olur, ulusal yetkili otoriteden sertifika satın alır ve her yıl beyanda bulunup sertifikaları teslim eder. İlk beyan 30 Eylül 2027'de 2026 yılı için verilecektir."
      },
      {
        "tr": "Türkiye ile AB arasındaki Gümrük Birliği sanayi ürünlerinde serbest dolaşım sağlar; ancak kömür ve çelik ürünleri Gümrük Birliği kapsamı dışındadır ve tercihli menşe düzenlemelerine tabidir. Daha önemlisi, CBAM bir gümrük vergisi değil, ithal eşyasının gömülü emisyonlarına karşılık gelen bir karbon fiyatıdır. Bu nedenle Gümrük Birliği ya da A.TR belgesi CBAM'dan muafiyet sağlamaz; CBAM açısından Türkiye üçüncü ülke sayılır. Türk üretici, AB ithalatçısının beyanında kullanacağı veriyi sağlayan tesis işletmecisi konumundadır; sertifika alma yükümlülüğü Türk ihracatçıda değil, AB'deki ithalatçıdadır."
      },
      {
        "tr": "Gömülü emisyonlar, üretim sürecinde açığa çıkan doğrudan emisyonlar ile tüketilen elektriğin üretiminden kaynaklanan dolaylı emisyonlardan oluşur. Demir-çelik eşyasında 2026 itibarıyla yalnızca doğrudan emisyonlar hesaba katılır; dolaylı emisyonlar çimento ve gübre gibi sektörlerde hesaba katılır. Karmaşık eşyada sinter, pik demir, doğrudan indirgenmiş demir, ferrokrom gibi öncül maddelerin emisyonları da eklenir. Üretim rotası (yüksek fırın/bazik oksijen, elektrik ark ocağı, indüksiyon), yakıt türü, elektrik tedariki ve öncül madde kaynağı bu nedenle belirleyicidir. Veriler, akredite doğrulayıcı tarafından doğrulanmış tesis verisine dayanmalıdır."
      },
      {
        "tr": "Çin'den döküm alan bir Türk üretici, AB'ye giden ürününün gömülü emisyonunu hesaplarken tedarikçisinden şu verileri istemelidir: tesis bazında doğrudan ve dolaylı emisyonlar, kullanılan öncül maddelerin CN kodları ve emisyonları, üretim rotası, yakıt ve elektrik tüketimi, varsa doğrulanmış veri seti ve doğrulayıcı raporu. Bu veriler sözleşmede teslim tarihi, format, gizlilik ve denetim hakkı maddeleriyle tanımlanmalıdır. Veri sağlanamazsa AB ithalatçısı varsayılan değerleri kullanmak zorunda kalabilir; bu genellikle gerçek emisyondan yüksek bir maliyet ve öngörülemezlik yaratır."
      },
      {
        "tr": "Alıcılar için ne anlama geliyor — görüşümüz: Önce ihraç ettiğiniz ürünün CN kodunun CBAM Ek I'de yer alıp almadığını belirleyin. Makine gibi nihai ürünler şu aşamada kapsam dışıdır; ancak AB'li müşteri kendi tedarik zinciri raporlaması için sizden veri isteyebilir. Kapsamdaki bir çelik parça ihraç ediyorsanız, Çinli tedarikçiden tesis verisini bugünden toplayın ve bunu teklif değerlendirmesine dahil edin. Sertifika maliyetinin kimde olduğunu, verinin hangi tarafta doğrulanacağını ve kapsam genişlemesi halinde sözleşmenin nasıl güncelleneceğini yazılı hale getirin."
      }
    ],
    "figures": [
      {
        "img": "process/inspection-1",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "tr": "Muayene ve ölçüm: parti kayıtları parça ile birlikte izlenir ve rapora işlenir."
        }
      }
    ],
    "source": {
      "name": {
        "tr": "Avrupa Komisyonu — Sınırda Karbon Düzenleme Mekanizması"
      },
      "url": "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en",
      "date": "2026-11-12"
    }
  },
  {
    "slug": "sertifikaciya-eaeu-otlivki",
    "date": "2026-11-26",
    "dateText": {
      "ru": "26 ноября 2026"
    },
    "category": "certification",
    "langs": [
      "ru"
    ],
    "image": "process/pouring-3",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "ru": "Сертификация отливок для ЕАЭС: ТР ТС 010/2011, 004/2011, 020/2011 и знак EAC"
    },
    "summary": {
      "ru": "Когда отливка или деталь из Китая требует сертификата соответствия, а когда достаточно декларации; кто может быть заявителем в ЕАЭС и почему ISO 9001 не заменяет оценку соответствия."
    },
    "body": [
      {
        "ru": "Отливки и обработанные детали, которые ввозятся в ЕАЭС из Китая, проходят оценку соответствия по техническим регламентам Таможенного союза. Для машиностроительной продукции чаще всего применяются ТР ТС 010/2011 «О безопасности машин и оборудования», ТР ТС 004/2011 «О безопасности низковольтного оборудования» и ТР ТС 020/2011 «Электромагнитная совместимость технических средств». Набор документов определяется назначением изделия и его характеристиками, а не страной изготовления: один завод может отгружать позиции, для которых нужны разные разрешительные документы."
      },
      {
        "ru": "Ключевой вопрос при ввозе — является ли отливка заготовкой или готовым изделием. Чугунная или стальная отливка, полученная литьём по газифицируемым моделям и поставляемая как полуфабрикат для механообработки у заказчика, как правило, не подпадает под ТР ТС 010/2011: она не является машиной или оборудованием. Если же деталь идёт как узел или запасная часть конкретной машины, её оценивают вместе с этой машиной. Форма оценки тоже различается: сертификат соответствия выдаёт аккредитованный орган по сертификации по результатам испытаний, а декларация о соответствии — документ, который заявитель оформляет и регистрирует сам."
      },
      {
        "ru": "Заявителем по большинству технических регламентов ЕАЭС может быть только юридическое лицо или индивидуальный предприниматель, зарегистрированные на территории Союза. Китайский литейный завод заявителем быть не может: эту роль берёт на себя импортёр либо уполномоченное лицо изготовителя в ЕАЭС. Для FAMED, как и для любого завода за пределами Союза, это означает одно: полный технический файл должен быть готов до отгрузки — чертежи с допусками, спецификация материала, сертификаты на шихту и лигатуры, режимы термообработки, протоколы испытаний и руководство по эксплуатации на русском языке."
      },
      {
        "ru": "ISO 9001 не заменяет оценку соответствия. Сертификат системы менеджмента качества подтверждает, что завод управляет процессами, но не удостоверяет соответствие партии: технический регламент применяется к изделию, а не к системе управления, и таможенный орган не примет такой документ вместо сертификата или декларации. Знак EAC наносится на изделие, упаковку или сопроводительную документацию, а сведения о выданном документе проверяются в реестре Росаккредитации. Для серийных поставок обычно выбирают схему на серийный выпуск, для разовых — на партию."
      },
      {
        "ru": "Что это значит для покупателей — наше мнение: закладывайте оценку соответствия в срок поставки, а не отсчитывайте её от момента, когда начинается таможенное оформление. Запросите технический файл до подписания контракта, заранее определите, кто будет заявителем — вы как импортёр или ваше уполномоченное лицо, — и проверьте, что документ описывает именно то изделие, которое едет в контейнере. Разница между заготовкой и узлом здесь решает всё."
      }
    ],
    "figures": [
      {
        "img": "process/cleaning-1",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "ru": "Очистка отливок после выбивки: партия маркируется и передаётся на контроль размеров."
        }
      }
    ],
    "source": {
      "name": {
        "ru": "Евразийская экономическая комиссия — техническое регулирование"
      },
      "url": "https://eec.eaeunion.org/",
      "date": "2026-11-26"
    }
  },
  {
    "slug": "logistika-kitaj-rossija",
    "date": "2026-11-19",
    "dateText": {
      "ru": "19 ноября 2026"
    },
    "category": "industry",
    "langs": [
      "ru"
    ],
    "image": "gallery/factory-24",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "ru": "Логистика отливок из Китая в Россию в 2026 году: железная дорога, море, автотранспорт"
    },
    "summary": {
      "ru": "Три маршрута доставки отливок из Китая в Россию, документы СМГС и CMR, условия Incoterms 2020, упаковка негабарита и страхование — что учитывать при планировании поставки в 2026 году."
    },
    "body": [
      {
        "ru": "Маршрут отливок из Китая в Россию в 2026 году выбирают по трём параметрам: масса и габариты груза, допустимый срок и требования к документообороту. Тяжёлые и крупногабаритные отливки чаще отправляют по железной дороге — через пограничный переход Забайкальск — Маньчжурия, ориентировочно 18–25 суток от станции отправления в Китае. Срок зависит от загрузки перехода, числа перестановок вагонов и сезона; точную дату до прибытия груза на границу не назовёт ни один экспедитор."
      },
      {
        "ru": "Второй вариант — морем до Владивостока или Восточного с последующей отправкой по железной дороге: такая схема бывает выгодна для тяжёлых литых корпусов, когда стоимость перевозки важнее скорости, и добавляет к сроку время на перевалку в порту. Автотранспорт выбирают для срочных партий небольших деталей и для доставки до двери заказчика; он дороже в расчёте на тонну, но обходится без перевалки. Смешанные схемы увеличивают число точек передачи груза, а значит и число мест, где нужно контролировать состояние упаковки."
      },
      {
        "ru": "Комплект документов зависит от вида транспорта: для железной дороги оформляется накладная СМГС, для автомобильной — накладная CMR, для морского плеча — коносамент. Условия поставки по Incoterms 2020 определяют, кто оплачивает фрахт, кто страхует груз и в какой момент переходит риск. При EXW покупатель забирает груз на заводе и сам отвечает за всю логистику; FOB переносит риск на покупателя после погрузки на судно; CIF добавляет в обязанности продавца фрахт и страхование; DAP доводит ответственность продавца до согласованного пункта в России."
      },
      {
        "ru": "Отливки требуют упаковки, рассчитанной на морскую перевозку: деревянные ящики или обрешётки, крепление к полу контейнера, защита обработанных поверхностей от коррозии, влагопоглотитель внутри упаковки. Для грузов свыше стандартных габаритов контейнера заранее согласуют схему размещения и крепления, а негабарит оформляют отдельно — с указанием массы и центра тяжести на маркировке. Страхование груза при этом не заменяет входной контроль: при перестановке вагонов на границе и при перевалке в порту повреждения упаковки фиксируют в коммерческом акте до подписания приёмки."
      },
      {
        "ru": "Что это значит для покупателей — наше мнение: не выбирайте маршрут по единственной цифре срока. Сравнивайте полную стоимость до склада, включая перевалку, страхование и возможные простои на границе, и фиксируйте в контракте не дату прибытия, а срок передачи груза перевозчику. Для первой партии разумно заложить резерв по срокам и заранее согласовать с заводом усиленную упаковку — она дешевле, чем замена повреждённой отливки."
      }
    ],
    "figures": [
      {
        "img": "process/blasting-1",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "ru": "Дробеструйная очистка перед окраской: детали подготавливают к упаковке и отгрузке."
        }
      }
    ],
    "source": {
      "name": {
        "ru": "РЖД Логистика"
      },
      "url": "https://www.rzdlog.ru/",
      "date": "2026-11-19"
    }
  },
  {
    "slug": "vybor-kitajskogo-postavshhika",
    "date": "2026-11-12",
    "dateText": {
      "ru": "12 ноября 2026"
    },
    "category": "production",
    "langs": [
      "ru"
    ],
    "image": "process/slurry-2",
    "imageW": 1200,
    "imageH": 900,
    "title": {
      "ru": "Как выбрать китайского поставщика отливок: аудит завода, образцы, приёмка партии"
    },
    "summary": {
      "ru": "Как проверить литейный завод в Китае: программа аудита пяти участков, одобрение образца, независимая инспекция SGS или TÜV, приёмка первой партии и качественные оговорки в контракте."
    },
    "body": [
      {
        "ru": "Выбор китайского поставщика отливок редко решается по цене за килограмм. Разница между заводами проявляется в стабильности химического состава, в состоянии оснастки и в том, как организованы механообработка и контроль перед отгрузкой. Поэтому до обсуждения коммерческого предложения имеет смысл запросить у завода данные о плавке, термообработке и измерительном оборудовании, а затем проверить их на месте или через независимого инспектора."
      },
      {
        "ru": "Программа аудита литейного завода обычно охватывает пять участков. В плавильном отделении смотрят, как фиксируется химический состав: по каждому плаву должен быть протокол спектрального анализа. В формовке, где идёт литьё по газифицируемым моделям, оценивают качество пеномоделей, нанесение противопригарного покрытия и уплотнение песка, в термическом отделении — наличие регистраторов температуры и записей режимов. В механообработке важны допуски и парк станков с ЧПУ, в лаборатории — спектрометр, испытательная машина, твёрдомер и оборудование для неразрушающего контроля."
      },
      {
        "ru": "Следующий шаг — одобрение образца. Завод изготавливает его по чертежу, заказчик проверяет размеры, материал и твёрдость и подписывает протокол первых изделий; этот документ становится базой для приёмки серийных поставок. Если деталь требует покрытия или термообработки, образец проверяют после этих операций, а не до них. Отдельно фиксируют, какие размеры контролируются полностью, а какие выборочно."
      },
      {
        "ru": "Для дорогих или ответственных отливок заказывают независимую инспекцию: SGS, TÜV, Bureau Veritas и другие компании проводят визуальный и размерный контроль, проверяют маркировку и сопроводительные документы. Инспекция не отменяет входной контроль на заводе заказчика, но позволяет увидеть партию до отгрузки и до оплаты. Разумная схема — пробный заказ небольшого объёма, затем первая партия с полной приёмкой и только после этого серийный график."
      },
      {
        "ru": "Что это значит для покупателей — наше мнение: переносите договорённости из переписки в контракт. Там должны быть критерии приёмки, порядок предъявления рекламации, сроки замены брака и распределение расходов на возврат, а также условия оплаты, привязанные к готовности партии и к результатам инспекции. Проверяйте, чтобы спецификация в контракте совпадала с чертежом, по которому завод изготовил образец: расхождение здесь обходится дороже любой скидки."
      }
    ],
    "figures": [
      {
        "img": "process/inspection-3",
        "w": 1200,
        "h": 900,
        "after": 2,
        "caption": {
          "ru": "Контроль размеров отливки: результаты измерений заносятся в протокол приёмки партии."
        }
      }
    ],
    "source": {
      "name": {
        "ru": "ISO — ISO 9001: системы менеджмента качества"
      },
      "url": "https://www.iso.org/iso-9001-quality-management.html",
      "date": "2026-11-12"
    }
  }
];
