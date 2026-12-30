/**
 * Supabase settings. The site and the demo dashboard run without them; sign-in
 * and registration need both values in .env.local.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);

// Placeholders keep the client constructible, so the pages render without keys.
export const SUPABASE_URL = url || "http://127.0.0.1:54321";
export const SUPABASE_ANON_KEY = key || "not-configured";

/** The given message, or the real reason when no Supabase project is connected. */
export const authError = (message: string) =>
  supabaseConfigured ? message : "Ehhez Supabase-projekt kell, a README leírja a beállítást. A demó e nélkül is működik.";
