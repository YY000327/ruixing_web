import React from 'react';
import { getTranslations, type Locale } from '../../../lib/i18n';
import {
  buildMetadata,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  getPageSeo,
} from '../../../lib/seo';
import {
  getLocalizedPolicyContent,
  getLocalizedTermsPageText,
} from '../../../lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'terms');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/terms',
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const policyContent = getLocalizedPolicyContent(locale);
  const termsText = getLocalizedTermsPageText(locale);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">{policyContent.termsUpdated}</p>
        <h1 className="mt-4 text-4xl font-bold text-steel-950">{t.footer.terms || termsText.title}</h1>
        <p className="mt-5 leading-8 text-steel-600">
          {termsText.intro}
        </p>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{termsText.productTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {termsText.productBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{termsText.quoteTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {termsText.quoteBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{termsText.paymentTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {termsText.paymentBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{termsText.buyerTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {termsText.buyerBody}
          </p>
        </section>

        <section className="mt-10 rounded-lg border border-steel-200 bg-steel-50 p-6">
          <h2 className="text-2xl font-bold text-steel-950">{termsText.contactTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {termsText.contactBody.replace('{email}', COMPANY_EMAIL).replace('{phone}', COMPANY_PHONE)}
          </p>
        </section>
      </div>
    </div>
  );
}
