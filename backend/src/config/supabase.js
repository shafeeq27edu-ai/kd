const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })
    : null;

if (!supabase) {
  console.warn(
    '[Auth Warning] SUPABASE_URL or SUPABASE_ANON_KEY is not set in backend/.env. Admin endpoints will reject requests until configured.'
  );
}

module.exports = supabase;
