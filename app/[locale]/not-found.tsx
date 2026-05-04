'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Home, Mail } from 'lucide-react';

export default function NotFound() {
  const params = useParams();
  const locale = (params?.locale as string) || 'en';

  const copy =
    locale === 'ar'
      ? {
          title: 'الصفحة غير موجودة',
          body: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
          linksTitle: 'ربما تبحث عن:',
          products: 'منتجات الستانلس ستيل',
          blog: 'مدونة ودلائل الستانلس ستيل',
          about: 'عن رويشينغ ستانلس ستيل',
          contact: 'تواصل معنا للحصول على عروض الأسعار والعينات',
          homeButton: 'العودة إلى الرئيسية',
          supportButton: 'التواصل مع الدعم',
        }
      : {
          title: 'Page Not Found',
          body: 'The page you are looking for does not exist or has been moved.',
          linksTitle: 'You may be looking for:',
          products: 'Stainless Steel Products (Sheets, Coils & Pipes)',
          blog: 'Stainless Steel Blog & Guides',
          about: 'About Ruixing Stainless Steel',
          contact: 'Contact Us for Quotes & Samples',
          homeButton: 'Back to Home',
          supportButton: 'Contact Support',
        };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="mb-8">
          <p className="text-8xl font-black text-brand/10 select-none">404</p>
          <div className="-mt-6">
            <h1 className="text-3xl font-bold text-steel-900 mb-3">{copy.title}</h1>
            <p className="text-steel-500">{copy.body}</p>
          </div>
        </div>

        <div className="bg-steel-50 rounded-2xl p-6 mb-8 text-left">
          <p className="text-sm font-semibold text-steel-700 mb-3">{copy.linksTitle}</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href={`/${locale}/products`} className="text-brand hover:text-brand-light font-medium">
                {`→ ${copy.products}`}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/blog`} className="text-brand hover:text-brand-light font-medium">
                {`→ ${copy.blog}`}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/about`} className="text-brand hover:text-brand-light font-medium">
                {`→ ${copy.about}`}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="text-brand hover:text-brand-light font-medium">
                {`→ ${copy.contact}`}
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-light transition-colors"
          >
            <Home size={18} />
            {copy.homeButton}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-steel-300 text-steel-700 font-semibold rounded-xl hover:border-brand hover:text-brand transition-colors"
          >
            <Mail size={18} />
            {copy.supportButton}
          </Link>
        </div>
      </div>
    </div>
  );
}
