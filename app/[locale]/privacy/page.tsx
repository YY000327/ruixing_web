import React from 'react';
import { getTranslations, type Locale } from '../../../lib/i18n';
import {
  buildMetadata,
  COMPANY_ADDRESS_LINES,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_WECHAT,
  getPageSeo,
  SITE_NAME,
} from '../../../lib/seo';
import {
  getLocalizedPolicyContent,
  getLocalizedPrivacyPageText,
} from '../../../lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'privacy');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/privacy',
  });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const policyContent = getLocalizedPolicyContent(locale);
  const privacyText = getLocalizedPrivacyPageText(locale);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand">{policyContent.privacyUpdated}</p>
        <h1 className="mt-4 text-4xl font-bold text-steel-950">{t.footer.privacy}</h1>
        <p className="mt-5 leading-8 text-steel-600">
          {privacyText.intro}
        </p>

        <section className="mt-10 rounded-lg border border-steel-200 bg-steel-50 p-6">
          <h2 className="text-2xl font-bold text-steel-950">{privacyText.companyTitle}</h2>
          <div className="mt-4 space-y-2 text-sm leading-6 text-steel-700">
            <p><strong className="text-steel-950">{privacyText.companyLabel}:</strong> {SITE_NAME}</p>
            <div>
              <strong className="text-steel-950">{privacyText.addressLabel}:</strong>
              <div className="mt-1">
                {COMPANY_ADDRESS_LINES.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <p><strong className="text-steel-950">{privacyText.emailLabel}:</strong> {COMPANY_EMAIL}</p>
            <p><strong className="text-steel-950">{privacyText.phoneLabel}:</strong> {COMPANY_PHONE}</p>
            <p><strong className="text-steel-950">{privacyText.wechatLabel}:</strong> {COMPANY_WECHAT}</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{privacyText.collectTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {privacyText.collectBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{privacyText.useTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {privacyText.useBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{privacyText.cookiesTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {privacyText.cookiesBody}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-steel-950">{privacyText.contactTitle}</h2>
          <p className="mt-4 leading-8 text-steel-600">
            {privacyText.contactBody.replace('{email}', COMPANY_EMAIL)}
          </p>
        </section>
      </div>
    </div>
  );
}
