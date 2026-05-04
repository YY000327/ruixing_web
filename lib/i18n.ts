import type { Translations } from './translations';
import { translations } from './translations';
import { translationsAr } from './translations-ar';

export const locales = ['en', 'zh', 'ru', 'es', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const rtlLocales: readonly Locale[] = ['ar'];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const isRtlLocale = (locale: string): locale is Locale =>
  (rtlLocales as readonly string[]).includes(locale);

export const getTranslations = (locale: string): Translations => {
  if (locale === 'ar') {
    return translationsAr;
  }

  return isLocale(locale) ? translations[locale as keyof typeof translations] : translations[defaultLocale];
};
