'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Translations } from '../lib/translations';
import type { Locale } from '../lib/i18n';
import { withLocale } from '../lib/routes';
import {
  BRAND_NAME,
  COMPANY_ADDRESS_LINES,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_WECHAT,
  SITE_NAME,
} from '../lib/seo';

type FooterProps = {
  t: Translations;
  locale: Locale;
};

const Footer: React.FC<FooterProps> = ({ t, locale }) => {
  const phoneHref = `tel:${COMPANY_PHONE.replace(/[^\d+]/g, '')}`;
  const emailHref = `mailto:${COMPANY_EMAIL}`;

  return (
    <footer className="border-t border-steel-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-lg border border-steel-200 bg-white p-2">
                <Image src="/image/rx_icon.png" alt="Ruixing Stainless logo" width={34} height={34} />
              </span>
              <div>
                <p className="text-lg font-bold text-steel-950">{BRAND_NAME}</p>
                <p className="text-xs font-medium uppercase tracking-widest text-steel-500">{SITE_NAME}</p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-steel-600">{t.footer.tagline}</p>
            <p className="mt-4 text-xs leading-6 text-steel-500">
              {t.footer.disclaimer}
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-steel-900">{t.footer.quickLinks}</h2>
            <ul className="space-y-3 text-sm text-steel-600">
              <li><Link href={withLocale(locale, '/products')} className="hover:text-brand">{t.nav.products}</Link></li>
              <li><Link href={withLocale(locale, '/blog')} className="hover:text-brand">{t.nav.blog}</Link></li>
              <li><Link href={withLocale(locale, '/vr')} className="hover:text-brand">{t.nav.vr}</Link></li>
              <li><Link href={withLocale(locale, '/about')} className="hover:text-brand">{t.nav.about}</Link></li>
              <li><Link href={withLocale(locale, '/contact')} className="hover:text-brand">{t.nav.contact}</Link></li>
              <li><Link href={withLocale(locale, '/privacy')} className="hover:text-brand">{t.footer.privacy}</Link></li>
              <li><Link href={withLocale(locale, '/terms')} className="hover:text-brand">{t.footer.terms}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-steel-900">{t.footer.contactTitle}</h2>
            <div className="space-y-4 text-sm text-steel-600">
              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold text-steel-900">{SITE_NAME}</p>
                  {COMPANY_ADDRESS_LINES.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <a href={emailHref} className="flex items-center gap-3 hover:text-brand">
                <Mail size={18} className="text-brand" />
                {COMPANY_EMAIL}
              </a>
              <a href={phoneHref} className="flex items-center gap-3 hover:text-brand">
                <Phone size={18} className="text-brand" />
                {COMPANY_PHONE}
              </a>
              <p>WeChat: {COMPANY_WECHAT}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-steel-200 pt-6 text-xs text-steel-500">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. {BRAND_NAME} is the export brand used on this website.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
