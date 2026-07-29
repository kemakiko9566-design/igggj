import { createBrowserClient } from '@supabase/ssr';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * True when both public env vars are present.
 * The whole app is built to degrade gracefully (demo mode) when this is false,
 * so the build never crashes and the site still renders without credentials.
 */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let browserClient: ReturnType<typeof createBrowserClient> | null = null;

/**
 * Returns a singleton browser Supabase client, or null when Supabase is not
 * configured. Callers MUST handle the null case (show a "configure Supabase"
 * notice instead of throwing).
 */
export function getSupabaseBrowser() {
  if (!isSupabaseConfigured) return null;
  if (!browserClient) {
    browserClient = createBrowserClient(SUPABASE_URL as string, SUPABASE_ANON_KEY as string);
  }
  return browserClient;
}
