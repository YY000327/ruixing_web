'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, Tag } from 'lucide-react';
import type { Translations } from '../../../lib/translations';
import type { Locale } from '../../../lib/i18n';
import { withLocale } from '../../../lib/routes';
import { getBlogPostSlug } from '../../../lib/blog';

const POSTS_PER_PAGE = 6;

type Post = {
  id: number;
  title: string;
  excerpt: string;
  date?: string;
  read_time?: string;
  category?: string;
  image?: string;
  image_alt?: string;
  slug?: string;
};

type Props = {
  posts: Post[];
  t: Translations;
  locale: Locale;
};

export default function BlogClient({ posts, t, locale }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [page, setPage] = useState(1);

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean) as string[]))];

  const filtered = activeCategory === 'All' ? posts : posts.filter((p) => p.category === activeCategory);
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
              activeCategory === cat
                ? 'bg-brand text-white'
                : 'bg-white border border-steel-200 text-steel-600 hover:border-brand hover:text-brand'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {paginated.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl shadow-md border border-steel-200 overflow-hidden flex flex-col"
          >
            <div className="relative h-52">
              <Image
                src={post.image || '/image/coils.jpg'}
                alt={post.image_alt || post.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-col gap-4 flex-1">
              <div className="flex flex-wrap items-center gap-4 text-xs text-steel-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} />
                  {post.date || ''}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={14} />
                  {post.read_time || ''}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag size={14} />
                  {post.category || ''}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-steel-900 mb-2">{post.title}</h2>
                <p className="text-steel-600">{post.excerpt}</p>
              </div>
              <Link
                href={withLocale(locale, `/blog/${getBlogPostSlug(post)}`)}
                className="mt-auto text-brand font-semibold hover:text-brand-light"
              >
                {t.blog.readMore}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg border border-steel-200 text-steel-600 hover:border-brand hover:text-brand disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors duration-200 ${
                p === page
                  ? 'bg-brand text-white'
                  : 'border border-steel-200 text-steel-600 hover:border-brand hover:text-brand'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg border border-steel-200 text-steel-600 hover:border-brand hover:text-brand disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
