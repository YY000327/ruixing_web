import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { isLocale, defaultLocale, getTranslations } from '../../../lib/i18n';

export default async function ThankYouPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = isLocale(localeParam) ? localeParam : defaultLocale;
  const t = getTranslations(locale);

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        <CheckCircle className="mx-auto mb-6 text-brand" size={64} />
        <h1 className="mb-4 text-3xl font-bold text-steel-950">{t.thankYou.title}</h1>
        <p className="mb-8 text-lg leading-8 text-steel-600">
          {t.thankYou.message}
        </p>
        <Link
          href={`/${locale}`}
          className="inline-flex rounded-lg bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800"
        >
          {t.thankYou.backHome}
        </Link>
      </div>
    </section>
  );
}
