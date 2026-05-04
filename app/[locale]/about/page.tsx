import React from 'react';
import Image from 'next/image';
import { Building2, ClipboardList, Handshake, Mail, ShieldCheck } from 'lucide-react';
import StructuredData from '../../../components/StructuredData';
import { getTranslations, type Locale } from '../../../lib/i18n';
import { ruixingCompanyImages, ruixingFacilityGallery } from '../../../lib/site-images';
import { getLocalizedAboutContent } from '../../../lib/site-content';
import {
  buildBreadcrumbSchema,
  buildLocalizedUrl,
  buildMetadata,
  buildOrganizationSchema,
  COMPANY_REGISTERED_ADDRESS,
  getPageSeo,
  SITE_NAME,
} from '../../../lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'about');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/about',
    keywords: seo.keywords,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const seo = getPageSeo(locale, 'about');
  const aboutContent = getLocalizedAboutContent(locale);
  const pageUrl = buildLocalizedUrl(locale, '/about');
  const icons = [ClipboardList, ShieldCheck, Mail];
  const facility = t.home.facility;
  const splitPartnerName = (partner: string) => {
    const match = partner.match(/^(.*?)([\u4e00-\u9fff].*)$/);

    if (!match) {
      return { primary: partner, secondary: '' };
    }

    return {
      primary: match[1].trim(),
      secondary: match[2].trim(),
    };
  };
  const structuredData = [
    buildOrganizationSchema(locale, seo.description),
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: seo.title,
      description: seo.description,
      url: pageUrl,
      inLanguage: locale,
      about: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: buildLocalizedUrl(locale, '/'),
      },
    },
    buildBreadcrumbSchema(locale, [
      { name: t.nav.home, path: '/' },
      { name: t.nav.about, path: '/about' },
    ]),
  ];

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />

      <section className="relative overflow-hidden bg-steel-800 py-24 text-white">
        <Image
          src={ruixingCompanyImages.factoryExterior}
          alt="Ruixing stainless steel factory exterior"
          fill
          sizes="100vw"
          className="object-cover opacity-62"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-800 via-steel-800/78 to-steel-800/32" />
        <div className="absolute inset-0 bg-gradient-to-b from-steel-800/12 via-transparent to-steel-900/35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-teal-200">Ruixing</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{t.about.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-100">{t.about.heroSubtitle}</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-brand">
              <Building2 size={24} />
            </div>
            <h2 className="mt-5 text-3xl font-bold text-steel-950">{t.about.storyTitle}</h2>
            <div className="mt-4 space-y-4 leading-8 text-steel-600">
              {t.about.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative h-72 overflow-hidden rounded-lg border border-steel-200 bg-steel-100">
              <Image
                src={ruixingCompanyImages.factoryGate}
                alt="Ruixing stainless steel factory entrance"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="rounded-lg border border-steel-200 bg-steel-50 p-6">
              <dl className="divide-y divide-steel-200">
                {aboutContent.businessFacts.map(([label, value]) => (
                  <div key={label} className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
                    <dt className="text-sm font-bold text-steel-900">{label}</dt>
                    <dd className="text-sm leading-6 text-steel-700">{value}</dd>
                  </div>
                ))}
                <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
                  <dt className="text-sm font-bold text-steel-900">{t.about.registeredAddressLabel}</dt>
                  <dd className="text-sm leading-6 text-steel-700">{COMPANY_REGISTERED_ADDRESS}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-steel-200 bg-steel-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-steel-950">{t.about.valuesTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {aboutContent.values.map((item, index) => {
              const Icon = icons[index];
              return (
                <div key={item.title} className="rounded-lg border border-steel-200 bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-brand">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-steel-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-steel-600">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-steel-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-brand">
                <Handshake size={24} />
              </div>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.24em] text-brand">
                {aboutContent.partnerEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-steel-950">{t.about.partnersTitle}</h2>
              <p className="mt-5 leading-8 text-steel-600">{t.about.partnersSubtitle}</p>
              <p className="mt-4 leading-8 text-steel-600">{aboutContent.partnerIntro}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.about.partners.map((partner) => {
                const { primary, secondary } = splitPartnerName(partner);
                return (
                  <div
                    key={partner}
                    className="group rounded-lg border border-steel-200 bg-steel-50 p-5 transition-colors hover:border-teal-200 hover:bg-white"
                  >
                    <div className="mb-5 h-1 w-10 rounded-full bg-brand" />
                    <p className="text-lg font-bold uppercase tracking-[0.18em] text-steel-950">{primary}</p>
                    {secondary && <p className="mt-2 text-sm font-semibold text-steel-500">{secondary}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-steel-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">{facility.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-steel-950">{facility.title}</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {ruixingFacilityGallery.map((item, index) => (
              <figure key={item.src} className="overflow-hidden rounded-lg border border-steel-200 bg-white">
                <div className="relative h-56">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                </div>
                <figcaption className="px-4 py-3 text-sm font-semibold text-steel-800">
                  {facility.labels[index] || item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
