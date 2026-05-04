import { NextRequest, NextResponse } from 'next/server';
import { defaultLocale, isLocale } from './lib/i18n';

const PUBLIC_FILE = /\.(.*)$/;
const legacyLocales = new Set(['zh', 'ru', 'es', 'ar']);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const [, locale] = pathname.split('/');

  if (isLocale(locale || '')) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  if (legacyLocales.has(locale || '')) {
    const rest = pathname.split('/').slice(2).join('/');
    url.pathname = `/${defaultLocale}${rest ? `/${rest}` : ''}`;
    return NextResponse.redirect(url);
  }

  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
