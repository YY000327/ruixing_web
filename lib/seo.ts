import { defaultLocale, locales, type Locale } from './i18n';

const DEFAULT_SITE_URL = 'https://www.ruixingstainless.tech';

const ensureProtocol = (value: string) =>
  value.startsWith('http://') || value.startsWith('https://') ? value : `https://${value}`;

const normalizeSiteUrl = (value: string) => ensureProtocol(value.trim()).replace(/\/+$/, '');

const isLocalSiteUrl = (value: string) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(value);

const resolveSiteUrl = () => {
  const rawSiteUrl =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    DEFAULT_SITE_URL;
  const normalized = normalizeSiteUrl(rawSiteUrl);

  if (process.env.NODE_ENV === 'production' && isLocalSiteUrl(normalized)) {
    return DEFAULT_SITE_URL;
  }

  return normalized;
};

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = 'Ruixing Metal Technology (Lianyungang) Co., Ltd.';
export const BRAND_NAME = 'Ruixing Stainless';
export const COMPANY_EMAIL = 'liyang@ruixingstainless.cn';
export const COMPANY_PHONE = '+852 9145 9132';
export const COMPANY_WECHAT = 'RuiXingLY';
export const COMPANY_SAME_AS: string[] = [];
export const COMPANY_ADDRESS = {
  streetAddress: 'No. 8 Jinshan Road, Jiangning Industrial Park, Zhongyun Subdistrict',
  addressLocality: 'Lianyungang',
  addressRegion: 'Jiangsu',
  addressCountry: 'CN',
} as const;
export const COMPANY_ADDRESS_LINES = [
  'No. 8 Jinshan Road, Jiangning Industrial Park,',
  'Zhongyun Subdistrict, Lianyun District,',
  'Lianyungang, Jiangsu, China',
] as const;
export const COMPANY_REGISTERED_ADDRESS =
  'No. 8 Jinshan Road, Jiangning Industrial Park, Zhongyun Subdistrict, Lianyun District, Lianyungang, Jiangsu, China';

export const toAbsoluteUrl = (path: string) =>
  path.startsWith('http://') || path.startsWith('https://')
    ? path
    : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

type SeoPage = 'home' | 'products' | 'blog' | 'about' | 'contact' | 'vr' | 'privacy' | 'terms';

const localeMap: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ru: 'ru_RU',
  es: 'es_ES',
  ar: 'ar_SA',
};

const pageSeo: Record<Locale, Record<SeoPage, { title: string; description: string; keywords?: string[] }>> = {
  en: {
    home: {
      title: 'Stainless Steel Sheets, Coils and Pipes | Ruixing Metal Technology (Lianyungang)',
      description:
        'Ruixing Metal Technology (Lianyungang) Co., Ltd. supplies stainless steel sheets, coils and pipes with specification review, export packing, documentation support and transparent company information.',
      keywords: [
        'stainless steel supplier',
        'stainless steel sheet',
        'stainless steel coil',
        'stainless steel pipe',
        'China stainless steel manufacturer',
      ],
    },
    products: {
      title: 'Stainless Steel Product Catalog | Sheets, Coils and Pipes',
      description:
        'Review stainless steel sheets, coils, welded pipes, square tubes and seamless pipes. Quotations are prepared after grade, size, finish, quantity and destination are confirmed.',
      keywords: ['304 stainless steel sheet', '316L stainless steel coil', 'stainless steel pipe supplier'],
    },
    blog: {
      title: 'Stainless Steel Articles | Material Selection and Export Notes',
      description:
        'Practical articles on stainless steel grades, finishing, processing, packing and export sourcing for industrial buyers.',
      keywords: ['stainless steel guide', '304 vs 316L', 'stainless steel export packing'],
    },
    about: {
      title: 'About Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description:
        'Company identity, registered address, business scope and operating process for Ruixing Metal Technology (Lianyungang) Co., Ltd. and the Ruixing Stainless export brand.',
      keywords: ['Ruixing Metal Technology Lianyungang', 'Ruixing Stainless', 'stainless steel company China'],
    },
    contact: {
      title: 'Contact Ruixing | Stainless Steel Specification Review and Quotes',
      description:
        'Contact Ruixing Metal Technology (Lianyungang) Co., Ltd. for stainless steel specifications, quotation requests, export documentation and factory visit coordination.',
      keywords: ['contact stainless steel supplier', 'stainless steel quotation', 'Ruixing contact'],
    },
    vr: {
      title: 'Factory Tour | Ruixing Stainless Production Overview',
      description:
        'View Ruixing production and processing facilities for stainless steel sheet, coil and pipe supply.',
      keywords: ['stainless steel factory tour', 'steel processing line'],
    },
    privacy: {
      title: 'Privacy Policy | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description:
        'Privacy policy for the Ruixing website, including inquiry data collection, cookies, storage and contact rights.',
    },
    terms: {
      title: 'Website Terms | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description:
        'Terms for using the Ruixing website, including quotation scope, product information, trade terms and user responsibilities.',
    },
  },
  zh: {
    home: {
      title: '不锈钢板、卷、管供应 | 瑞兴金属科技（连云港）',
      description:
        '瑞兴金属科技（连云港）有限公司供应不锈钢板材、卷材和管材，支持规格审核、出口包装、文件配套和清晰的公司信息。',
      keywords: ['不锈钢供应商', '不锈钢板', '不锈钢卷', '不锈钢管', '中国不锈钢厂家'],
    },
    products: {
      title: '不锈钢产品目录 | 板材、卷材和管材',
      description:
        '查看不锈钢板材、卷材、焊管、方管和无缝管。确认牌号、尺寸、表面、数量和目的地后提供书面报价。',
      keywords: ['304 不锈钢板', '316L 不锈钢卷', '不锈钢管供应商'],
    },
    blog: {
      title: '不锈钢文章 | 选材、加工与出口说明',
      description: '面向工业采购的不锈钢牌号、表面、加工、包装和出口采购实用文章。',
      keywords: ['不锈钢知识', '304 和 316L', '不锈钢出口包装'],
    },
    about: {
      title: '关于瑞兴金属科技（连云港）有限公司',
      description: '瑞兴金属科技（连云港）有限公司和 Ruixing Stainless 出口品牌的公司身份、注册地址、业务范围和运营流程。',
      keywords: ['瑞兴金属科技（连云港）', 'Ruixing Stainless', '中国不锈钢公司'],
    },
    contact: {
      title: '联系瑞兴 | 不锈钢规格审核与报价',
      description: '联系瑞兴金属科技（连云港）有限公司，沟通不锈钢规格、报价需求、出口文件和工厂参观安排。',
      keywords: ['联系不锈钢供应商', '不锈钢报价', '瑞兴联系方式'],
    },
    vr: {
      title: '工厂全景 | 瑞兴不锈钢生产概览',
      description: '查看瑞兴不锈钢板材、卷材和管材供应相关的生产与加工现场。',
      keywords: ['不锈钢工厂全景', '钢材加工线'],
    },
    privacy: {
      title: '隐私政策 | 瑞兴金属科技（连云港）有限公司',
      description: '瑞兴网站隐私政策，包括询盘数据收集、Cookie、存储和联系权利。',
    },
    terms: {
      title: '网站条款 | 瑞兴金属科技（连云港）有限公司',
      description: '瑞兴网站使用条款，包括报价范围、产品信息、贸易条款和用户责任。',
    },
  },
  ru: {
    home: {
      title: 'Листы, рулоны и трубы из нержавеющей стали | Ruixing Metal Technology (Lianyungang)',
      description:
        'Ruixing Metal Technology (Lianyungang) Co., Ltd. поставляет листы, рулоны и трубы из нержавеющей стали с проверкой спецификаций, экспортной упаковкой и документацией.',
      keywords: ['поставщик нержавеющей стали', 'лист нержавеющей стали', 'рулон нержавеющей стали', 'труба нержавеющей стали'],
    },
    products: {
      title: 'Каталог продукции из нержавеющей стали | Листы, рулоны и трубы',
      description:
        'Просмотрите листы, рулоны, сварные трубы, квадратные трубы и бесшовные трубы. Расчет выполняется после подтверждения спецификации.',
      keywords: ['304 лист нержавеющей стали', '316L рулон нержавеющей стали', 'поставщик труб'],
    },
    blog: {
      title: 'Статьи о нержавеющей стали | Выбор материалов и экспорт',
      description: 'Практические статьи о марках, отделке, обработке, упаковке и экспортных закупках нержавеющей стали.',
      keywords: ['нержавеющая сталь', '304 и 316L', 'экспортная упаковка'],
    },
    about: {
      title: 'О компании Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Данные компании, зарегистрированный адрес, сфера деятельности и процесс работы бренда Ruixing Stainless.',
      keywords: ['Ruixing Metal Technology Lianyungang', 'Ruixing Stainless', 'компания нержавеющей стали Китай'],
    },
    contact: {
      title: 'Связаться с Ruixing | Спецификации и коммерческие предложения',
      description: 'Свяжитесь с Ruixing Metal Technology (Lianyungang) Co., Ltd. по вопросам спецификаций, цен, экспортных документов и посещения завода.',
      keywords: ['контакт поставщика стали', 'цена нержавеющей стали', 'контакты Ruixing'],
    },
    vr: {
      title: 'Тур по заводу | Производство Ruixing Stainless',
      description: 'Посмотрите производство и обработку Ruixing для поставок листов, рулонов и труб из нержавеющей стали.',
      keywords: ['тур по заводу нержавеющей стали', 'линия обработки стали'],
    },
    privacy: {
      title: 'Политика конфиденциальности | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Политика конфиденциальности сайта Ruixing: данные запросов, cookie, хранение и права на обращение.',
    },
    terms: {
      title: 'Условия сайта | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Условия использования сайта Ruixing, включая предложения, информацию о продукции, торговые условия и обязанности пользователя.',
    },
  },
  es: {
    home: {
      title: 'Láminas, bobinas y tubos de acero inoxidable | Ruixing Metal Technology (Lianyungang)',
      description:
        'Ruixing Metal Technology (Lianyungang) Co., Ltd. suministra láminas, bobinas y tubos de acero inoxidable con revisión de especificaciones, embalaje de exportación y documentación.',
      keywords: ['proveedor de acero inoxidable', 'lámina de acero inoxidable', 'bobina de acero inoxidable', 'tubo de acero inoxidable'],
    },
    products: {
      title: 'Catálogo de productos de acero inoxidable | Láminas, bobinas y tubos',
      description:
        'Revise láminas, bobinas, tubos soldados, tubos cuadrados y tubos sin costura. Cotizamos tras confirmar especificación y destino.',
      keywords: ['lámina inoxidable 304', 'bobina inoxidable 316L', 'proveedor de tubos inoxidables'],
    },
    blog: {
      title: 'Artículos de acero inoxidable | Selección y exportación',
      description: 'Artículos prácticos sobre grados, acabados, procesamiento, embalaje y compras de exportación de acero inoxidable.',
      keywords: ['guía acero inoxidable', '304 vs 316L', 'embalaje de exportación'],
    },
    about: {
      title: 'Acerca de Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Identidad de la empresa, dirección registrada, alcance comercial y proceso operativo de la marca Ruixing Stainless.',
      keywords: ['Ruixing Metal Technology Lianyungang', 'Ruixing Stainless', 'empresa de acero inoxidable China'],
    },
    contact: {
      title: 'Contacto Ruixing | Revisión de especificaciones y cotizaciones',
      description: 'Contacte a Ruixing Metal Technology (Lianyungang) Co., Ltd. para especificaciones, cotizaciones, documentación de exportación y visitas a fábrica.',
      keywords: ['contacto proveedor acero inoxidable', 'cotización acero inoxidable', 'contacto Ruixing'],
    },
    vr: {
      title: 'Tour de fábrica | Producción de Ruixing Stainless',
      description: 'Vea las instalaciones de producción y procesamiento de Ruixing para láminas, bobinas y tubos de acero inoxidable.',
      keywords: ['tour fábrica acero inoxidable', 'línea de procesamiento de acero'],
    },
    privacy: {
      title: 'Política de privacidad | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Política de privacidad del sitio Ruixing, incluida la recopilación de consultas, cookies, almacenamiento y derechos de contacto.',
    },
    terms: {
      title: 'Términos del sitio web | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'Términos de uso del sitio Ruixing, incluida la información de productos, cotizaciones, términos comerciales y responsabilidades.',
    },
  },
  ar: {
    home: {
      title: 'ألواح ولفائف وأنابيب الفولاذ المقاوم للصدأ | Ruixing Metal Technology (Lianyungang)',
      description:
        'توفر Ruixing Metal Technology (Lianyungang) Co., Ltd. ألواحا ولفائف وأنابيب من الفولاذ المقاوم للصدأ مع مراجعة المواصفات وتغليف التصدير والوثائق.',
      keywords: ['مورد فولاذ مقاوم للصدأ', 'ألواح ستانلس ستيل', 'لفائف ستانلس ستيل', 'أنابيب ستانلس ستيل'],
    },
    products: {
      title: 'كتالوج منتجات الفولاذ المقاوم للصدأ | ألواح ولفائف وأنابيب',
      description:
        'راجع ألواحا ولفائف وأنابيب ملحومة وأنابيب مربعة وأنابيب غير ملحومة. يتم إعداد السعر بعد تأكيد المواصفات والوجهة.',
      keywords: ['ألواح 304 ستانلس', 'لفائف 316L ستانلس', 'مورد أنابيب ستانلس'],
    },
    blog: {
      title: 'مقالات الفولاذ المقاوم للصدأ | اختيار المواد والتصدير',
      description: 'مقالات عملية عن الدرجات والتشطيبات والمعالجة والتغليف وتوريد الفولاذ المقاوم للصدأ للتصدير.',
      keywords: ['دليل ستانلس ستيل', '304 و 316L', 'تغليف التصدير'],
    },
    about: {
      title: 'حول Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'هوية الشركة والعنوان المسجل ونطاق العمل وعملية التشغيل لعلامة Ruixing Stainless.',
      keywords: ['Ruixing Metal Technology Lianyungang', 'Ruixing Stainless', 'شركة فولاذ مقاوم للصدأ الصين'],
    },
    contact: {
      title: 'اتصل بـ Ruixing | مراجعة المواصفات وعروض الأسعار',
      description: 'اتصل بـ Ruixing Metal Technology (Lianyungang) Co., Ltd. لمواصفات الفولاذ المقاوم للصدأ وطلبات الأسعار ووثائق التصدير وزيارات المصنع.',
      keywords: ['اتصال مورد ستانلس', 'عرض سعر ستانلس', 'اتصال Ruixing'],
    },
    vr: {
      title: 'جولة المصنع | نظرة عامة على إنتاج Ruixing Stainless',
      description: 'شاهد مرافق الإنتاج والمعالجة لدى Ruixing لتوريد ألواح ولفائف وأنابيب الفولاذ المقاوم للصدأ.',
      keywords: ['جولة مصنع ستانلس', 'خط معالجة الفولاذ'],
    },
    privacy: {
      title: 'سياسة الخصوصية | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'سياسة الخصوصية لموقع Ruixing، بما في ذلك بيانات الاستفسارات وملفات تعريف الارتباط والتخزين وحقوق التواصل.',
    },
    terms: {
      title: 'شروط الموقع | Ruixing Metal Technology (Lianyungang) Co., Ltd.',
      description: 'شروط استخدام موقع Ruixing، بما في ذلك نطاق عروض الأسعار ومعلومات المنتج والشروط التجارية ومسؤوليات المستخدم.',
    },
  },
};

const normalizePath = (path: string) => {
  if (!path.startsWith('/')) return `/${path}`;
  return path;
};

export const localePath = (locale: string, path: string) => {
  const cleanPath = path === '/' ? '' : normalizePath(path);
  return `/${locale}${cleanPath}`;
};

export const buildLocalizedUrl = (locale: string, path: string) => `${SITE_URL}${localePath(locale, path)}`;

export const buildAlternates = (path: string) => {
  const cleanPath = path === '/' ? '' : normalizePath(path);
  return {
    languages: {
      ...Object.fromEntries(locales.map((locale) => [locale, buildLocalizedUrl(locale, cleanPath || '/')])),
      'x-default': buildLocalizedUrl(defaultLocale, cleanPath || '/'),
    } as Record<string, string>,
  } as const;
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

export const buildOrganizationSchema = (locale: Locale, description?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: BRAND_NAME,
  url: SITE_URL,
  logo: toAbsoluteUrl('/image/rx_icon.png'),
  description,
  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE,
  address: {
    '@type': 'PostalAddress',
    ...COMPANY_ADDRESS,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: COMPANY_EMAIL,
      telephone: COMPANY_PHONE,
      areaServed: 'Worldwide',
      availableLanguage: [...locales],
    },
  ],
  sameAs: COMPANY_SAME_AS,
  inLanguage: locale,
});

export const buildLocalBusinessSchema = (locale: Locale, description?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_NAME,
  alternateName: BRAND_NAME,
  url: buildLocalizedUrl(locale, '/'),
  logo: toAbsoluteUrl('/image/rx_icon.png'),
  description,
  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE,
  address: {
    '@type': 'PostalAddress',
    ...COMPANY_ADDRESS,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  areaServed: 'Worldwide',
  currenciesAccepted: 'USD',
  paymentAccepted: 'T/T, L/C',
  sameAs: COMPANY_SAME_AS,
  inLanguage: locale,
});

export const buildBreadcrumbSchema = (locale: Locale, items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: buildLocalizedUrl(locale, item.path),
  })),
});

export const getPageSeo = (locale: Locale, page: SeoPage) => pageSeo[locale]?.[page] || pageSeo[defaultLocale][page];

export const buildMetadata = ({
  locale,
  title,
  description,
  path,
  image,
  type = 'website',
  keywords,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
}) => {
  const cleanPath = path === '/' ? '' : normalizePath(path);
  const url = buildLocalizedUrl(locale, cleanPath || '/');
  const alternates = buildAlternates(cleanPath);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: alternates.languages,
    },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: SITE_NAME,
      locale: localeMap[locale],
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
};
