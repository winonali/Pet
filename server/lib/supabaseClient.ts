import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.error('⚠️  缺少 SUPABASE_URL 或 SUPABASE_SERVICE_ROLE_KEY 環境變數');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
