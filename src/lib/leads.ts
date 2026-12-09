import { createClient } from "@supabase/supabase-js";

// Where demo requests go: the `leads` table of the Sevra app's own database,
// which accepts inserts from anyone and lets no one read them.
//
// Deliberately NOT .env or src/integrations/supabase/: Lovable Cloud manages
// those for this project and rewrites them to point at its own backend, whose
// `leads` table nobody reads. Both values below are public (a publishable key is
// meant to ship in the browser). Don't change them.
const LEADS_URL = "https://cbkeuuudcqgfpdkwevto.supabase.co";
const LEADS_PUBLISHABLE_KEY = "sb_publishable_eTMUopqdnGd_SquV1jJvSw_jKjH4r4g";

export const leadsDb = createClient(LEADS_URL, LEADS_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
