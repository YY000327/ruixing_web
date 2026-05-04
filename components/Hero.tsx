import React from 'react';
import Link from 'next/link';
import type { Translations } from '../lib/translations';
import type { Locale } from '../lib/i18n';
import { withLocale } from '../lib/routes';

type HeroProps = {
  t: Translations;
  locale: Locale;
};

const Hero: React.FC<HeroProps> = ({ t, locale }) => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-steel-900 via-steel-800 to-steel-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.35),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(234,179,8,0.25),transparent_50%)]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="block text-white">{t.hero.titleLine2}</span>
          </h1>
          <p className="text-xl text-steel-300 mb-10">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={withLocale(locale, '/contact')}
              className="px-8 py-4 rounded-lg bg-white text-brand font-bold shadow-lg shadow-black/10 hover:bg-steel-100 transition-colors duration-300 text-center"
            >
              {t.hero.ctaQuote}
            </Link>
            <Link
              href={withLocale(locale, '/products')}
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-steel-900 transition-colors duration-300 text-center"
            >
              {t.hero.ctaProducts}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
