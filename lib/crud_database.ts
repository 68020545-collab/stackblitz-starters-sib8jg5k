import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.CRUD_URL!;
const supabaseAnonKey = process.env.CRUD_KEY!;

export const CRUD_client = createClient(supabaseUrl, supabaseAnonKey);
