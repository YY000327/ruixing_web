import { getBlogIdFromSlug, getBlogPostSlug } from '../lib/blog';
import { supabaseServer } from './supabaseServerClient';

export type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  date?: string | null;
  read_time?: string | null;
  category?: string | null;
  image?: string | null;
  image_alt?: string | null;
  content?: string | null;
};

const LOCAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 101,
    title: 'How to Prepare a Stainless Steel RFQ',
    excerpt:
      'A practical checklist for sending grade, size, finish, quantity, packing and destination details before requesting a quote.',
    date: 'Apr 28, 2026',
    read_time: '4 min read',
    category: 'Sourcing',
    image: '/image/stainless_plate.jpg',
    image_alt: 'Stainless steel sheets stacked for inspection',
    content: `
## Start with the exact material grade

A useful stainless steel request starts with the grade and standard. For example, a buyer may ask for 304 according to ASTM A240, or 316L according to EN 10088. If the final market has a required standard, include it in the first message.

## Confirm dimensions and tolerance

For sheet and coil orders, include thickness, width, length or coil ID, and the acceptable tolerance. For pipe orders, include outside diameter, wall thickness, length, and whether the pipe is welded or seamless.

## Include finish and protection

Surface finish affects both production route and packing. Common options include 2B, BA, No.4, hairline, brushed and mirror. If the material needs PVC film, laser film, paper interleaving or edge protection, include that in the RFQ.

## Add quantity and destination

Quotations depend on quantity, packing and delivery route. Include metric tons, pieces, bundles or coils, plus destination port or delivery location. If you need FOB, CIF, CFR or another trade term, state it clearly.

## Ask for documents early

If your project requires mill test certificates, PMI, third-party inspection, heat number marking or special packing photos, mention it before the quotation is prepared. This avoids later changes that can affect lead time and cost.
`,
  },
  {
    id: 102,
    title: '304 vs 316L Stainless Steel for Buyers',
    excerpt:
      'A concise comparison of corrosion resistance, application environment and common purchasing tradeoffs.',
    date: 'Apr 22, 2026',
    read_time: '5 min read',
    category: 'Materials',
    image: '/image/stainless_coil.jpg',
    image_alt: 'Stainless steel coil in warehouse',
    content: `
## The main difference

304 and 316L are both austenitic stainless steels, but 316L includes molybdenum. That chemistry helps improve resistance to chloride exposure and pitting corrosion.

## When 304 is often enough

304 is widely used for kitchen equipment, indoor panels, cabinets, tanks, appliance parts and general fabrication. It is usually the practical choice when the environment is mild and cost control matters.

## When 316L is preferred

316L is commonly selected for coastal environments, salt spray exposure, cleaning chemicals, food processing, sanitary equipment and chemical handling. It is also useful where welded assemblies need lower carbon content.

## How to request a comparison

When asking a supplier to compare 304 and 316L, provide the application environment, cleaning method, expected service life, fabrication process and budget target. The right choice depends on use conditions, not only grade name.
`,
  },
  {
    id: 103,
    title: 'Export Packing Points for Stainless Steel Coils and Pipes',
    excerpt:
      'What buyers should confirm before shipping stainless sheets, coils and pipes by container.',
    date: 'Apr 16, 2026',
    read_time: '4 min read',
    category: 'Logistics',
    image: '/image/coils.jpg',
    image_alt: 'Stainless steel coils prepared for export handling',
    content: `
## Packing should match the route

Export packing for stainless steel should be selected according to transport distance, container loading plan, product shape and surface finish. Appearance-focused material needs stronger surface protection than general industrial stock.

## Sheet and coil packing

Sheets may require wooden pallets, moisture barrier paper, edge protection and protective film. Coils may be packed eye-to-sky or eye-to-wall with steel strapping, waterproof wrapping and skid support.

## Pipe packing

Pipes are often packed in bundles with woven bags or plastic sleeves. End caps, size tags and bundle labels help the buyer identify material after arrival. High-finish decorative tube may need extra sleeve or crate protection.

## Documents and inspection

Before shipment, confirm packing list, commercial invoice, mill test certificate and any inspection report. Buyers can also request loading photos or package marking details for receiving control.
`,
  },
];

const BLOG_TABLE = process.env.NEXT_PUBLIC_SUPABASE_BLOG_TABLE || 'website_blog_posts';

const fetchBlogPostsFromSupabase = async (): Promise<BlogPost[]> => {
  if (!supabaseServer) {
    return LOCAL_BLOG_POSTS;
  }

  const { data, error } = await supabaseServer
    .from(BLOG_TABLE)
    .select('id,title,excerpt,date,read_time,category,image,image_alt,content')
    .order('date', { ascending: false, nullsFirst: false })
    .order('id', { ascending: false });

  if (error) {
    console.error(`Blog fetch fallback: unable to read ${BLOG_TABLE}.`, error);
    return LOCAL_BLOG_POSTS;
  }

  return data && data.length > 0 ? data : LOCAL_BLOG_POSTS;
};

export const fetchBlogPosts = async (): Promise<BlogPost[]> => fetchBlogPostsFromSupabase();

export const fetchBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  const id = getBlogIdFromSlug(slug);

  if (id === null) {
    return null;
  }

  return LOCAL_BLOG_POSTS.find((entry) => entry.id === id) || null;
};
