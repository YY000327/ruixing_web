import React from 'react';
import ProductsClient from './ProductsClient';
import { getTranslations, type Locale } from '../../../lib/i18n';
import { buildMetadata, getPageSeo } from '../../../lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'products');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/products',
    keywords: seo.keywords,
  });
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  return <ProductsClient t={t} locale={locale} />;
}



