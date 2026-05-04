'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, Menu, X } from 'lucide-react';
import type { Translations } from '../lib/translations';
import type { Locale } from '../lib/i18n';
import { withLocale } from '../lib/routes';
import LanguageSwitcher from './LanguageSwitcher';

type HeaderProps = {
  t: Translations;
  locale: Locale;
};

const Header: React.FC<HeaderProps> = ({ t, locale }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.products, path: '/products' },
    { label: t.nav.blog, path: '/blog' },
    { label: t.nav.vr, path: '/vr' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.contact, path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-steel-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href={withLocale(locale, '/')} className="flex min-w-0 items-center gap-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-steel-200 bg-white">
            <Image src="/image/rx_icon.png" alt="Ruixing Stainless logo" width={34} height={34} priority />
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-bold leading-tight text-steel-950">Ruixing Stainless</span>
            <span className="block text-xs font-medium uppercase tracking-widest text-steel-500">Metal Technology</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const href = withLocale(locale, item.path);
            const isActive = pathname === href;
            return (
              <Link
                key={item.path}
                href={href}
                className={`text-sm font-semibold transition-colors ${
                  isActive ? 'text-brand' : 'text-steel-600 hover:text-steel-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Suspense fallback={null}>
            <LanguageSwitcher locale={locale} />
          </Suspense>
          <Link
            href={withLocale(locale, '/contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            <Mail size={16} />
            {t.hero.ctaQuote}
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-lg border border-steel-200 p-2 text-steel-700 md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-steel-200 bg-white md:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => {
              const href = withLocale(locale, item.path);
              const isActive = pathname === href;
              return (
                <Link
                  key={item.path}
                  href={href}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    isActive ? 'bg-teal-50 text-brand' : 'text-steel-700 hover:bg-steel-50'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="px-3 py-3">
              <Suspense fallback={null}>
                <LanguageSwitcher locale={locale} />
              </Suspense>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
