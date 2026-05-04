'use client';

import React from 'react';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LANGUAGE_LABELS, type Language } from '../lib/translations';
import { locales, type Locale } from '../lib/i18n';

type LanguageSwitcherProps = {
  locale: Locale;
};

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ locale }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const flags: Record<Language, string> = {
    en: '/image/flag/us.png',
    zh: '/image/flag/cn.png',
    ru: '/image/flag/ru.png',
    es: '/image/flag/es.png',
    ar: '/image/flag/ar.svg',
  };

  const switchLocale = (nextLocale: Locale) => {
    if (!pathname) return;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      segments[0] = nextLocale;
    } else {
      segments.push(nextLocale);
    }
    const query = searchParams?.toString();
    const nextPath = `/${segments.join('/')}${query ? `?${query}` : ''}`;
    router.push(nextPath);
    setIsOpen(false);
  };

  return (
    <div className="relative ml-4">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-md border border-steel-200 bg-white px-2 py-1 text-xs font-semibold text-steel-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
      >
        <Image src={flags[locale]} alt={LANGUAGE_LABELS[locale]} width={24} height={16} className="rounded-sm object-cover" />
        <span className="hidden sm:inline">{LANGUAGE_LABELS[locale]}</span>
      </button>
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-32 rounded-md border border-steel-200 bg-white py-1 shadow-lg"
          role="listbox"
        >
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              className="flex w-full items-center gap-2 px-2 py-1 text-left text-xs text-steel-600 hover:bg-steel-50"
              onClick={() => switchLocale(code)}
              role="option"
              aria-selected={code === locale}
            >
              <Image src={flags[code]} alt={LANGUAGE_LABELS[code]} width={24} height={16} className="rounded-sm object-cover" />
              <span>{LANGUAGE_LABELS[code]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
