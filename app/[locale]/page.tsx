import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileText,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Ship,
  Utensils,
} from 'lucide-react';
import StructuredData from '../../components/StructuredData';
import { getTranslations, type Locale } from '../../lib/i18n';
import { getLocalizedProducts } from '../../lib/products';
import { ruixingCompanyImages, ruixingHomeFacilityGallery } from '../../lib/site-images';
import { getLocalizedHomeContent } from '../../lib/site-content';
import {
  buildLocalizedUrl,
  buildLocalBusinessSchema,
  buildMetadata,
  buildOrganizationSchema,
  getPageSeo,
  SITE_NAME,
} from '../../lib/seo';
import { withLocale } from '../../lib/routes';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'home');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/',
    keywords: seo.keywords,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const seo = getPageSeo(locale, 'home');
  const homeContent = getLocalizedHomeContent(locale);
  const products = getLocalizedProducts(locale).slice(0, 3);
  const facility = t.home.facility;
  const structuredData = [
    buildOrganizationSchema(locale, seo.description),
    buildLocalBusinessSchema(locale, seo.description),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: buildLocalizedUrl(locale, '/'),
      inLanguage: locale,
    },
  ];

  const processIcons = [ClipboardCheck, PackageCheck, FileText];
  const applicationIcons = [Building2, Factory, Utensils];
  const quoteIcons = [Ruler, CheckCircle2, Ship];

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />

      <section className="relative overflow-hidden bg-steel-800 text-white">
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <Image
            src={ruixingCompanyImages.factoryHero}
            alt=""
            fill
            sizes="58vw"
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-steel-800 via-steel-800/55 to-steel-800/5" />
          <div className="absolute inset-0 bg-gradient-to-b from-steel-800/10 via-transparent to-steel-900/35" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#1e293b_0%,#26384a_45%,rgba(38,56,74,0.78)_66%,rgba(38,56,74,0.22)_100%)] lg:bg-none" />
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:grid-cols-[0.58fr_0.42fr] lg:px-8">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-teal-200">Ruixing Stainless</p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t.hero.titleLine1} {t.hero.titleLine2}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel-200">{t.hero.subtitle}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={withLocale(locale, '/contact')}
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-white px-7 py-4 text-base font-bold text-steel-950 shadow-sm transition-colors hover:bg-steel-100"
              >
                {t.hero.ctaQuote}
              </Link>
              <Link
                href={withLocale(locale, '/products')}
                className="inline-flex min-h-14 items-center justify-center rounded-lg border-2 border-white/85 px-7 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-steel-950"
              >
                {t.hero.ctaProducts}
              </Link>
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </section>

      <section className="border-b border-steel-200 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">{facility.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-steel-950">{facility.title}</h2>
            <p className="mt-5 leading-8 text-steel-600">{facility.desc}</p>
            <div className="mt-7 rounded-lg border border-steel-200 bg-steel-50 p-5">
              <h3 className="text-lg font-bold text-steel-950">{homeContent.facilityProof.title}</h3>
              <p className="mt-3 text-sm leading-7 text-steel-600">{homeContent.facilityProof.description}</p>
              <ul className="mt-5 space-y-3">
                {homeContent.facilityProof.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-steel-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={withLocale(locale, '/contact')}
              className="mt-7 inline-flex min-h-12 items-center justify-center self-start rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-light"
            >
              {t.hero.ctaQuote}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {ruixingHomeFacilityGallery.map((item, index) => (
              <figure
                key={item.src}
                className={index === 0 ? 'overflow-hidden rounded-lg sm:col-span-2' : 'overflow-hidden rounded-lg'}
              >
                <div className={index === 0 ? 'relative h-72' : 'relative h-48'}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={index === 0 ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 640px) 100vw, 29vw'}
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 bg-steel-950/70 px-4 py-3 text-sm font-semibold text-white">
                    {facility.labels[index] || item.label}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-steel-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-steel-200 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.home.trustBar.map((item) => (
            <div key={item.label} className="py-6 sm:px-6">
              <p className="text-xl font-bold text-steel-950">{item.value}</p>
              <p className="mt-1 text-sm text-steel-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-steel-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold text-steel-950">{t.home.featuredTitle}</h2>
              <p className="mt-3 max-w-2xl text-steel-600">
                {t.home.featuredDesc}
              </p>
            </div>
            <Link href={withLocale(locale, '/products')} className="text-sm font-bold text-brand hover:text-teal-800">
                {t.home.viewAll}
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={withLocale(locale, `/products/${product.slug}`)}
                className="group overflow-hidden rounded-lg border border-steel-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand">{product.categoryLabel}</p>
                  <h3 className="mt-2 text-lg font-bold text-steel-950">{product.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-steel-600">{product.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-steel-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">
              {homeContent.applications.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-steel-950">{homeContent.applications.title}</h2>
            <p className="mt-5 leading-8 text-steel-600">{homeContent.applications.description}</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {homeContent.applications.items.map((item, index) => {
              const Icon = applicationIcons[index] || Factory;
              return (
                <article key={item.title} className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-brand">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-steel-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-steel-600">{item.body}</p>
                  <ul className="mt-5 space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-steel-700">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid overflow-hidden rounded-lg border border-steel-800 bg-steel-950 text-white lg:grid-cols-[0.95fr_1.05fr]">
            <div className="p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-teal-200">
                {homeContent.quoteSupport.eyebrow}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white">{homeContent.quoteSupport.title}</h3>
              <p className="mt-4 leading-7 text-steel-300">{homeContent.quoteSupport.description}</p>
              <Link
                href={withLocale(locale, '/contact')}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-steel-950 transition-colors hover:bg-steel-100"
              >
                {t.hero.ctaQuote}
              </Link>
            </div>
            <div className="grid divide-y divide-white/10 bg-steel-900/70 md:grid-cols-3 md:divide-x md:divide-y-0">
              {homeContent.quoteSupport.items.map((item, index) => {
                const Icon = quoteIcons[index] || ClipboardCheck;
                return (
                  <div key={item.label} className="p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-teal-200">
                      <Icon size={21} />
                    </div>
                    <p className="mt-4 font-bold text-white">{item.label}</p>
                    <p className="mt-2 text-sm leading-6 text-steel-300">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">Ruixing</p>
            <h2 className="mt-3 text-3xl font-bold text-steel-950">{t.home.whyTitle}</h2>
            <p className="mt-5 leading-8 text-steel-600">{t.home.whyDesc}</p>
          </div>
          <div className="grid gap-4">
            {homeContent.process.map((step, index) => {
              const Icon = processIcons[index];
              return (
                <div key={step.title} className="rounded-lg border border-steel-200 bg-white p-6">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-brand">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-steel-950">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-steel-600">{step.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-steel-200 bg-amber-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-steel-950">{t.home.transparencyTitle}</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {homeContent.trustNotes.map((note) => (
                  <p key={note} className="rounded-lg border border-amber-200 bg-white p-4 text-sm leading-6 text-steel-700">
                    {note}
                  </p>
                ))}
              </div>
              <Link
                href={withLocale(locale, '/contact')}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-light"
              >
                {t.hero.ctaQuote}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
