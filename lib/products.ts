import type { Product, ProductDetail } from '../types';
import { getTranslations, type Locale } from './i18n';

export type LocalizedProduct = Product & {
  slug: string;
  categoryLabel: string;
  detail: ProductDetail;
  quoteBasis: string[];
};

const PRODUCT_CATALOG: Array<LocalizedProduct & { translationId: string }> = [
  {
    id: 'sheet-304',
    translationId: '1',
    slug: '304-304l-stainless-steel-sheet',
    name: '304/304L Stainless Steel Sheet',
    category: 'sheet',
    categoryLabel: 'Sheet',
    image: '/image/stainless_plate.jpg',
    description:
      'Austenitic stainless sheet for fabrication, kitchen equipment, tanks, architectural panels and general industrial components.',
    specs: ['Grade: 304 / 304L', 'Thickness: 0.3 mm - 120 mm', 'Width: 1000 mm - 2000 mm', 'Finish: 2B, BA, No.4, HL, mirror'],
    quoteBasis: ['Grade and standard', 'Thickness, width and length', 'Surface finish and film requirement', 'Quantity and destination port'],
    detail: {
      overview: [
        '304/304L stainless steel sheet is a practical choice when a project needs corrosion resistance, formability and a clean surface at a balanced cost.',
        'Ruixing supplies standard sheets and cut-to-length material for buyers who need clear specifications, export packing and mill documentation before shipment.',
      ],
      highlights: [
        'Suitable for bending, cutting, stamping and welded fabrication',
        '304L option helps reduce sensitization risk in welded assemblies',
        'Surface protection and finish confirmation available before shipment',
        'Mill test certificate can be supplied with the shipment documents',
      ],
      applications: ['Kitchen equipment', 'Architectural trim and wall panels', 'Cabinets and tanks', 'Laser cutting and sheet metal fabrication'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', 'Material certificate and packing list available'],
      packaging: ['PVC or laser film on request', 'Wooden pallet and moisture barrier paper', 'Edge protection and reinforced export strapping'],
      faq: [
        {
          question: 'How is a sheet quotation prepared?',
          answer: 'We confirm grade, thickness, width, length, finish, quantity, packing method and destination before sending a formal quotation.',
        },
        {
          question: 'Can sheets be supplied in custom sizes?',
          answer: 'Yes. Cut-to-length and slitting support can be arranged after the size list and tolerance requirements are confirmed.',
        },
      ],
    },
  },
  {
    id: 'coil-316',
    translationId: '2',
    slug: '316-316l-stainless-steel-coil',
    name: '316/316L Stainless Steel Coil',
    category: 'coil',
    categoryLabel: 'Coil',
    image: '/image/stainless_coil.jpg',
    description:
      'Molybdenum-bearing coil for chloride exposure, coastal environments, sanitary equipment and higher corrosion-resistance applications.',
    specs: ['Grade: 316 / 316L', 'Thickness: 0.3 mm - 16 mm', 'Width: 1000 mm - 2000 mm', 'Coil weight: 3 MT - 25 MT'],
    quoteBasis: ['316 or 316L requirement', 'Coil ID and target weight', 'Width tolerance and finish', 'Inspection and document requirements'],
    detail: {
      overview: [
        '316/316L stainless steel coil is used when 304 is not enough for chloride, cleaning chemical or coastal exposure.',
        'The coil can be supplied as master coil or slit coil according to downstream processing requirements.',
      ],
      highlights: [
        'Improved pitting resistance compared with 304 stainless steel',
        'Suitable for slitting, roll forming and precision fabrication',
        '316L supports welded applications where lower carbon is required',
        'Packing can be arranged eye-to-sky or eye-to-wall',
      ],
      applications: ['Marine-adjacent components', 'Food processing equipment', 'Chemical handling systems', 'Sanitary and pharmaceutical fabrication'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', 'PMI or third-party inspection can be coordinated'],
      packaging: ['Waterproof wrapping', 'Wooden skids and steel strapping', 'Edge protection for export transport'],
      faq: [
        {
          question: 'When should buyers choose 316L instead of 304?',
          answer: '316L is normally selected for salt spray, chloride exposure, stronger cleaning chemicals or applications that require welded corrosion control.',
        },
        {
          question: 'Can Ruixing supply slit coils?',
          answer: 'Yes. Slitting can be arranged after width tolerance, burr requirements and coil ID are confirmed.',
        },
      ],
    },
  },
  {
    id: 'pipe-round',
    translationId: '3',
    slug: '201-304-stainless-steel-round-pipe',
    name: '201/304 Stainless Steel Round Pipe',
    category: 'pipe',
    categoryLabel: 'Pipe',
    image: '/image/stainless_pipe.jpg',
    description:
      'Round stainless pipe for handrails, furniture, light structures, decorative fabrication and general workshop use.',
    specs: ['Grade: 201 / 304', 'Wall thickness: 0.5 mm - 6.0 mm', 'Diameter: 18 mm - 325 mm', 'Length: 3 m - 12 m'],
    quoteBasis: ['Grade selection', 'Outside diameter and wall thickness', 'Length and finish', 'Bundle packing and destination'],
    detail: {
      overview: [
        '201/304 stainless round pipe gives buyers a choice between cost-controlled decorative use and stronger corrosion resistance.',
        'The product is commonly used in visible metalwork where surface finish, straightness and packaging protection matter.',
      ],
      highlights: [
        '201 for mild indoor environments and cost-sensitive projects',
        '304 for humid, outdoor or higher-end applications',
        'Polished and brushed decorative finishes can be discussed',
        'Bundle marking supports receiving and inventory control',
      ],
      applications: ['Handrails and balustrades', 'Furniture frames', 'Display fixtures', 'Light structural fabrication'],
      standards: ['ASTM A554 decorative tube routes', 'ASTM A312 / A778 by request', 'Tolerance confirmation before production'],
      packaging: ['Bundle packing with woven bags or sleeves', 'End protection on request', 'Container loading plan based on length and bundle count'],
      faq: [
        {
          question: 'Should I choose 201 or 304 round pipe?',
          answer: '201 is used when budget is the priority and the environment is mild. 304 is better for humidity, outdoor exposure and higher durability expectations.',
        },
        {
          question: 'Can polished pipe be supplied?',
          answer: 'Yes. Finish options can be discussed based on target appearance, market requirement and handling protection.',
        },
      ],
    },
  },
  {
    id: 'pipe-square',
    translationId: '4',
    slug: '201-304-stainless-steel-square-pipe',
    name: '201/304 Stainless Steel Square Pipe',
    category: 'pipe',
    categoryLabel: 'Pipe',
    image: '/image/stainless_cube_pipe.jpg',
    description:
      'Square stainless tube for frames, railings, furniture, partitions and architectural metalwork.',
    specs: ['Grade: 201 / 304', 'Wall thickness: 0.5 mm - 6.0 mm', 'Size: 8 x 8 mm - 150 x 150 mm', 'Length: 3 m - 12 m'],
    quoteBasis: ['Grade and tube size', 'Wall thickness and length', 'Finish and tolerance', 'Mixed-size loading needs'],
    detail: {
      overview: [
        'Square stainless pipe is selected for clean lines, easy fabrication and a stable appearance in commercial or residential projects.',
        'Ruixing can discuss mixed-size loading and finish protection based on the final application.',
      ],
      highlights: [
        'Square profile for modern architectural and furniture designs',
        'Good welding and fabrication performance for custom frames',
        '201 and 304 choices for different budget and durability targets',
        'Protective sleeve or film options for appearance-focused work',
      ],
      applications: ['Furniture frames', 'Door and partition systems', 'Commercial decoration', 'Guardrails and support frames'],
      standards: ['ASTM A554', 'EN 10296 equivalent routes by request', 'Factory tolerance control for width, wall thickness and straightness'],
      packaging: ['Bundle packing with identity tags', 'End caps on request', 'Wooden crate support for high-finish export orders'],
      faq: [
        {
          question: 'Can square pipe be used for decorative applications?',
          answer: 'Yes. It is common for decorative and architectural work because the profile is clean and can be polished or brushed.',
        },
        {
          question: 'Can several sizes ship in one container?',
          answer: 'Yes. We can discuss mixed loading after size, quantity, bundle count and finish protection are confirmed.',
        },
      ],
    },
  },
  {
    id: 'coil-304',
    translationId: '5',
    slug: '304-304l-stainless-steel-coil',
    name: '304/304L Stainless Steel Coil',
    category: 'coil',
    categoryLabel: 'Coil',
    image: '/image/cold_roll.jpg',
    description:
      'General-purpose stainless coil for service centers, appliance parts, roll forming, panels and industrial fabrication.',
    specs: ['Grade: 304 / 304L', 'Thickness: 0.5 mm - 6.0 mm', 'Width: 1000 mm - 2000 mm', 'Finish: 2B, BA, No.4, HL'],
    quoteBasis: ['Grade and finish', 'Thickness and width', 'Coil ID and weight', 'Slitting or master coil requirement'],
    detail: {
      overview: [
        '304/304L stainless coil is a versatile input for service centers and manufacturers that need reliable corrosion resistance and formability.',
        'Supply can be matched to downstream processing requirements such as slitting, stamping, bending and panel production.',
      ],
      highlights: [
        'Suitable for repeated industrial procurement',
        '2B and BA finishes available by requirement',
        'Slitting support can be arranged',
        '304L option for welded downstream processing',
      ],
      applications: ['Kitchenware and appliances', 'Elevator and panel fabrication', 'Industrial stamping', 'Service center stock'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', 'Coil ID, weight and width confirmed before supply'],
      packaging: ['Standard export seaworthy packing', 'Wooden pallet or skid support', 'Moisture-proof paper, steel straps and edge guards'],
      faq: [
        {
          question: 'Can Ruixing supply narrow slit coils?',
          answer: 'Yes. Slit coils can be arranged after width, tolerance, burr and recoiling requirements are provided.',
        },
        {
          question: 'What finish is common for 304 coil?',
          answer: '2B is common for industrial processing. BA, brushed and polished options are used when appearance matters.',
        },
      ],
    },
  },
  {
    id: 'pipe-seamless',
    translationId: '6',
    slug: 'seamless-stainless-steel-pipe',
    name: 'Seamless Stainless Steel Pipe',
    category: 'pipe',
    categoryLabel: 'Pipe',
    image: '/image/Seamless_pipe.jpg',
    description:
      'Seamless stainless pipe for pressure service, heat exchange, process lines and demanding industrial environments.',
    specs: ['Grade: 304 / 316L and project grades', 'Wall thickness: 0.5 mm - 6.0 mm', 'Diameter: 18 mm - 325 mm', 'Length: 3 m - 12 m'],
    quoteBasis: ['Grade and schedule', 'OD, wall thickness and length', 'Inspection level', 'Document and packing requirements'],
    detail: {
      overview: [
        'Seamless stainless steel pipe is used for applications where pressure, temperature or process conditions require stronger pipe integrity.',
        'Project quotations are prepared after the grade, schedule, inspection level and documentation requirements are reviewed.',
      ],
      highlights: [
        'No weld seam for demanding service conditions',
        'Supports industrial piping, heat exchange and process lines',
        'Inspection and traceability can be matched to project scope',
        'Third-party inspection can be coordinated when required',
      ],
      applications: ['Petrochemical and process lines', 'Boilers and heat exchangers', 'Pressure systems', 'Industrial engineering projects'],
      standards: ['ASTM A312 / A213 / A269 depending on use', 'EN 10216 equivalent routes available', 'Hydrotest, PMI and inspection support by request'],
      packaging: ['End caps and bundle protection', 'Wooden cases depending on size and route', 'Heat number and size marking for traceability'],
      faq: [
        {
          question: 'When is seamless pipe preferred?',
          answer: 'It is generally preferred for higher pressure, higher temperature or more critical engineering service conditions.',
        },
        {
          question: 'Can inspection documents be supplied?',
          answer: 'Yes. MTC, inspection reports, PMI and third-party witness arrangements can be discussed according to the project scope.',
        },
      ],
    },
  },
];

const zhProductDetails: Record<string, Pick<LocalizedProduct, 'quoteBasis' | 'detail'>> = {
  'sheet-304': {
    quoteBasis: ['牌号与执行标准', '厚度、宽度和长度', '表面处理和贴膜要求', '数量和目的港'],
    detail: {
      overview: [
        '304/304L 不锈钢板适合需要耐腐蚀、易成形和表面整洁的项目，综合成本较为均衡。',
        '瑞兴可供应标准板和定尺开平材料，便于采购方在出货前确认规格、出口包装和材质文件。',
      ],
      highlights: [
        '适用于折弯、切割、冲压和焊接加工',
        '304L 可降低焊接结构中的敏化风险',
        '出货前可确认表面保护和表面状态',
        '可随货提供材质证明书',
      ],
      applications: ['厨房设备', '建筑装饰板和墙面板', '柜体和储罐', '激光切割和钣金加工'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', '可提供材质证明和装箱单'],
      packaging: ['可按需贴 PVC 膜或激光膜', '木托盘和防潮纸包装', '边部保护和加强出口打包带'],
      faq: [
        {
          question: '不锈钢板如何准备报价？',
          answer: '我们会先确认牌号、厚度、宽度、长度、表面、数量、包装方式和目的地，再发送正式书面报价。',
        },
        {
          question: '可以按定制尺寸供货吗？',
          answer: '可以。确认尺寸清单和公差要求后，可安排开平定尺和分条支持。',
        },
      ],
    },
  },
  'coil-316': {
    quoteBasis: ['316 或 316L 要求', '卷内径和目标卷重', '宽度公差和表面', '验货和文件要求'],
    detail: {
      overview: [
        '316/316L 不锈钢卷适用于 304 难以满足的氯离子、清洁化学品或沿海环境。',
        '可根据下游加工需求供应母卷或分条卷。',
      ],
      highlights: [
        '相较 304 具有更好的抗点蚀能力',
        '适合分条、辊压成形和精密加工',
        '316L 适用于对低碳焊接有要求的场景',
        '可按立式或卧式卷包装安排',
      ],
      applications: ['近海环境部件', '食品加工设备', '化工输送系统', '卫生级和制药设备加工'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', '可协调 PMI 或第三方验货'],
      packaging: ['防水包裹', '木托和钢带固定', '出口运输边部保护'],
      faq: [
        {
          question: '什么时候应该选择 316L 而不是 304？',
          answer: '盐雾、氯离子、更强清洁剂或焊接后耐腐蚀控制要求较高时，通常会选择 316L。',
        },
        {
          question: '瑞兴可以供应分条卷吗？',
          answer: '可以。确认宽度公差、毛刺要求和卷内径后，可安排分条。',
        },
      ],
    },
  },
  'pipe-round': {
    quoteBasis: ['牌号选择', '外径和壁厚', '长度和表面', '打包方式和目的地'],
    detail: {
      overview: [
        '201/304 不锈钢圆管可在成本控制和更高耐腐蚀需求之间灵活选择。',
        '该产品常用于外观可见的金属制品，对表面、直线度和包装保护要求较高。',
      ],
      highlights: [
        '201 适合温和室内环境和成本敏感项目',
        '304 适合潮湿、户外或更高端应用',
        '可沟通抛光、拉丝等装饰表面',
        '捆包标识便于收货和库存管理',
      ],
      applications: ['扶手和栏杆', '家具框架', '展示架', '轻型结构加工'],
      standards: ['ASTM A554 装饰管路线', '可按需讨论 ASTM A312 / A778', '生产前确认公差要求'],
      packaging: ['编织袋或保护套捆包', '可按需加端部保护', '根据长度和捆数规划装柜'],
      faq: [
        {
          question: '圆管应该选 201 还是 304？',
          answer: '预算优先且环境温和时可选 201；潮湿、户外或耐用性要求更高时建议选 304。',
        },
        {
          question: '可以供应抛光管吗？',
          answer: '可以。表面选项可根据目标外观、市场要求和搬运保护来确认。',
        },
      ],
    },
  },
  'pipe-square': {
    quoteBasis: ['牌号和管材尺寸', '壁厚和长度', '表面和公差', '混规格装柜需求'],
    detail: {
      overview: [
        '不锈钢方管线条整洁、易于加工，适合商业和住宅项目中的框架与装饰用途。',
        '瑞兴可根据最终应用沟通混规格装柜和表面保护方案。',
      ],
      highlights: [
        '方形截面适合现代建筑和家具设计',
        '焊接和加工性能适合定制框架',
        '201 和 304 可对应不同预算和耐用性目标',
        '外观型订单可讨论保护套或贴膜方案',
      ],
      applications: ['家具框架', '门窗和隔断系统', '商业装饰', '护栏和支撑框架'],
      standards: ['ASTM A554', '可按需讨论 EN 10296 等路线', '工厂控制宽度、壁厚和直线度公差'],
      packaging: ['带标识捆包', '可按需加端盖', '高表面要求出口订单可讨论木箱支持'],
      faq: [
        {
          question: '方管可以用于装饰场景吗？',
          answer: '可以。方管线条干净，常用于装饰和建筑金属工程，也可做抛光或拉丝表面。',
        },
        {
          question: '多个尺寸可以同柜发货吗？',
          answer: '可以。确认尺寸、数量、捆数和表面保护后，可沟通混装方案。',
        },
      ],
    },
  },
  'coil-304': {
    quoteBasis: ['牌号和表面', '厚度和宽度', '卷内径和卷重', '母卷或分条需求'],
    detail: {
      overview: [
        '304/304L 不锈钢卷是服务中心和制造企业常用的通用材料，兼具耐腐蚀性和成形性。',
        '可根据分条、冲压、折弯和面板生产等下游加工需求匹配供货。',
      ],
      highlights: [
        '适合重复性工业采购',
        '可按需供应 2B 和 BA 表面',
        '可协调分条加工支持',
        '304L 适合后续焊接加工需求',
      ],
      applications: ['厨具和家电', '电梯和面板加工', '工业冲压', '服务中心备货'],
      standards: ['ASTM A240 / A480', 'EN 10088', 'JIS G4305', '供货前确认卷内径、卷重和宽度'],
      packaging: ['标准出口海运包装', '木托或木架支持', '防潮纸、钢带和护角'],
      faq: [
        {
          question: '瑞兴可以供应窄分条卷吗？',
          answer: '可以。提供宽度、公差、毛刺和复卷要求后，可安排分条卷。',
        },
        {
          question: '304 卷常见表面是什么？',
          answer: '2B 常用于工业加工；BA、拉丝和抛光表面适合对外观有要求的场景。',
        },
      ],
    },
  },
  'pipe-seamless': {
    quoteBasis: ['牌号和管 Schedule', '外径、壁厚和长度', '验货等级', '文件和包装要求'],
    detail: {
      overview: [
        '不锈钢无缝管适用于压力、温度或工况对管材完整性要求更高的项目。',
        '项目报价会在确认牌号、壁厚等级、验货等级和文件要求后准备。',
      ],
      highlights: [
        '无焊缝结构适合要求更高的工况',
        '支持工业管线、换热和工艺管道用途',
        '可按项目范围匹配检验和追溯要求',
        '需要时可协调第三方验货',
      ],
      applications: ['石化和工艺管线', '锅炉和换热器', '压力系统', '工业工程项目'],
      standards: ['根据用途对应 ASTM A312 / A213 / A269', '可讨论 EN 10216 等路线', '可按需支持水压、PMI 和验货'],
      packaging: ['端帽和捆包保护', '根据尺寸和运输路线使用木箱', '炉号和尺寸标识便于追溯'],
      faq: [
        {
          question: '什么时候更适合选择无缝管？',
          answer: '较高压力、较高温度或更关键工程工况下，通常更适合选择无缝管。',
        },
        {
          question: '可以提供检验文件吗？',
          answer: '可以。MTC、检验报告、PMI 和第三方见证安排可按项目范围沟通。',
        },
      ],
    },
  },
};

export const getAllProductSlugs = () => PRODUCT_CATALOG.map((product) => product.slug);

export const getLocalizedProducts = (locale: Locale): LocalizedProduct[] => {
  const t = getTranslations(locale);

  return PRODUCT_CATALOG.map(({ translationId, ...product }) => {
    const translated = t.products.items.find((item) => item.id === translationId);

    return {
      ...product,
      name: translated?.name || product.name,
      description: translated?.description || product.description,
      specs: translated?.specs ? [...translated.specs] : product.specs,
      quoteBasis: locale === 'zh' ? zhProductDetails[product.id]?.quoteBasis || product.quoteBasis : product.quoteBasis,
      detail: locale === 'zh' ? zhProductDetails[product.id]?.detail || product.detail : product.detail,
      categoryLabel: t.products.categories[product.category] || product.categoryLabel,
    };
  });
};

export const getLocalizedProductBySlug = (locale: Locale, slug: string) =>
  getLocalizedProducts(locale).find((product) => product.slug === slug) || null;
