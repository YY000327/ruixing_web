import React from 'react';
import StructuredData from '../../../components/StructuredData';
import ContactClient from './ContactClient';
import { getTranslations, type Locale } from '../../../lib/i18n';
import {
  buildBreadcrumbSchema,
  buildLocalizedUrl,
  buildMetadata,
  buildOrganizationSchema,
  getPageSeo,
  SITE_NAME,
} from '../../../lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'contact');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/contact',
    keywords: seo.keywords,
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const seo = getPageSeo(locale, 'contact');
  const pageUrl = buildLocalizedUrl(locale, '/contact');
  const structuredData = [
    buildOrganizationSchema(locale, seo.description),
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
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
      { name: t.nav.contact, path: '/contact' },
    ]),
  ];

  return (
    <>
      <StructuredData data={structuredData} />
      <ContactClient t={t} />
    </>
  );
}
