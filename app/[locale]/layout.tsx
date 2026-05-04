import React from 'react';
import type { ReactNode } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactSidebar from '../../components/ContactSidebar';
import { getTranslations, locales, type Locale } from '../../lib/i18n';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: Locale }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  const t = getTranslations(locale);

  return (
    <div className="flex flex-col min-h-screen relative">
      <ContactSidebar t={t} />
      <Header t={t} locale={locale} />
      <main className="flex-grow">{children}</main>
      <Footer t={t} locale={locale} />
    </div>
  );
}

