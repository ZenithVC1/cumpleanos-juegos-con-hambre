import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export function hasSupabaseConfig(
  url = supabaseUrl,
  key = supabasePublishableKey,
) {
  return Boolean(url && key);
}

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!hasSupabaseConfig()) {
    throw new Error(
      'Supabase no está configurado.',
    );
  }

  if (!client) {
    client = createClient(
      supabaseUrl,
      supabasePublishableKey,
    );
  }

  return client;
}