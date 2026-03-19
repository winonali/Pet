-- =============================================
-- 寵物領養平台 - Supabase 資料庫 Schema
-- =============================================

-- 1. 寵物資料表
CREATE TABLE IF NOT EXISTS pets (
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
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'adopted', 'pending')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. 前端使用者
CREATE TABLE IF NOT EXISTS users (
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
);

-- 3. 領養申請
CREATE TABLE IF NOT EXISTS applications (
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
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. 收藏
CREATE TABLE IF NOT EXISTS favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, pet_id)
);

-- 5. 消息
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT DEFAULT 'system' CHECK (type IN ('system', 'application', 'match')),
  pet_id UUID REFERENCES pets(id) ON DELETE SET NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. 已領養記錄
CREATE TABLE IF NOT EXISTS adopted_pets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
  adopt_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. 後台管理員
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- 預設資料
-- =============================================

-- 插入預設寵物資料
INSERT INTO pets (id, name, type, location, age, image, description, weight, gender, tags, update_time, status) VALUES
  ('00000000-0000-0000-0000-000000000001', '波比 (Bobbi)', '西高地白梗', '台北市', '3歲', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-Pd2C90fR_dyZhyYzfFiXRpnJw12THQGTCOo-2TqLjA4hw1DZVc1q0L7gQd67qaMczvAGIiGn0fqGcRanCyTig_GbcZ6FWi3N2TecHthihz_uOHAXNohhCS512al4lTThzDXJkTRd-YilHVUPc-tQavOWj6MJiCGWmMwcQBzdd_n9S3ODtfvpuVO59-DJZxJBYIQKJcmEyNdNsNJubfeRjqCYu-oSWeuUgHmn4J_C7e-5YoCcK9p9URdTocScvqMj8xcRAikKaYA', '"活潑開朗的西高地白梗，充滿好奇心且對人極度友善，是家中的開心果..."', NULL, NULL, '{}', NULL, 'available'),
  ('00000000-0000-0000-0000-000000000002', '露露 (Lulu)', '米克斯', '台中市', '1歲', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbVgALi9eT_Ba5qfyFZGVr--O3xWQvrn_vEDfxlbApRYEEiC6If62gluZn0wCAavT93W9g8Jtcpflyr6ZL7J5CoUdb_ZM7EXc96_3fl-pnVGDPKkjT-rfSzFTj6OWyrcLhYWoIp-u5PNMMD3bOrvt0l_oM-ehvrbgFCYPuH-8AjcVFvfc97n03MoWQvAPNde6nTxra_uJTmZdWO2ZIYssJoWTaAqIVCDgPZPkf2BgdWAAn54EVM65BKU0QrBO0zyvqFyD5x5TxVzE', '"安靜的小紳士，喜歡待在窗邊看鳥，適合單身貴族租屋族。"', NULL, NULL, '{}', NULL, 'available'),
  ('00000000-0000-0000-0000-000000000003', '可可 (Coco)', '米格魯', '新北市', '2歲', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl0oxYYGS6rjg4mpUM6zYlHFUE1CauuPds4_t7U7C5h2G5Knn1VVIqd9877CpTx91JBe-IuCMsSWuqK6kVYS2rcFHPR3F6ged8MY4coH950nQDFsbAbf8C3-Sv9eKof2m7C-u4MH9-4BD8igiihdA5F4n_rD_8eTuNKqDvSekiG4AJurc1dDoTRHRdGEFbX7pSO7biHZ_TG8YPMS9MW-irfAHsmTGWCaE3pHBZxjfU0iCr1a_J6PUiFXGdljGHVU9lprLTm950J6Q', NULL, '8kg', '公', ARRAY['健康檢查通過'], '3小時前更新', 'available'),
  ('00000000-0000-0000-0000-000000000004', '橘子 (Tangerine)', '混種橘貓', '高雄市', '3個月', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDrDtfi4SukEwsSZ5u9NUGUoOBJjqVlTIivKCvuuTvYG55KYXBzk7cbTaUDqJGLPO15_EOiJX6Xu1CBcg98QdckVvrR2WGcaQ6TWeM8GVzykkk4uPl0g47k_W_In-v-Y-1NKy6JsvW0aqJjzHiAS26XPMyAQZzoO1dfQghn8E7FTFzQ3wsBINrNb3ns7QGjlWsQ5swoaH55hJmzvVMqGj73YN5er0Z_0e8n7jexRgkhO1Gcuh6rn0Nnu8O9MMPq-Ecvg6HRw7RiV8', NULL, '4kg', '母', ARRAY['已結紮', '已植晶片'], '昨天', 'available'),
  ('00000000-0000-0000-0000-000000000005', '麻糬 (Mochi)', '混種幼犬', '桃園市', '6個月', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHXG6H_S_qBfB3P_u-f_P9QG9pWwN0vY5k8R9z8L7M6j5I4H3G2F1E0D9C8B7A6Z5Y4X3W2V1U0T9S8R7Q6P5O4N3M2L1K0J9I8H7G6F5E4D3C2B1A', NULL, '5kg', '未定', ARRAY['室內飼養'], '2天前', 'available')
ON CONFLICT (id) DO NOTHING;

-- 插入預設管理員 (密碼: admin)
-- bcrypt hash of 'admin': $2a$10$... (will be inserted via server seed script)
