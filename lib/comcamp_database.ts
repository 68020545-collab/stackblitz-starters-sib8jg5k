import { createClient } from '@supabase/supabase-js';

const supabasePhayaoUrl = 'https://dyajvbmizvhhiupumkck.supabase.co';
const supabasePhayaoKey = 'sb_publishable_EiS8qQPZZSrY2WK5O6OdHg_aO9f8mEj';

export const Comcamp_client = createClient(
  supabasePhayaoUrl,
  supabasePhayaoKey
);
