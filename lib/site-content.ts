import type { Locale } from './i18n';

export const homeContent = {
  hero: {
    eyebrow: 'Stainless steel supply with documented specifications',
    title: 'Sheets, coils and pipes for industrial buyers',
    description:
      'Ruixing Metal Technology (Lianyungang) Co., Ltd. reviews grade, size, finish, quantity and destination before issuing quotations. The website is built for clear product information, transparent company identity and direct inquiry follow-up.',
  },
  metrics: [
    { value: '304 / 316L / 201', label: 'Common grades supplied' },
    { value: 'Sheets, coils, pipes', label: 'Core product scope' },
    { value: 'MTC available', label: 'Documentation support' },
    { value: 'Export packing', label: 'Seaworthy packaging options' },
  ],
  facilityProof: {
    title: 'What buyers can verify from the factory view',
    description:
      'These site images help overseas buyers understand how Ruixing handles stainless steel before it becomes a quotation line. You can see the storage environment, coil handling space, pipe workshop, and processing line that support sheet, coil, and pipe orders.',
    points: [
      'Physical workshop and warehouse scenes, not generic stock images.',
      'Separate areas for coil inventory, pipe production, material storage, and processing.',
      'Real handling conditions that matter for surface protection, packing, and container loading.',
      'A practical basis for discussing inspection, documents, and delivery expectations before ordering.',
    ],
  },
  process: [
    {
      title: 'Specification review',
      body: 'We confirm grade, dimensions, finish, tolerance, quantity, destination and inspection needs before quoting.',
    },
    {
      title: 'Production and processing',
      body: 'Material can be supplied as sheet, coil, slit coil, welded tube, square tube or seamless pipe depending on the order scope.',
    },
    {
      title: 'Packing and documents',
      body: 'Shipments can include packing lists, invoices, mill test certificates and export packaging suitable for container transport.',
    },
  ],
  applications: {
    eyebrow: 'Application clarity',
    title: 'Choose stainless steel with the end use in mind',
    description:
      'Good sourcing is not only about finding a grade. The surface, tolerance, packing, documents, and delivery route all affect whether the material arrives ready for fabrication or installation.',
    items: [
      {
        title: 'Architectural and decorative work',
        body:
          'For visible surfaces such as elevator panels, wall cladding, handrails, doors and interior metalwork, consistency matters as much as corrosion resistance.',
        points: [
          '304 and 201 sheet or pipe options',
          'No.4, hairline, mirror, BA and 2B finishes',
          'PVC film and surface protection for handling',
        ],
      },
      {
        title: 'Industrial fabrication',
        body:
          'For machinery guards, tanks, frames, brackets and general fabrication, buyers need practical material choices that balance strength, weldability and cost control.',
        points: [
          '304, 316L and selected 200 series supply',
          'Sheet, coil, slit coil and pipe formats',
          'Cut-to-length and processing coordination',
        ],
      },
      {
        title: 'Kitchenware and sanitary projects',
        body:
          'For equipment panels, sinks, food-service fixtures and sanitary pipe work, stable surfaces and clean packing help reduce rework after delivery.',
        points: [
          '2B and BA surfaces for forming and polishing',
          '316L options for more demanding environments',
          'Material certificates available when required',
        ],
      },
    ],
  },
  quoteSupport: {
    eyebrow: 'Start with a sharper inquiry',
    title: 'Send the details once, get a quote buyers can actually compare',
    description:
      'When grade, finish, size, quantity and delivery terms are clear, our reply can include the right material route, packing assumptions and document support instead of a vague price range.',
    items: [
      {
        label: 'Material',
        body: 'Grade, standard, thickness, width, length or pipe size.',
      },
      {
        label: 'Finish',
        body: '2B, BA, No.4, hairline, mirror, protection film, edge and tolerance notes.',
      },
      {
        label: 'Shipment',
        body: 'Quantity, destination port, trade term, inspection and certificate needs.',
      },
    ],
  },
  trustNotes: [
    'The legal company name and contact details are published on the site.',
    'No online payment is collected through this website.',
    'Prices are not shown as fixed offers because stainless steel pricing changes with grade, size, quantity and market conditions.',
  ],
};

const localizedHomeContent: Partial<Record<Locale, typeof homeContent>> = {
  zh: {
    ...homeContent,
    hero: {
      eyebrow: '带有规格文件的不锈钢供应',
      title: '面向工业采购的板材、卷材和管材',
      description:
        '瑞兴金属科技（连云港）有限公司会在确认牌号、尺寸、表面、数量和目的地后提供报价。本网站用于展示清晰的产品信息、真实的企业身份和直接的询盘跟进。',
    },
    metrics: [
      { value: '304 / 316L / 201', label: '常供牌号' },
      { value: '板材、卷材、管材', label: '核心产品范围' },
      { value: '可提供 MTC', label: '文件支持' },
      { value: '出口包装', label: '适合海运的包装方案' },
    ],
    facilityProof: {
      title: '买家可以从工厂实景中确认什么',
      description:
        '这些现场图片帮助海外买家了解瑞兴在报价前如何管理不锈钢材料。你可以看到支撑板材、卷材和管材订单的仓储环境、卷材周转空间、管材车间和加工产线。',
      points: [
        '展示真实车间和仓库环境，而不是通用素材图片。',
        '卷材库存、管材生产、材料存放和加工区域分区清晰。',
        '真实搬运条件直接关系到表面保护、包装方式和集装箱装载。',
        '为下单前沟通验货、文件和交付预期提供实际依据。',
      ],
    },
    process: [
      {
        title: '规格确认',
        body: '报价前我们会确认牌号、尺寸、表面、公差、数量、目的地和验货要求。',
      },
      {
        title: '生产与加工',
        body: '可根据订单范围供应板材、卷材、分条卷、焊管、方管或无缝管。',
      },
      {
        title: '包装与文件',
        body: '出货可配套装箱单、发票、材质证明书以及适合集装箱运输的出口包装。',
      },
    ],
    applications: {
      eyebrow: '应用场景判断',
      title: '从最终用途出发选择不锈钢',
      description:
        '好的采购不只是找到一个牌号。表面、公差、包装、文件和运输路线都会影响材料到货后能否顺利进入加工或安装。',
      items: [
        {
          title: '建筑与装饰工程',
          body:
            '用于电梯板、墙面装饰、扶手、门体和室内金属件等可见表面时，表面一致性和耐腐蚀性同样重要。',
          points: ['304 和 201 板材或管材选择', 'No.4、拉丝、镜面、BA 和 2B 表面', '可配 PVC 保护膜，降低搬运划伤风险'],
        },
        {
          title: '工业加工制造',
          body:
            '用于设备护罩、罐体、框架、支架和通用加工时，买家需要在强度、焊接性和成本之间做出务实选择。',
          points: ['304、316L 和部分 200 系列供应', '板材、卷材、分条卷和管材形式', '可协调开平、分条等加工需求'],
        },
        {
          title: '厨具与卫生项目',
          body:
            '用于设备面板、水槽、餐饮设备和卫生管路时，稳定表面和清洁包装有助于减少到货后的返工。',
          points: ['2B 和 BA 表面适合成形与抛光', '316L 可用于更严苛的使用环境', '项目需要时可配套材质证明文件'],
        },
      ],
    },
    quoteSupport: {
      eyebrow: '让询盘更有效',
      title: '一次说清需求，拿到真正可比较的报价',
      description:
        '当牌号、表面、尺寸、数量和交付条件明确后，我们的回复可以包含更合适的材料路径、包装假设和文件支持，而不是笼统的价格区间。',
      items: [
        { label: '材料', body: '牌号、标准、厚度、宽度、长度或管材尺寸。' },
        { label: '表面', body: '2B、BA、No.4、拉丝、镜面、保护膜、边部和公差要求。' },
        { label: '运输', body: '数量、目的港、贸易条款、验货和证书需求。' },
      ],
    },
    trustNotes: [
      '网站已公开公司法定名称和联系方式。',
      '本网站不收取在线付款，也不会索要银行卡信息。',
      '不锈钢价格会随牌号、尺寸、数量和市场情况变化，因此网站不展示固定报价。',
    ],
  },
  ru: {
    ...homeContent,
    hero: {
      eyebrow: 'Поставка нержавеющей стали с документированными спецификациями',
      title: 'Листы, рулоны и трубы для промышленных покупателей',
      description:
        'Ruixing Metal Technology (Lianyungang) Co., Ltd. готовит цену после подтверждения марки, размеров, отделки, количества и пункта назначения. Сайт помогает покупателю увидеть продукцию, данные компании и понятный путь для запроса.',
    },
    metrics: [
      { value: '304 / 316L / 201', label: 'Основные марки' },
      { value: 'Листы, рулоны, трубы', label: 'Основная продукция' },
      { value: 'MTC доступен', label: 'Поддержка документов' },
      { value: 'Экспортная упаковка', label: 'Морская упаковка' },
    ],
    facilityProof: {
      title: 'Что покупатель может проверить по фотографиям завода',
      description:
        'Эти реальные фотографии помогают зарубежным покупателям понять, как Ruixing обращается с нержавеющей сталью до того, как она становится строкой в коммерческом предложении. Видны склад, зона работы с рулонами, трубный цех и линия обработки для заказов листов, рулонов и труб.',
      points: [
        'Реальные цеха и складские зоны, а не универсальные стоковые изображения.',
        'Отдельные зоны для рулонов, трубного производства, хранения и обработки материала.',
        'Условия перемещения материала важны для защиты поверхности, упаковки и загрузки контейнеров.',
        'Практичная основа для обсуждения инспекции, документов и сроков поставки до заказа.',
      ],
    },
    process: [
      {
        title: 'Проверка спецификации',
        body: 'Перед расчетом цены мы подтверждаем марку, размеры, отделку, допуски, количество, пункт назначения и требования к инспекции.',
      },
      {
        title: 'Производство и обработка',
        body: 'В зависимости от заказа материал может поставляться как лист, рулон, продольная резка, сварная труба, квадратная труба или бесшовная труба.',
      },
      {
        title: 'Упаковка и документы',
        body: 'Поставка может включать упаковочный лист, инвойс, сертификат материала и экспортную упаковку для контейнерной перевозки.',
      },
    ],
    applications: {
      eyebrow: 'Понимание применения',
      title: 'Выбирайте нержавеющую сталь с учетом конечного использования',
      description:
        'Хорошая закупка начинается не только с марки стали. Отделка, допуски, упаковка, документы и маршрут доставки влияют на то, будет ли материал готов к обработке или монтажу после прибытия.',
      items: [
        {
          title: 'Архитектурные и декоративные работы',
          body:
            'Для видимых поверхностей, таких как панели лифтов, облицовка стен, поручни, двери и интерьерные металлические элементы, стабильность поверхности так же важна, как и коррозионная стойкость.',
          points: [
            'Варианты листов и труб из 304 и 201',
            'Отделки No.4, hairline, mirror, BA и 2B',
            'ПВХ-пленка и защита поверхности при обработке',
          ],
        },
        {
          title: 'Промышленное изготовление',
          body:
            'Для кожухов оборудования, резервуаров, рам, кронштейнов и общей металлообработки нужны практичные материалы с балансом прочности, свариваемости и стоимости.',
          points: [
            'Поставка 304, 316L и отдельных марок серии 200',
            'Лист, рулон, продольно резанный рулон и трубы',
            'Координация резки в лист и другой обработки',
          ],
        },
        {
          title: 'Кухонное и санитарное оборудование',
          body:
            'Для панелей оборудования, моек, элементов пищевого сервиса и санитарных трубопроводов стабильная поверхность и чистая упаковка помогают снизить доработки после доставки.',
          points: [
            'Поверхности 2B и BA для формовки и полировки',
            'Варианты 316L для более требовательных условий',
            'Сертификаты материала доступны при необходимости',
          ],
        },
      ],
    },
    quoteSupport: {
      eyebrow: 'Начните с точного запроса',
      title: 'Передайте детали один раз и получите цену, которую можно сравнить',
      description:
        'Когда марка, отделка, размер, количество и условия поставки ясны, наш ответ может включать подходящий маршрут материала, допущения по упаковке и документам, а не общий диапазон цены.',
      items: [
        { label: 'Материал', body: 'Марка, стандарт, толщина, ширина, длина или размер трубы.' },
        { label: 'Отделка', body: '2B, BA, No.4, hairline, mirror, защитная пленка, кромка и допуски.' },
        { label: 'Отгрузка', body: 'Количество, порт назначения, торговое условие, инспекция и сертификаты.' },
      ],
    },
    trustNotes: [
      'Юридическое название компании и контакты опубликованы на сайте.',
      'Сайт не принимает онлайн-платежи.',
      'Цены не указаны как фиксированные, потому что стоимость нержавеющей стали зависит от марки, размера, количества и рынка.',
    ],
  },
  es: {
    ...homeContent,
    hero: {
      eyebrow: 'Suministro de acero inoxidable con especificaciones documentadas',
      title: 'Láminas, bobinas y tubos para compradores industriales',
      description:
        'Ruixing Metal Technology (Lianyungang) Co., Ltd. revisa grado, medidas, acabado, cantidad y destino antes de emitir cotizaciones. El sitio ofrece información clara de producto, identidad empresarial transparente y seguimiento directo de consultas.',
    },
    metrics: [
      { value: '304 / 316L / 201', label: 'Grados comunes' },
      { value: 'Láminas, bobinas, tubos', label: 'Alcance principal' },
      { value: 'MTC disponible', label: 'Soporte documental' },
      { value: 'Embalaje de exportación', label: 'Opciones marítimas' },
    ],
    facilityProof: {
      title: 'Lo que los compradores pueden verificar en la vista de fábrica',
      description:
        'Estas imágenes reales ayudan a los compradores internacionales a entender cómo Ruixing maneja el acero inoxidable antes de convertirlo en una línea de cotización. Se observan el entorno de almacenamiento, el área de bobinas, el taller de tubos y la línea de procesamiento que respaldan pedidos de láminas, bobinas y tubos.',
      points: [
        'Escenas reales de taller y almacén, no imágenes genéricas de archivo.',
        'Áreas separadas para inventario de bobinas, producción de tubos, almacenamiento y procesamiento.',
        'Condiciones reales de manejo que influyen en protección superficial, embalaje y carga de contenedores.',
        'Base práctica para hablar de inspección, documentos y expectativas de entrega antes de comprar.',
      ],
    },
    process: [
      {
        title: 'Revisión de especificaciones',
        body: 'Confirmamos grado, dimensiones, acabado, tolerancia, cantidad, destino e inspección antes de cotizar.',
      },
      {
        title: 'Producción y procesamiento',
        body: 'El material puede suministrarse como lámina, bobina, bobina cortada, tubo soldado, tubo cuadrado o tubo sin costura según el pedido.',
      },
      {
        title: 'Embalaje y documentos',
        body: 'Los envíos pueden incluir lista de empaque, factura, certificado de material y embalaje de exportación apto para contenedor.',
      },
    ],
    applications: {
      eyebrow: 'Claridad de aplicación',
      title: 'Elija acero inoxidable pensando en el uso final',
      description:
        'Una buena compra no consiste solo en encontrar un grado. El acabado, la tolerancia, el embalaje, los documentos y la ruta logística influyen en si el material llega listo para fabricar o instalar.',
      items: [
        {
          title: 'Arquitectura y trabajos decorativos',
          body:
            'Para superficies visibles como paneles de ascensor, revestimientos, pasamanos, puertas y metalistería interior, la consistencia visual importa tanto como la resistencia a la corrosión.',
          points: [
            'Opciones de lámina o tubo 304 y 201',
            'Acabados No.4, hairline, espejo, BA y 2B',
            'Film PVC y protección superficial para el manejo',
          ],
        },
        {
          title: 'Fabricación industrial',
          body:
            'Para guardas de maquinaria, tanques, bastidores, soportes y fabricación general, los compradores necesitan materiales prácticos que equilibren resistencia, soldabilidad y control de costos.',
          points: [
            'Suministro de 304, 316L y series 200 seleccionadas',
            'Formatos de lámina, bobina, bobina cortada y tubo',
            'Coordinación de corte a medida y procesamiento',
          ],
        },
        {
          title: 'Cocinas y proyectos sanitarios',
          body:
            'Para paneles de equipos, fregaderos, instalaciones de food service y tuberías sanitarias, superficies estables y embalaje limpio ayudan a reducir retrabajos tras la entrega.',
          points: [
            'Superficies 2B y BA para conformado y pulido',
            'Opciones 316L para entornos más exigentes',
            'Certificados de material disponibles cuando se requieren',
          ],
        },
      ],
    },
    quoteSupport: {
      eyebrow: 'Empiece con una consulta más precisa',
      title: 'Envíe los datos una vez y reciba una cotización realmente comparable',
      description:
        'Cuando grado, acabado, medidas, cantidad y condiciones de entrega están claros, nuestra respuesta puede incluir la ruta de material adecuada, supuestos de embalaje y soporte documental, no solo un rango de precio.',
      items: [
        { label: 'Material', body: 'Grado, norma, espesor, ancho, largo o medida del tubo.' },
        { label: 'Acabado', body: '2B, BA, No.4, hairline, espejo, film protector, borde y tolerancias.' },
        { label: 'Envío', body: 'Cantidad, puerto de destino, término comercial, inspección y certificados.' },
      ],
    },
    trustNotes: [
      'El nombre legal de la empresa y los datos de contacto están publicados en el sitio.',
      'Este sitio web no cobra pagos en línea.',
      'Los precios no se muestran como ofertas fijas porque cambian según grado, tamaño, cantidad y mercado.',
    ],
  },
  ar: {
    ...homeContent,
    hero: {
      eyebrow: 'توريد فولاذ مقاوم للصدأ بمواصفات موثقة',
      title: 'ألواح ولفائف وأنابيب للمشترين الصناعيين',
      description:
        'تراجع Ruixing Metal Technology (Lianyungang) Co., Ltd. الدرجة والمقاس والتشطيب والكمية والوجهة قبل إصدار عروض الأسعار. يوضح الموقع معلومات المنتج وهوية الشركة ومسار المتابعة المباشر للاستفسارات.',
    },
    metrics: [
      { value: '304 / 316L / 201', label: 'درجات شائعة' },
      { value: 'ألواح، لفائف، أنابيب', label: 'نطاق المنتجات' },
      { value: 'MTC متاح', label: 'دعم المستندات' },
      { value: 'تغليف تصدير', label: 'خيارات شحن بحري' },
    ],
    facilityProof: {
      title: 'ما الذي يمكن للمشتري التحقق منه من صور المصنع',
      description:
        'تساعد هذه الصور الواقعية المشترين في الخارج على فهم كيفية تعامل Ruixing مع الفولاذ المقاوم للصدأ قبل أن يصبح بندا في عرض السعر. تظهر بيئة التخزين، ومساحة مناولة اللفائف، وورشة الأنابيب، وخط المعالجة الذي يدعم طلبات الألواح واللفائف والأنابيب.',
      points: [
        'مشاهد حقيقية للورشة والمستودع وليست صورا عامة.',
        'مناطق منفصلة لمخزون اللفائف وإنتاج الأنابيب وتخزين المواد والمعالجة.',
        'ظروف مناولة واقعية تؤثر في حماية السطح والتغليف وتحميل الحاويات.',
        'أساس عملي لمناقشة الفحص والمستندات وتوقعات التسليم قبل الطلب.',
      ],
    },
    process: [
      {
        title: 'مراجعة المواصفات',
        body: 'نؤكد الدرجة والأبعاد والتشطيب والتفاوت والكمية والوجهة ومتطلبات الفحص قبل تقديم عرض السعر.',
      },
      {
        title: 'الإنتاج والمعالجة',
        body: 'يمكن توريد المواد كألواح أو لفائف أو لفائف مقطعة أو أنابيب ملحومة أو أنابيب مربعة أو أنابيب غير ملحومة حسب نطاق الطلب.',
      },
      {
        title: 'التغليف والمستندات',
        body: 'يمكن أن تشمل الشحنات قائمة تعبئة وفاتورة وشهادة اختبار المواد وتغليفا مناسبا للنقل بالحاويات.',
      },
    ],
    applications: {
      eyebrow: 'وضوح التطبيق',
      title: 'اختر الفولاذ المقاوم للصدأ حسب الاستخدام النهائي',
      description:
        'الشراء الجيد لا يعني اختيار الدرجة فقط. فالتشطيب والتفاوت والتغليف والمستندات ومسار الشحن كلها تؤثر في وصول المادة جاهزة للتصنيع أو التركيب.',
      items: [
        {
          title: 'الأعمال المعمارية والزخرفية',
          body:
            'للسطوح المرئية مثل ألواح المصاعد وتكسية الجدران والدرابزين والأبواب والأعمال المعدنية الداخلية، يهم ثبات السطح بقدر أهمية مقاومة التآكل.',
          points: [
            'خيارات ألواح أو أنابيب من 304 و201',
            'تشطيبات No.4 وhairline وmirror وBA و2B',
            'غشاء PVC وحماية سطحية أثناء المناولة',
          ],
        },
        {
          title: 'التصنيع الصناعي',
          body:
            'لأغطية الماكينات والخزانات والهياكل والدعامات والتصنيع العام، يحتاج المشترون إلى مواد عملية توازن بين القوة وقابلية اللحام وضبط التكلفة.',
          points: [
            'توريد 304 و316L وبعض درجات سلسلة 200',
            'ألواح ولفائف ولفائف مقطعة وأنابيب',
            'تنسيق القص حسب الطول وخدمات المعالجة',
          ],
        },
        {
          title: 'المطابخ والمشاريع الصحية',
          body:
            'لألواح المعدات والأحواض وتجهيزات خدمات الطعام والأنابيب الصحية، تساعد الأسطح المستقرة والتغليف النظيف على تقليل إعادة العمل بعد التسليم.',
          points: [
            'أسطح 2B وBA مناسبة للتشكيل والتلميع',
            'خيارات 316L للبيئات الأكثر تطلبا',
            'شهادات المواد متاحة عند الحاجة',
          ],
        },
      ],
    },
    quoteSupport: {
      eyebrow: 'ابدأ باستفسار أدق',
      title: 'أرسل التفاصيل مرة واحدة لتحصل على عرض سعر قابل للمقارنة فعلا',
      description:
        'عندما تكون الدرجة والتشطيب والمقاس والكمية وشروط التسليم واضحة، يمكن أن يتضمن ردنا مسار المادة المناسب وافتراضات التغليف ودعم المستندات بدلا من نطاق سعر عام.',
      items: [
        { label: 'المادة', body: 'الدرجة، المعيار، السماكة، العرض، الطول أو مقاس الأنبوب.' },
        { label: 'التشطيب', body: '2B، BA، No.4، hairline، mirror، غشاء حماية، الحافة والتفاوتات.' },
        { label: 'الشحن', body: 'الكمية، ميناء الوجهة، شرط التجارة، الفحص واحتياجات الشهادات.' },
      ],
    },
    trustNotes: [
      'تم نشر الاسم القانوني للشركة وبيانات الاتصال على الموقع.',
      'لا يجمع هذا الموقع أي مدفوعات عبر الإنترنت.',
      'لا تعرض الأسعار كعروض ثابتة لأن أسعار الفولاذ المقاوم للصدأ تتغير حسب الدرجة والحجم والكمية والسوق.',
    ],
  },
};

export const aboutContent = {
  title: 'About Ruixing Metal Technology (Lianyungang) Co., Ltd.',
  intro:
    'Ruixing Metal Technology (Lianyungang) Co., Ltd. operates the Ruixing Stainless export brand for stainless steel sheet, coil and pipe supply. The company publishes its business identity, address and contact information so buyers can verify who they are contacting before submitting an inquiry.',
  businessFacts: [
    ['Legal entity', 'Ruixing Metal Technology (Lianyungang) Co., Ltd.'],
    ['Export brand', 'Ruixing Stainless'],
    ['Business scope', 'Stainless steel sheets, coils, pipes, processing support and export supply'],
    ['Primary inquiry contact', 'liyang@ruixingstainless.cn'],
    ['Phone', '+852 9145 9132'],
  ],
  values: [
    {
      title: 'Clear quotations',
      body: 'Formal pricing is prepared after the buyer provides material specifications and delivery requirements.',
    },
    {
      title: 'Traceable supply',
      body: 'Material certificates, heat numbers and packing details can be coordinated for orders that require documentation.',
    },
    {
      title: 'Direct communication',
      body: 'Buyers can contact the sales team by email, phone, WhatsApp or WeChat and request a written quote.',
    },
  ],
  partnerEyebrow: 'Supply network',
  partnerIntro:
    'Ruixing works with established stainless steel mills and material channels to support grade selection, order planning, documentation, and export supply for international buyers.',
};

const localizedAboutContent: Partial<Record<Locale, typeof aboutContent>> = {
  zh: {
    ...aboutContent,
    title: '关于瑞兴金属科技（连云港）有限公司',
    intro:
      '瑞兴金属科技（连云港）有限公司运营 Ruixing Stainless 出口品牌，供应不锈钢板材、卷材和管材。公司公开企业身份、地址和联系方式，便于买家在提交询盘前确认正在联系的主体。',
    businessFacts: [
      ['法定主体', '瑞兴金属科技（连云港）有限公司'],
      ['出口品牌', 'Ruixing Stainless'],
      ['业务范围', '不锈钢板材、卷材、管材、加工支持和出口供货'],
      ['主要询盘联系人', 'liyang@ruixingstainless.cn'],
      ['电话', '+852 9145 9132'],
    ],
    values: [
      { title: '清晰报价', body: '买方提供材料规格和交付要求后，我们会准备正式报价。' },
      { title: '可追溯供货', body: '如订单需要，可协调材质证明、炉号和包装明细。' },
      { title: '直接沟通', body: '买方可通过邮件、电话、WhatsApp 或微信联系销售团队并索取书面报价。' },
    ],
    partnerEyebrow: '供应网络',
    partnerIntro:
      '瑞兴与成熟的不锈钢钢厂和材料渠道保持合作，支持海外买家的牌号选择、订单计划、文件配套和出口供货。',
  },
  ru: {
    ...aboutContent,
    title: 'О Ruixing Metal Technology (Lianyungang) Co., Ltd.',
    intro:
      'Ruixing Metal Technology (Lianyungang) Co., Ltd. управляет экспортным брендом Ruixing Stainless для поставок листов, рулонов и труб из нержавеющей стали. Компания публикует деловую идентификацию, адрес и контакты, чтобы покупатели могли проверить, с кем они связываются перед отправкой запроса.',
    businessFacts: [
      ['Юридическое лицо', 'Ruixing Metal Technology (Lianyungang) Co., Ltd.'],
      ['Экспортный бренд', 'Ruixing Stainless'],
      ['Сфера деятельности', 'Листы, рулоны, трубы из нержавеющей стали, обработка и экспортные поставки'],
      ['Основной контакт', 'liyang@ruixingstainless.cn'],
      ['Телефон', '+852 9145 9132'],
    ],
    values: [
      {
        title: 'Понятные коммерческие предложения',
        body: 'Формальная цена готовится после того, как покупатель предоставляет спецификацию материала и требования к поставке.',
      },
      {
        title: 'Прослеживаемая поставка',
        body: 'Сертификаты материала, номера плавок и данные упаковки могут быть согласованы для заказов, где требуется документация.',
      },
      {
        title: 'Прямое общение',
        body: 'Покупатели могут связаться с отделом продаж по email, телефону, WhatsApp или WeChat и запросить письменное предложение.',
      },
    ],
    partnerEyebrow: 'Сеть поставок',
    partnerIntro:
      'Ruixing сотрудничает с известными металлургическими предприятиями и каналами поставки материалов, чтобы поддерживать выбор марки, планирование заказа, документацию и экспортные поставки для международных покупателей.',
  },
  es: {
    ...aboutContent,
    title: 'Acerca de Ruixing Metal Technology (Lianyungang) Co., Ltd.',
    intro:
      'Ruixing Metal Technology (Lianyungang) Co., Ltd. opera la marca de exportación Ruixing Stainless para suministro de láminas, bobinas y tubos de acero inoxidable. La empresa publica su identidad comercial, dirección y datos de contacto para que los compradores puedan verificar con quién hablan antes de enviar una consulta.',
    businessFacts: [
      ['Entidad legal', 'Ruixing Metal Technology (Lianyungang) Co., Ltd.'],
      ['Marca de exportación', 'Ruixing Stainless'],
      ['Alcance comercial', 'Láminas, bobinas, tubos de acero inoxidable, procesamiento y suministro de exportación'],
      ['Contacto principal', 'liyang@ruixingstainless.cn'],
      ['Teléfono', '+852 9145 9132'],
    ],
    values: [
      {
        title: 'Cotizaciones claras',
        body: 'El precio formal se prepara después de que el comprador comparte las especificaciones del material y los requisitos de entrega.',
      },
      {
        title: 'Suministro trazable',
        body: 'Los certificados de material, números de colada y detalles de embalaje pueden coordinarse para pedidos que requieren documentación.',
      },
      {
        title: 'Comunicación directa',
        body: 'Los compradores pueden contactar al equipo de ventas por correo, teléfono, WhatsApp o WeChat y solicitar una cotización escrita.',
      },
    ],
    partnerEyebrow: 'Red de suministro',
    partnerIntro:
      'Ruixing trabaja con acerías consolidadas y canales de material para apoyar la selección de grados, la planificación de pedidos, la documentación y el suministro de exportación para compradores internacionales.',
  },
  ar: {
    ...aboutContent,
    title: 'حول Ruixing Metal Technology (Lianyungang) Co., Ltd.',
    intro:
      'تدير Ruixing Metal Technology (Lianyungang) Co., Ltd. علامة Ruixing Stainless للتصدير في توريد ألواح ولفائف وأنابيب الفولاذ المقاوم للصدأ. تنشر الشركة هويتها التجارية وعنوانها وبيانات الاتصال حتى يتمكن المشترون من التحقق من الجهة التي يتواصلون معها قبل إرسال الاستفسار.',
    businessFacts: [
      ['الكيان القانوني', 'Ruixing Metal Technology (Lianyungang) Co., Ltd.'],
      ['علامة التصدير', 'Ruixing Stainless'],
      ['نطاق العمل', 'ألواح ولفائف وأنابيب فولاذ مقاوم للصدأ ودعم معالجة وتوريد للتصدير'],
      ['جهة الاتصال الرئيسية', 'liyang@ruixingstainless.cn'],
      ['الهاتف', '+852 9145 9132'],
    ],
    values: [
      {
        title: 'عروض أسعار واضحة',
        body: 'يتم إعداد السعر الرسمي بعد أن يقدم المشتري مواصفات المادة ومتطلبات التسليم.',
      },
      {
        title: 'توريد قابل للتتبع',
        body: 'يمكن تنسيق شهادات المواد وأرقام الصهر وتفاصيل التغليف للطلبات التي تتطلب مستندات.',
      },
      {
        title: 'تواصل مباشر',
        body: 'يمكن للمشترين التواصل مع فريق المبيعات عبر البريد الإلكتروني أو الهاتف أو WhatsApp أو WeChat وطلب عرض مكتوب.',
      },
    ],
    partnerEyebrow: 'شبكة التوريد',
    partnerIntro:
      'تعمل Ruixing مع مصانع فولاذ وقنوات مواد مستقرة لدعم اختيار الدرجة وتخطيط الطلب والمستندات والتوريد للتصدير للمشترين الدوليين.',
  },
};

export const contactContent = {
  responseNote:
    'For accurate quotation, include grade, standard, dimensions, surface finish, quantity, destination port and any inspection requirement.',
  noPaymentNotice:
    'This website collects inquiry information only. It does not process online payments or request card details.',
};

const localizedContactContent: Partial<Record<Locale, typeof contactContent>> = {
  zh: {
    responseNote: '为便于准确报价，请提供牌号、标准、尺寸、表面、数量、目的港和任何验货要求。',
    noPaymentNotice: '本网站仅收集询盘信息，不处理在线付款，也不会索要银行卡信息。',
  },
  ru: {
    responseNote: 'Для точной цены укажите марку, стандарт, размеры, отделку, количество, порт назначения и требования к инспекции.',
    noPaymentNotice: 'Этот сайт собирает только информацию для запроса. Он не обрабатывает онлайн-платежи и не запрашивает данные карты.',
  },
  es: {
    responseNote: 'Para una cotización precisa, incluya grado, norma, dimensiones, acabado, cantidad, puerto de destino y requisitos de inspección.',
    noPaymentNotice: 'Este sitio solo recopila información de consultas. No procesa pagos en línea ni solicita datos de tarjetas.',
  },
  ar: {
    responseNote: 'للحصول على عرض دقيق، يرجى ذكر الدرجة والمعيار والأبعاد والتشطيب والكمية وميناء الوجهة وأي متطلبات فحص.',
    noPaymentNotice: 'يجمع هذا الموقع معلومات الاستفسار فقط ولا يعالج المدفوعات عبر الإنترنت أو يطلب بيانات البطاقة.',
  },
};

export const policyContent = {
  privacyUpdated: 'Last updated: May 3, 2026',
  termsUpdated: 'Last updated: May 3, 2026',
};

const localizedPolicyContent: Partial<Record<Locale, typeof policyContent>> = {
  zh: {
    privacyUpdated: '更新日期：2026 年 5 月 3 日',
    termsUpdated: '更新日期：2026 年 5 月 3 日',
  },
  ru: {
    privacyUpdated: 'Обновлено: 3 мая 2026 г.',
    termsUpdated: 'Обновлено: 3 мая 2026 г.',
  },
  es: {
    privacyUpdated: 'Última actualización: 3 de mayo de 2026',
    termsUpdated: 'Última actualización: 3 de mayo de 2026',
  },
  ar: {
    privacyUpdated: 'آخر تحديث: 3 مايو 2026',
    termsUpdated: 'آخر تحديث: 3 مايو 2026',
  },
};

const privacyPageText = {
  intro:
    'This Privacy Policy explains how Ruixing Metal Technology (Lianyungang) Co., Ltd. collects and uses information submitted through this website. The website is intended for business inquiries about stainless steel products.',
  companyTitle: 'Company information',
  companyLabel: 'Company',
  addressLabel: 'Address',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  wechatLabel: 'WeChat',
  collectTitle: 'Information we collect',
  collectBody:
    'You may browse the website without submitting a form. If you send an inquiry, we may collect your name, email address, phone number, company name, country, product requirements, message content and technical information such as landing page, referrer and UTM parameters.',
  useTitle: 'How we use information',
  useBody:
    'We use inquiry information to respond to product questions, prepare quotations, coordinate technical details, improve website performance and maintain business records. We do not sell inquiry information to third parties for their own marketing.',
  cookiesTitle: 'Cookies and analytics',
  cookiesBody:
    'The website may use cookies and analytics tools if configured by the site owner. Advertising and analytics IDs are controlled by deployment environment variables and are not required for basic website operation.',
  contactTitle: 'Contact and deletion requests',
  contactBody:
    'To request correction or deletion of inquiry information, contact {email}. We may retain information when required for legitimate business records, legal obligations or dispute resolution.',
};

const localizedPrivacyPageText: Partial<Record<Locale, typeof privacyPageText>> = {
  zh: {
    intro:
      '本隐私政策说明瑞兴金属科技（连云港）有限公司如何收集和使用通过本网站提交的信息。本网站用于不锈钢产品的商务询盘。',
    companyTitle: '公司信息',
    companyLabel: '公司',
    addressLabel: '地址',
    emailLabel: '邮箱',
    phoneLabel: '电话',
    wechatLabel: '微信',
    collectTitle: '我们收集的信息',
    collectBody:
      '您可以在不提交表单的情况下浏览网站。如果您发送询盘，我们可能会收集姓名、邮箱、电话、公司名称、国家、产品需求、留言内容，以及落地页、来源页面和 UTM 参数等技术信息。',
    useTitle: '信息用途',
    useBody:
      '我们使用询盘信息回复产品问题、准备报价、协调技术细节、改进网站表现并保留业务记录。我们不会将询盘信息出售给第三方用于其自身营销。',
    cookiesTitle: 'Cookie 和分析',
    cookiesBody:
      '如果网站所有者进行了配置，本网站可能使用 Cookie 和分析工具。广告和分析 ID 由部署环境变量控制，并非网站基础运行所必需。',
    contactTitle: '联系和删除请求',
    contactBody:
      '如需更正或删除询盘信息，请联系 {email}。在合法业务记录、法律义务或争议处理需要时，我们可能会保留相关信息。',
  },
  ru: {
    intro:
      'Настоящая политика конфиденциальности объясняет, как Ruixing Metal Technology (Lianyungang) Co., Ltd. собирает и использует информацию, отправленную через сайт. Сайт предназначен для деловых запросов по изделиям из нержавеющей стали.',
    companyTitle: 'Информация о компании',
    companyLabel: 'Компания',
    addressLabel: 'Адрес',
    emailLabel: 'Email',
    phoneLabel: 'Телефон',
    wechatLabel: 'WeChat',
    collectTitle: 'Какие данные мы собираем',
    collectBody:
      'Вы можете просматривать сайт без отправки формы. Если вы отправляете запрос, мы можем собрать имя, email, телефон, название компании, страну, требования к продукции, текст сообщения, а также технические данные, включая посадочную страницу, источник перехода и UTM-параметры.',
    useTitle: 'Как мы используем данные',
    useBody:
      'Мы используем данные запроса, чтобы отвечать на вопросы, готовить коммерческие предложения, согласовывать технические детали, улучшать работу сайта и вести деловые записи. Мы не продаем данные запросов третьим лицам для их маркетинга.',
    cookiesTitle: 'Cookie и аналитика',
    cookiesBody:
      'Сайт может использовать cookie и аналитические инструменты, если они настроены владельцем сайта. Рекламные и аналитические ID управляются переменными окружения и не обязательны для базовой работы сайта.',
    contactTitle: 'Запросы на исправление и удаление',
    contactBody:
      'Чтобы запросить исправление или удаление данных запроса, свяжитесь с {email}. Мы можем хранить информацию, если это требуется для деловых записей, юридических обязанностей или разрешения споров.',
  },
  es: {
    intro:
      'Esta Política de Privacidad explica cómo Ruixing Metal Technology (Lianyungang) Co., Ltd. recopila y utiliza la información enviada a través de este sitio web. El sitio está destinado a consultas comerciales sobre productos de acero inoxidable.',
    companyTitle: 'Información de la empresa',
    companyLabel: 'Empresa',
    addressLabel: 'Dirección',
    emailLabel: 'Correo',
    phoneLabel: 'Teléfono',
    wechatLabel: 'WeChat',
    collectTitle: 'Información que recopilamos',
    collectBody:
      'Puede navegar por el sitio sin enviar un formulario. Si envía una consulta, podemos recopilar nombre, correo, teléfono, empresa, país, requisitos del producto, mensaje e información técnica como página de entrada, referente y parámetros UTM.',
    useTitle: 'Cómo usamos la información',
    useBody:
      'Usamos la información de consulta para responder preguntas, preparar cotizaciones, coordinar detalles técnicos, mejorar el rendimiento del sitio y mantener registros comerciales. No vendemos información de consultas a terceros para su propio marketing.',
    cookiesTitle: 'Cookies y analítica',
    cookiesBody:
      'El sitio puede usar cookies y herramientas de analítica si el propietario las configura. Los ID de publicidad y analítica se controlan mediante variables de entorno y no son necesarios para el funcionamiento básico del sitio.',
    contactTitle: 'Solicitudes de contacto y eliminación',
    contactBody:
      'Para solicitar corrección o eliminación de información de consulta, contacte a {email}. Podemos conservar información cuando sea necesario para registros comerciales, obligaciones legales o resolución de disputas.',
  },
  ar: {
    intro:
      'توضح سياسة الخصوصية هذه كيف تجمع Ruixing Metal Technology (Lianyungang) Co., Ltd. المعلومات المرسلة عبر هذا الموقع وتستخدمها. الموقع مخصص للاستفسارات التجارية حول منتجات الفولاذ المقاوم للصدأ.',
    companyTitle: 'معلومات الشركة',
    companyLabel: 'الشركة',
    addressLabel: 'العنوان',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'الهاتف',
    wechatLabel: 'WeChat',
    collectTitle: 'المعلومات التي نجمعها',
    collectBody:
      'يمكنك تصفح الموقع دون إرسال نموذج. إذا أرسلت استفسارا، فقد نجمع الاسم والبريد الإلكتروني ورقم الهاتف واسم الشركة والبلد ومتطلبات المنتج ومحتوى الرسالة ومعلومات تقنية مثل صفحة الوصول والمصدر ومعلمات UTM.',
    useTitle: 'كيف نستخدم المعلومات',
    useBody:
      'نستخدم معلومات الاستفسار للرد على أسئلة المنتجات وإعداد عروض الأسعار وتنسيق التفاصيل الفنية وتحسين أداء الموقع والاحتفاظ بسجلات الأعمال. لا نبيع معلومات الاستفسارات لأطراف ثالثة لأغراض التسويق الخاصة بهم.',
    cookiesTitle: 'ملفات تعريف الارتباط والتحليلات',
    cookiesBody:
      'قد يستخدم الموقع ملفات تعريف الارتباط وأدوات التحليل إذا قام مالك الموقع بتكوينها. يتم التحكم في معرفات الإعلان والتحليل من خلال متغيرات بيئة النشر، وليست مطلوبة للتشغيل الأساسي للموقع.',
    contactTitle: 'طلبات التواصل والحذف',
    contactBody:
      'لطلب تصحيح معلومات الاستفسار أو حذفها، تواصل عبر {email}. قد نحتفظ بالمعلومات عند الحاجة إلى سجلات أعمال مشروعة أو التزامات قانونية أو حل نزاعات.',
  },
};

const termsPageText = {
  title: 'Website Terms',
  intro:
    'These terms apply to use of the Ruixing Metal Technology (Lianyungang) Co., Ltd. website. The website provides business information and inquiry forms for stainless steel products.',
  productTitle: 'Product information',
  productBody:
    'Product descriptions, specifications and application notes are provided for general sourcing reference. Final supply details depend on written confirmation of grade, standard, dimensions, finish, tolerance, quantity, packing, inspection and destination.',
  quoteTitle: 'Quotations',
  quoteBody:
    'Stainless steel pricing changes with raw material markets and order requirements. Any quotation is valid only when issued in writing by an authorized representative and within the validity period stated in that quotation.',
  paymentTitle: 'No online payment collection',
  paymentBody:
    'This website does not process online payments and does not request card details. Commercial terms, payment method and shipping documents must be confirmed through direct business communication.',
  buyerTitle: 'Buyer responsibilities',
  buyerBody:
    'Buyers are responsible for providing accurate specifications and checking whether a product is suitable for their intended application, local standards and import requirements.',
  contactTitle: 'Contact',
  contactBody: 'For questions about these terms, contact {email} or {phone}.',
};

const localizedTermsPageText: Partial<Record<Locale, typeof termsPageText>> = {
  zh: {
    title: '网站条款',
    intro: '本条款适用于瑞兴金属科技（连云港）有限公司网站的使用。本网站提供不锈钢产品的业务信息和询盘表单。',
    productTitle: '产品信息',
    productBody:
      '产品描述、规格和应用说明仅供采购参考。最终供货细节以牌号、标准、尺寸、表面、公差、数量、包装、验货和目的地等书面确认为准。',
    quoteTitle: '报价',
    quoteBody:
      '不锈钢价格会随原料市场和订单要求变化。任何报价仅在授权代表以书面形式发出，并在报价注明的有效期内有效。',
    paymentTitle: '不收取在线付款',
    paymentBody:
      '本网站不处理在线付款，也不会索要银行卡信息。商业条款、付款方式和运输文件必须通过直接业务沟通确认。',
    buyerTitle: '买方责任',
    buyerBody:
      '买方应提供准确规格，并确认产品是否适合其目标用途、当地标准和进口要求。',
    contactTitle: '联系',
    contactBody: '如对本条款有疑问，请联系 {email} 或 {phone}。',
  },
  ru: {
    title: 'Условия использования сайта',
    intro:
      'Эти условия применяются к использованию сайта Ruixing Metal Technology (Lianyungang) Co., Ltd. Сайт предоставляет деловую информацию и формы запросов по изделиям из нержавеющей стали.',
    productTitle: 'Информация о продукции',
    productBody:
      'Описания, спецификации и области применения приведены для общего ориентира закупки. Окончательные условия поставки зависят от письменного подтверждения марки, стандарта, размеров, отделки, допусков, количества, упаковки, инспекции и пункта назначения.',
    quoteTitle: 'Коммерческие предложения',
    quoteBody:
      'Цена нержавеющей стали меняется в зависимости от сырьевых рынков и требований заказа. Любое предложение действительно только при письменной выдаче уполномоченным представителем и в течение указанного срока.',
    paymentTitle: 'Онлайн-платежи не принимаются',
    paymentBody:
      'Этот сайт не обрабатывает онлайн-платежи и не запрашивает данные карт. Коммерческие условия, способ оплаты и отгрузочные документы должны подтверждаться напрямую в деловой переписке.',
    buyerTitle: 'Ответственность покупателя',
    buyerBody:
      'Покупатель отвечает за предоставление точных спецификаций и проверку соответствия продукта назначению, местным стандартам и импортным требованиям.',
    contactTitle: 'Контакт',
    contactBody: 'По вопросам этих условий свяжитесь с {email} или {phone}.',
  },
  es: {
    title: 'Términos del sitio web',
    intro:
      'Estos términos se aplican al uso del sitio web de Ruixing Metal Technology (Lianyungang) Co., Ltd. El sitio proporciona información comercial y formularios de consulta para productos de acero inoxidable.',
    productTitle: 'Información del producto',
    productBody:
      'Las descripciones, especificaciones y notas de aplicación se proporcionan como referencia general de compra. Los detalles finales de suministro dependen de la confirmación escrita de grado, norma, dimensiones, acabado, tolerancia, cantidad, embalaje, inspección y destino.',
    quoteTitle: 'Cotizaciones',
    quoteBody:
      'El precio del acero inoxidable cambia según los mercados de materias primas y los requisitos del pedido. Toda cotización solo es válida si la emite por escrito un representante autorizado y dentro del periodo indicado.',
    paymentTitle: 'No se cobran pagos en línea',
    paymentBody:
      'Este sitio web no procesa pagos en línea ni solicita datos de tarjetas. Los términos comerciales, el método de pago y los documentos de envío deben confirmarse mediante comunicación comercial directa.',
    buyerTitle: 'Responsabilidades del comprador',
    buyerBody:
      'El comprador es responsable de proporcionar especificaciones precisas y verificar si el producto es adecuado para su aplicación, normas locales y requisitos de importación.',
    contactTitle: 'Contacto',
    contactBody: 'Para preguntas sobre estos términos, contacte a {email} o {phone}.',
  },
  ar: {
    title: 'شروط الموقع',
    intro:
      'تنطبق هذه الشروط على استخدام موقع Ruixing Metal Technology (Lianyungang) Co., Ltd. يوفر الموقع معلومات تجارية ونماذج استفسار لمنتجات الفولاذ المقاوم للصدأ.',
    productTitle: 'معلومات المنتج',
    productBody:
      'تقدم أوصاف المنتجات والمواصفات وملاحظات الاستخدام كمرجع عام للتوريد. تعتمد تفاصيل التوريد النهائية على تأكيد مكتوب للدرجة والمعيار والأبعاد والتشطيب والتفاوت والكمية والتغليف والفحص والوجهة.',
    quoteTitle: 'عروض الأسعار',
    quoteBody:
      'تتغير أسعار الفولاذ المقاوم للصدأ حسب أسواق المواد الخام ومتطلبات الطلب. لا يكون أي عرض سعر صالحا إلا إذا صدر كتابة من ممثل مخول وضمن مدة الصلاحية المذكورة فيه.',
    paymentTitle: 'لا يتم تحصيل مدفوعات عبر الإنترنت',
    paymentBody:
      'لا يعالج هذا الموقع المدفوعات عبر الإنترنت ولا يطلب بيانات البطاقات. يجب تأكيد الشروط التجارية وطريقة الدفع ومستندات الشحن من خلال التواصل التجاري المباشر.',
    buyerTitle: 'مسؤوليات المشتري',
    buyerBody:
      'يتحمل المشتري مسؤولية تقديم مواصفات دقيقة والتحقق من ملاءمة المنتج للتطبيق المقصود والمعايير المحلية ومتطلبات الاستيراد.',
    contactTitle: 'اتصال',
    contactBody: 'للاستفسار عن هذه الشروط، تواصل عبر {email} أو {phone}.',
  },
};

const productDetailText = {
  quoteBasis: 'Quote basis',
  confirmedBySpecifications: 'Confirmed by specifications',
  priceNote:
    'Stainless steel prices change with grade, market conditions, dimensions, quantity, packing and destination. We provide written quotations after reviewing the requested specification.',
};

const localizedProductDetailText: Partial<Record<Locale, typeof productDetailText>> = {
  zh: {
    quoteBasis: '报价依据',
    confirmedBySpecifications: '按规格确认',
    priceNote: '不锈钢价格会随牌号、市场行情、尺寸、数量、包装和目的地变化。我们会在审核需求规格后提供书面报价。',
  },
  ru: {
    quoteBasis: 'Основа расчета',
    confirmedBySpecifications: 'Подтверждается по спецификации',
    priceNote:
      'Цена нержавеющей стали зависит от марки, рынка, размеров, количества, упаковки и пункта назначения. Мы предоставляем письменную цену после проверки спецификации.',
  },
  es: {
    quoteBasis: 'Base de cotización',
    confirmedBySpecifications: 'Confirmado por especificaciones',
    priceNote:
      'El precio del acero inoxidable cambia según grado, mercado, dimensiones, cantidad, embalaje y destino. Enviamos una cotización escrita después de revisar la especificación.',
  },
  ar: {
    quoteBasis: 'أساس عرض السعر',
    confirmedBySpecifications: 'يتم التأكيد حسب المواصفات',
    priceNote:
      'تتغير أسعار الفولاذ المقاوم للصدأ حسب الدرجة وظروف السوق والأبعاد والكمية والتغليف والوجهة. نقدم عرضا كتابيا بعد مراجعة المواصفات المطلوبة.',
  },
};

export const getLocalizedHomeContent = (locale: Locale) => localizedHomeContent[locale] || homeContent;
export const getLocalizedAboutContent = (locale: Locale) => localizedAboutContent[locale] || aboutContent;
export const getLocalizedContactContent = (locale: Locale) => localizedContactContent[locale] || contactContent;
export const getLocalizedPolicyContent = (locale: Locale) =>
  localizedPolicyContent[locale] || policyContent;
export const getLocalizedPrivacyPageText = (locale: Locale) =>
  localizedPrivacyPageText[locale] || privacyPageText;
export const getLocalizedTermsPageText = (locale: Locale) =>
  localizedTermsPageText[locale] || termsPageText;
export const getLocalizedProductDetailText = (locale: Locale) =>
  localizedProductDetailText[locale] || productDetailText;
