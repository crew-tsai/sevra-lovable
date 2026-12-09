import { createClient } from "@supabase/supabase-js";

// Used for one thing: the demo request form inserts a row into `leads`.
// The website has no sign-in, so no session is kept.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
