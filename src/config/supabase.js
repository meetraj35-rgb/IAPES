import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.REACT_APP_SUPABASE_URL;

const supabaseKey =
  process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

console.log("Supabase URL exists:", !!supabaseUrl);
console.log("Supabase Key exists:", !!supabaseKey);

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

export default supabase;