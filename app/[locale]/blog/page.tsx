import React from 'react';
import { getTranslations, type Locale } from '../../../lib/i18n';
import { getLocalizedBlogPosts } from '../../../lib/blog';
import { buildMetadata, getPageSeo } from '../../../lib/seo';
import { fetchBlogPosts } from '../../../services/blog';
import BlogClient from './BlogClient';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const seo = getPageSeo(locale, 'blog');
  return buildMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: '/blog',
    keywords: seo.keywords,
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const posts = await fetchBlogPosts();
  const localizedPosts = getLocalizedBlogPosts(locale, posts);

  return (
    <div className="min-h-screen bg-steel-50 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-steel-950">{t.blog.title}</h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-steel-600">{t.blog.subtitle}</p>
        </div>

        <BlogClient posts={localizedPosts} t={t} locale={locale} />
      </div>
    </div>
  );
}
