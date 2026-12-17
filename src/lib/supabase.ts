import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface EnquiryInsert {
  reference_id: string;
  full_name: string;
  company: string | null;
  email: string;
  phone: string;
  service: string;
  timeline: string;
  description: string;
  budget: string | null;
  reference_links: string | null;
}

/**
 * Returns a server-side Supabase client using the service role key.
 * Returns null if SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not configured yet.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
