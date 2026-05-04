import React from 'react';
import Link from 'next/link';
import { PlayCircle, MapPin, Factory } from 'lucide-react';
import StructuredData from '../../../components/StructuredData';
import { getTranslations, type Locale } from '../../../lib/i18n';
import { buildMetadata, getPageSeo, SITE_NAME, SITE_URL } from '../../../lib/seo';
import { withLocale } from '../../../lib/routes';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'vr');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/vr',
    keywords: seo.keywords,
  });
}

export default async function VRPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const videoId = '6o46hybJA6I';
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: t.vr.title,
    description: t.vr.intro,
    embedUrl,
    contentUrl: watchUrl,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    url: `${SITE_URL}/${locale}/vr`,
    inLanguage: locale,
  };

  return (
    <div className="bg-steel-50 min-h-screen py-16">
      <StructuredData data={structuredData} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-steel-900 mb-4">{t.vr.title}</h1>
          <p className="text-lg text-steel-600 max-w-2xl mx-auto">{t.vr.intro}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-steel-200 overflow-hidden">
          <div className="relative bg-black min-h-[420px] aspect-video">
            <iframe
              className="w-full h-full"
              src={embedUrl}
              title="Ruixing Factory VR Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <div className="absolute inset-x-0 bottom-0 bg-black/70 text-white text-xs sm:text-sm px-4 py-2 flex flex-wrap items-center justify-between gap-2">
              <span>{t.vr.fallback}</span>
              <a
                href={watchUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-steel-100"
              >
                {t.vr.openYoutube}
              </a>
            </div>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-steel-700">
              <div className="flex items-start gap-3">
                <Factory className="text-brand-light shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-steel-900">{t.vr.overviewTitle}</h3>
                  <p className="text-steel-600 text-sm">{t.vr.overviewDesc}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-brand-light shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-steel-900">{t.vr.locationTitle}</h3>
                  <p className="text-steel-600 text-sm">{t.vr.locationDesc}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PlayCircle className="text-brand-light shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-steel-900">{t.vr.readyTitle}</h3>
                  <p className="text-steel-600 text-sm">{t.vr.readyDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-steel-900 rounded-2xl px-8 py-10 text-center text-white">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3">{t.vr.ctaTitle}</p>
          <p className="text-steel-300 mb-6 max-w-xl mx-auto">{t.vr.ctaDesc}</p>
          <Link
            href={withLocale(locale, '/contact')}
            className="inline-block px-8 py-3 bg-amber-400 text-steel-900 font-bold rounded-lg hover:bg-amber-300 transition-colors duration-200"
          >
            {t.vr.ctaButton}
          </Link>
        </div>
      </div>
    </div>
  );
}
