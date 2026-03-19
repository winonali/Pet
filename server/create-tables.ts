/**
 * 透過 Supabase HTTP API 直接建立資料表
 */
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createTables() {
  console.log('🔧 透過 Supabase API 建立資料表...\n');

  // 讀取 SQL 檔案
  const sqlContent = fs.readFileSync(path.join(__dirname, 'db', 'schema.sql'), 'utf-8');

  // 使用 Supabase 的 PostgreSQL HTTP 端點
  // 方法1: 嘗試使用 /rest/v1/rpc 呼叫
  // 方法2: 直接使用 pg-meta API

  // 嘗試使用 pg-meta endpoint (management API)
  const response = await fetch(`${SUPABASE_URL}/pg/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
    },
    body: JSON.stringify({ query: sqlContent })
  });

  if (response.ok) {
    const result = await response.json();
    console.log('✅ SQL 執行成功！', result);
    return;
  }

  // 另一嘗試：使用 SQL query endpoint
  const response2 = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Prefer': 'return=representation',
    },
    body: JSON.stringify({ sql: sqlContent })
  });

  if (response2.ok) {
    console.log('✅ SQL 執行成功！');
    return;
  }

  // 如果都失敗，提示用戶手動操作
  console.log('⚠️  無法自動建立資料表。');
  console.log('\n請手動到 Supabase Dashboard 執行 SQL：');
  console.log(`   1. 打開 ${SUPABASE_URL.replace('.supabase.co', '.supabase.com')}`);
  console.log('   2. 點擊左側 "SQL Editor"');
  console.log('   3. 複製以下 SQL 檔案的內容並執行：');
  console.log(`   📄 ${path.join(__dirname, 'db', 'schema.sql')}\n`);
  
  // 將 SQL 印出來方便複製
  console.log('='.repeat(60));
  console.log(sqlContent);
  console.log('='.repeat(60));
}

createTables().catch(console.error);
