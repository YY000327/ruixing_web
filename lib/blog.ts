import type { BlogPost } from '../services/blog';
import { getTranslations, type Locale } from './i18n';

const slugifySegment = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const getBlogPostSlug = (post: Pick<BlogPost, 'id' | 'title'>) => {
  const titleSlug = slugifySegment(post.title || '');
  return titleSlug.length > 0 ? `${titleSlug}-${post.id}` : `article-${post.id}`;
};

export const getBlogIdFromSlug = (slug: string) => {
  const match = slug.match(/-(\d+)$/);
  return match ? Number(match[1]) : null;
};

export const getLocalizedBlogPosts = (locale: Locale, posts: BlogPost[]): BlogPost[] => {
  if (locale === 'en') {
    return posts;
  }

  const translatedPosts = getTranslations(locale).blog.posts;

  return posts.map((post, index) => {
    const translated = translatedPosts[index] as
      | {
          title?: string;
          excerpt?: string;
          date?: string;
          readTime?: string;
          category?: string;
          image?: string;
          imageAlt?: string;
          content?: readonly string[];
        }
      | undefined;
    if (!translated) {
      return post;
    }

    return {
      ...post,
      title: translated.title || post.title,
      excerpt: translated.excerpt || post.excerpt,
      date: translated.date || post.date,
      read_time: translated.readTime || post.read_time,
      category: translated.category || post.category,
      image: translated.image || post.image,
      image_alt: translated.imageAlt || post.image_alt,
      content: Array.isArray(translated.content) ? translated.content.join('\n\n') : post.content,
    };
  });
};
