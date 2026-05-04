import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Calendar, ChevronLeft, Clock, Tag } from 'lucide-react';
import StructuredData from '../../../../components/StructuredData';
import { getTranslations, locales, type Locale } from '../../../../lib/i18n';
import { getBlogIdFromSlug, getBlogPostSlug, getLocalizedBlogPosts } from '../../../../lib/blog';
import { buildMetadata, getPageSeo, SITE_NAME, SITE_URL, toAbsoluteUrl } from '../../../../lib/seo';
import { withLocale } from '../../../../lib/routes';
import { fetchBlogPosts } from '../../../../services/blog';

export async function generateStaticParams() {
  const posts = await fetchBlogPosts();

  return locales.flatMap((locale) =>
    posts.map((post) => ({
      locale,
      slug: getBlogPostSlug(post),
    }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const blogSeo = getPageSeo(locale, 'blog');
  const id = getBlogIdFromSlug(slug);
  const posts = getLocalizedBlogPosts(locale, await fetchBlogPosts());
  const post = id === null ? null : posts.find((entry) => entry.id === id) || null;

  return buildMetadata({
    locale,
    title: post ? `${post.title} | ${SITE_NAME}` : `${blogSeo.title} | ${SITE_NAME}`,
    description: post?.excerpt || blogSeo.description,
    path: `/blog/${slug}`,
    image: post?.image || '/image/coils.jpg',
    type: 'article',
    keywords: post?.category ? ['stainless steel', post.category] : blogSeo.keywords,
  });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const t = getTranslations(locale);
  const id = getBlogIdFromSlug(slug);
  const posts = getLocalizedBlogPosts(locale, await fetchBlogPosts());
  const post = id === null ? null : posts.find((entry) => entry.id === id) || null;

  if (!post) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/${locale}/blog/${slug}`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      image: [toAbsoluteUrl(post.image || '/image/coils.jpg')],
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: toAbsoluteUrl('/image/rx_icon.png'),
        },
      },
      mainEntityOfPage: pageUrl,
      articleSection: post.category || undefined,
      inLanguage: locale,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />
      <div className="relative h-72 md:h-96">
        <Image
          src={post.image || '/image/coils.jpg'}
          alt={post.image_alt || post.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-steel-950/60" />
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-4xl flex-col justify-end px-4 pb-10 sm:px-6 lg:px-8">
            <Link href={withLocale(locale, '/blog')} className="mb-4 inline-flex items-center gap-2 text-white/85">
              <ChevronLeft size={18} />
              {t.blog.title}
            </Link>
            <h1 className="text-3xl font-bold text-white md:text-4xl">{post.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/80">
              {post.date && (
                <span className="inline-flex items-center gap-1">
                  <Calendar size={16} />
                  {post.date}
                </span>
              )}
              {post.read_time && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={16} />
                  {post.read_time}
                </span>
              )}
              {post.category && (
                <span className="inline-flex items-center gap-1">
                  <Tag size={16} />
                  {post.category}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="blog-markdown max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content || post.excerpt}</ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
