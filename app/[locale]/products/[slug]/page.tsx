import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import ProductInquiryButton from '../../../../components/ProductInquiryButton';
import StructuredData from '../../../../components/StructuredData';
import { getTranslations, locales, type Locale } from '../../../../lib/i18n';
import { getAllProductSlugs, getLocalizedProductBySlug, getLocalizedProducts } from '../../../../lib/products';
import { BRAND_NAME, buildMetadata, SITE_NAME, SITE_URL, toAbsoluteUrl } from '../../../../lib/seo';
import { withLocale } from '../../../../lib/routes';
import { getLocalizedProductDetailText } from '../../../../lib/site-content';

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProductSlugs().map((slug) => ({
      locale,
      slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getLocalizedProductBySlug(locale, slug);

  if (!product) {
    return buildMetadata({
      locale,
      title: locale === 'zh' ? `产品未找到 | ${SITE_NAME}` : `Product Not Found | ${SITE_NAME}`,
      description:
        locale === 'zh'
          ? '请求的不锈钢产品页面不存在。'
          : 'The requested stainless steel product page is not available.',
      path: `/products/${slug}`,
    });
  }

  const title =
    locale === 'zh'
      ? `${product.name}供应商 | ${SITE_NAME}`
      : `${product.name} Supplier | ${SITE_NAME}`;
  const description =
    locale === 'zh'
      ? `${product.description} 查看 ${product.name} 的规格、应用、标准、包装和常见问题。`
      : `${product.description} Explore specifications, applications, standards, packaging, and FAQ for ${product.name}.`;

  return buildMetadata({
    locale,
    title,
    description,
    path: `/products/${slug}`,
    image: product.image,
    keywords: [product.name, 'stainless steel supplier', 'Ruixing Stainless Steel'],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = getTranslations(locale);
  const detailText = getLocalizedProductDetailText(locale);
  const product = getLocalizedProductBySlug(locale, slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getLocalizedProducts(locale)
    .filter((item) => item.slug !== product.slug)
    .filter((item) => item.category === product.category)
    .slice(0, 3);
  const pageUrl = `${SITE_URL}/${locale}/products/${product.slug}`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: [toAbsoluteUrl(product.image)],
      category: product.categoryLabel,
      brand: { '@type': 'Brand', name: BRAND_NAME },
      manufacturer: { '@type': 'Organization', name: SITE_NAME },
      url: pageUrl,
      additionalProperty: product.specs.map((spec) => ({
        '@type': 'PropertyValue',
        name: 'Specification',
        value: spec,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: product.detail.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: t.nav.products, item: `${SITE_URL}/${locale}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen pb-24 sm:pb-0">
      <StructuredData data={structuredData} />
      <div className="bg-steel-50 border-b border-steel-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav aria-label="breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-steel-500 flex-wrap">
              <li><Link href={withLocale(locale, '/')} className="hover:text-brand">{t.nav.home}</Link></li>
              <li><ChevronRight size={14} className="text-steel-300" /></li>
              <li><Link href={withLocale(locale, '/products')} className="hover:text-brand">{t.nav.products}</Link></li>
              <li><ChevronRight size={14} className="text-steel-300" /></li>
              <li className="text-steel-700 font-medium">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="relative rounded-2xl overflow-hidden border border-steel-200 shadow-lg bg-white h-[420px]">
            <Image src={product.image} alt={product.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
          </div>

          <div>
            <div className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-brand text-sm font-semibold mb-5">
              {product.categoryLabel}
            </div>
            <h1 className="text-4xl font-bold text-steel-900 mb-4">{product.name}</h1>
            <p className="text-lg text-steel-600 leading-relaxed mb-8">{product.description}</p>

            <div className="bg-steel-50 border border-steel-200 rounded-2xl p-6 mb-8">
              <h2 className="text-lg font-semibold text-steel-900 mb-4">{t.products.specsLabel}</h2>
              <ul className="space-y-3 text-steel-700">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0"></span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl border border-steel-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-steel-500 mb-2">
                  {t.products.commercialInfo.moqLabel}
                </div>
                <div className="text-lg font-bold text-steel-900">{t.products.commercialInfo.moqValue}</div>
              </div>
              <div className="rounded-2xl border border-steel-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-steel-500 mb-2">
                  {t.products.commercialInfo.leadTimeLabel}
                </div>
                <div className="text-lg font-bold text-steel-900">{t.products.commercialInfo.leadTimeValue}</div>
              </div>
              <div className="rounded-2xl border border-steel-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-steel-500 mb-2">
                  {t.products.commercialInfo.paymentLabel}
                </div>
                <div className="text-lg font-bold text-steel-900">{t.products.commercialInfo.paymentValue}</div>
              </div>
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-800 mb-2">
                  {detailText.quoteBasis}
                </div>
                <div className="text-lg font-bold text-steel-900">{detailText.confirmedBySpecifications}</div>
              </div>
            </div>

            <p className="text-xs text-steel-500 -mt-4 mb-8">
              {detailText.priceNote}
            </p>

            <div className="rounded-2xl bg-steel-900 text-white p-6">
              <h2 className="text-2xl font-bold mb-3">{t.products.modal.title}</h2>
              <p className="text-steel-200 mb-6">
                {t.products.modal.defaultMessage.replace('{product}', product.name)}
              </p>
              <ProductInquiryButton product={product} t={t} mobileSticky />
            </div>
          </div>
        </div>

        <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-steel-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-steel-900 mb-5">{t.products.overviewTitle}</h2>
            <div className="space-y-4 text-steel-700 leading-8">
              {product.detail.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-steel-200 bg-steel-50 p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-steel-900 mb-5">{t.products.highlightsTitle}</h2>
            <ul className="space-y-4 text-steel-700">
              {product.detail.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-steel-900 mb-4">{t.products.applicationsTitle}</h2>
            <ul className="space-y-3 text-steel-700">
              {product.detail.applications.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-steel-900 mb-4">{t.products.standardsTitle}</h2>
            <ul className="space-y-3 text-steel-700">
              {product.detail.standards.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-steel-900 mb-4">{t.products.packagingTitle}</h2>
            <ul className="space-y-3 text-steel-700">
              {product.detail.packaging.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-steel-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-steel-900 mb-6">{t.products.faqTitle}</h2>
          <div className="space-y-6">
            {product.detail.faq.map((item) => (
              <div key={item.question} className="border-b border-steel-100 pb-6 last:border-b-0 last:pb-0">
                <h3 className="text-lg font-semibold text-steel-900 mb-2">{item.question}</h3>
                <p className="text-steel-700 leading-7">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-steel-900 mb-6">{t.home.featuredTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={withLocale(locale, `/products/${item.slug}`)}
                  className="group rounded-2xl border border-steel-200 overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-steel-900 mb-2">{item.name}</h3>
                    <p className="text-sm text-steel-600">{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
