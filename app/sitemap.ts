import type { MetadataRoute } from 'next';
import { locales } from '../lib/i18n';
import { getBlogPostSlug } from '../lib/blog';
import { getAllProductSlugs } from '../lib/products';
import { buildAlternates, buildLocalizedUrl } from '../lib/seo';
import { fetchBlogPosts } from '../services/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const generatedAt = new Date();
  const staticPaths = ['', '/products', '/about', '/contact', '/vr', '/privacy', '/terms'];
  const pushEntry = (locale: string, path: string, lastModified: Date) => {
    const normalizedPath = path || '/';

    entries.push({
      url: buildLocalizedUrl(locale, normalizedPath),
      lastModified,
      alternates: buildAlternates(normalizedPath),
    });
  };

  locales.forEach((locale) => {
    staticPaths.forEach((path) => {
      pushEntry(locale, path, generatedAt);
    });

    getAllProductSlugs().forEach((slug) => {
      pushEntry(locale, `/products/${slug}`, generatedAt);
    });
  });

  const posts = await fetchBlogPosts();
  locales.forEach((locale) => {
    posts.forEach((post) => {
      pushEntry(locale, `/blog/${getBlogPostSlug(post)}`, generatedAt);
    });
  });

  return entries;
}
