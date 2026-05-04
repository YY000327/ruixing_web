# Ruixing compliant rebuild

This is a rebuilt Next.js site for Ruixing Metal Technology (Lianyungang) Co., Ltd.

The public copy is structured around:

- published company identity and contact information
- stainless steel product specifications
- inquiry-based quotations instead of fixed online prices
- privacy and website terms pages
- environment-driven analytics and ads tags

## Local development

```bash
npm install
npm run dev
```

## Environment variables

Set these only for the verified advertising or analytics account you are allowed to use:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_GOOGLE_ADS_ID=
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=
NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID=
```

The site works without Google tag variables.

Inquiry storage uses the existing Supabase project by default. Blog articles are
read from the copied `website_blog_posts` table, with local fallback content if
Supabase is unavailable.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://ciilwxtjbgddidwyhnue.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_INQUIRY_TABLE=customs
NEXT_PUBLIC_SUPABASE_BLOG_TABLE=website_blog_posts
```
