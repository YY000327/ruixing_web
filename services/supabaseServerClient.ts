import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://ciilwxtjbgddidwyhnue.supabase.co';
const SUPABASE_SERVER_KEY =
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

export const isSupabaseServerConfigured = Boolean(SUPABASE_URL && SUPABASE_SERVER_KEY);

export const supabaseServer = isSupabaseServerConfigured
  ? createClient(SUPABASE_URL, SUPABASE_SERVER_KEY, {
      auth: {
        persistSession: false,
      },
    })
  : null;
