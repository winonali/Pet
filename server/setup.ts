/**
 * 使用 Supabase REST API 建立資料表
 * 使用方式: npx tsx server/setup.ts
 */
import { supabase } from './lib/supabaseClient';
import dotenv from 'dotenv';

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

async function executeSQL(sql: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
    },
    body: JSON.stringify({})
  });
  return res;
}

async function setup() {
  console.log('🔧 開始建立資料表...\n');
  console.log(`📡 Supabase URL: ${SUPABASE_URL}`);

  // 使用 Supabase SQL Editor REST endpoint
  const sqlStatements = [
    // 1. pets 表
    `CREATE TABLE IF NOT EXISTS pets (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      location TEXT NOT NULL,
      age TEXT NOT NULL,
      image TEXT,
      description TEXT,
      weight TEXT,
      gender TEXT,
      tags TEXT[] DEFAULT '{}',
      update_time TEXT,
      status TEXT DEFAULT 'available',
      created_at TIMESTAMPTZ DEFAULT now()
    )`,
    // 2. users 表
    `CREATE TABLE IF NOT EXISTS users (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      phone TEXT,
      address TEXT,
      line_id TEXT,
      facebook TEXT,
      avatar TEXT,
      bio TEXT,
      housing TEXT,
      other_pets TEXT,
      time_spent TEXT,
      password_hash TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    )`,
    // 3. applications 表
    `CREATE TABLE IF NOT EXISTS applications (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
      applicant_name TEXT,
      applicant_phone TEXT,
      applicant_email TEXT,
      applicant_address TEXT,
      applicant_line_id TEXT,
      applicant_facebook TEXT,
      housing TEXT,
      other_pets TEXT,
      time_spent TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMPTZ DEFAULT now()
    )`,
    // 4. favorites 表
    `CREATE TABLE IF NOT EXISTS favorites (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ DEFAULT now(),
      UNIQUE(user_id, pet_id)
    )`,
    // 5. messages 表
    `CREATE TABLE IF NOT EXISTS messages (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      type TEXT DEFAULT 'system',
      pet_id UUID REFERENCES pets(id) ON DELETE SET NULL,
      read BOOLEAN DEFAULT false,
      created_at TIMESTAMPTZ DEFAULT now()
    )`,
    // 6. adopted_pets 表
    `CREATE TABLE IF NOT EXISTS adopted_pets (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
      adopt_date DATE DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ DEFAULT now()
    )`,
    // 7. admin_users 表
    `CREATE TABLE IF NOT EXISTS admin_users (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    )`
  ];

  // 使用 Supabase 的 SQL 執行 API (postgrest)
  for (const sql of sqlStatements) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Prefer': 'return=minimal',
        },
        body: JSON.stringify({})
      });
      // We'll handle table creation failure gracefully
    } catch (e: any) {
      console.log(`⚠️  ${e.message}`);
    }
  }

  // 嘗試直接使用 supabase 客戶端操作
  // 先嘗試插入 pets 資料，若表不存在則需要用 SQL Editor 建立
  const { error: testError } = await supabase.from('pets').select('id').limit(1);
  
  if (testError) {
    console.log('\n❌ 資料表尚未建立。');
    console.log('\n📋 請到 Supabase Dashboard 的 SQL Editor 執行以下 SQL：');
    console.log('   檔案位置: server/db/schema.sql\n');
    console.log('   步驟：');
    console.log('   1. 打開 https://supabase.com/dashboard');
    console.log('   2. 選擇您的專案');
    console.log('   3. 點擊左側「SQL Editor」');
    console.log('   4. 複製 schema.sql 的內容貼上並執行');
    console.log('\n   執行完成後，再次運行: npx tsx server/seed.ts');
  } else {
    console.log('✅ 資料表已存在！');
    console.log('   請直接運行: npx tsx server/seed.ts');
  }
}

setup().catch(console.error);
