import './globals.css';
import type { ReactNode } from 'react';
import { defaultLocale, isLocale, isRtlLocale } from '../lib/i18n';
import { SITE_NAME, SITE_URL } from '../lib/seo';
import GoogleTag from '../components/GoogleTag';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
  },
  description:
    'Ruixing Metal Technology (Lianyungang) Co., Ltd. supplies stainless steel sheets, coils, and pipes with clear company information, inquiry-based quotations, and export documentation support.',
  applicationName: SITE_NAME,
};

type RootLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale?: string }>;
};

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;
  const lang = locale && isLocale(locale) ? locale : defaultLocale;
  const dir = isRtlLocale(lang) ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir}>
      <head>
        <link rel="icon" href="/image/rx_icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans bg-steel-50 text-steel-900 antialiased">
        <GoogleTag />
        {children}
      </body>
    </html>
  );
}
