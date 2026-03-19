/**
 * 資料庫初始化腳本 - 建立預設管理員帳號和基礎資料
 * 使用方式: npx tsx server/seed.ts
 */
import bcrypt from 'bcryptjs';
import { supabase } from './lib/supabaseClient';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
  console.log('🌱 開始初始化資料庫...\n');

  // 1. 建立預設管理員帳號
  const adminPassword = 'admin';
  const adminHash = await bcrypt.hash(adminPassword, 10);

  const { data: existingAdmin } = await supabase
    .from('admin_users')
    .select('id')
    .eq('username', 'admin')
    .single();

  if (!existingAdmin) {
    const { error } = await supabase
      .from('admin_users')
      .insert({ username: 'admin', password_hash: adminHash });

    if (error) {
      console.error('❌ 建立管理員失敗:', error.message);
    } else {
      console.log('✅ 預設管理員已建立 (帳號: admin, 密碼: admin)');
    }
  } else {
    console.log('ℹ️  管理員帳號已存在，跳過建立');
  }

  // 2. 建立預設使用者
  const demoUserPassword = await bcrypt.hash('demo123', 10);
  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .eq('email', 'alex.johnson@example.com')
    .single();

  if (!existingUser) {
    const { data: newUser, error } = await supabase
      .from('users')
      .insert({
        name: 'Alex Johnson',
        email: 'alex.johnson@example.com',
        phone: '0912-345-678',
        address: '台北市信義區信義路五段7號',
        line_id: 'alex_j',
        facebook: 'Alex Johnson',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCq7nSXAZ5QeeaerT454fY_Brt3MsHdepUSPKE0KVz1rjpRzpCRF1Mohmh7TFQTwHtx_d1b5AyThN2qRQHjNNolJtNOpdTw2uruN6SDoc7tTB25h72wRNCVRdifvcX2L64KShxdbzWjp-Wik3iC3D1waz8BL6qZz2Extty-P6f4NNdBWhnOvcWbGlRI4IKlFSlPqDClppT8HfTgAC0aaLCZjE_0q2M2HNWnE1JsAiAUW73Or6EiCQ0qR_SUonTKgZFevrIDid6Y59M',
        bio: '追求簡約生活的動物愛好者',
        housing: '公寓/大樓',
        other_pets: '無',
        time_spent: '4-8 小時',
        password_hash: demoUserPassword
      })
      .select()
      .single();

    if (error) {
      console.error('❌ 建立示範使用者失敗:', error.message);
    } else {
      console.log('✅ 示範使用者已建立 (帳號: alex.johnson@example.com, 密碼: demo123)');

      // 3. 為示範使用者建立模擬申請記錄
      if (newUser) {
        // 取得寵物 ID
        const { data: pets } = await supabase.from('pets').select('id, name').limit(5);
        if (pets && pets.length >= 2) {
          await supabase.from('applications').insert([
            {
              user_id: newUser.id,
              pet_id: pets[0].id,
              applicant_name: 'Alex Johnson',
              applicant_phone: '0912-345-678',
              applicant_email: 'alex.johnson@example.com',
              applicant_address: '台北市信義區信義路五段7號',
              housing: '公寓/大樓',
              other_pets: '無',
              time_spent: '4-8 小時',
              status: 'pending'
            },
            {
              user_id: newUser.id,
              pet_id: pets[1].id,
              applicant_name: 'Alex Johnson',
              applicant_phone: '0912-345-678',
              applicant_email: 'alex.johnson@example.com',
              applicant_address: '台北市信義區信義路五段7號',
              housing: '公寓/大樓',
              other_pets: '無',
              time_spent: '4-8 小時',
              status: 'approved'
            }
          ]);
          console.log('✅ 示範申請記錄已建立');

          // 建立已領養記錄
          await supabase.from('adopted_pets').insert([
            { user_id: newUser.id, pet_id: pets[1].id, adopt_date: '2022-05-14' }
          ]);
          console.log('✅ 示範領養記錄已建立');
        }
      }
    }
  } else {
    console.log('ℹ️  示範使用者已存在，跳過建立');
  }

  console.log('\n🎉 資料庫初始化完成！');
}

seed().catch(console.error);
