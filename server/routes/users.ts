import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { supabase } from '../lib/supabaseClient';

const router = Router();

// 使用者註冊
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: '請填寫必要欄位' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from('users')
      .insert({ name, email, phone, password_hash: passwordHash })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        return res.status(409).json({ success: false, error: '此電子郵件已被註冊' });
      }
      throw error;
    }

    const { password_hash, ...user } = data;
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 使用者登入
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: '請填寫帳號與密碼' });
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !data) {
      return res.status(401).json({ success: false, error: '帳號或密碼錯誤' });
    }

    const valid = await bcrypt.compare(password, data.password_hash);
    if (!valid) {
      return res.status(401).json({ success: false, error: '帳號或密碼錯誤' });
    }

    const { password_hash, ...user } = data;
    // 儲存到 session
    (req.session as any).userId = user.id;
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 取得使用者資訊
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, phone, address, line_id, facebook, avatar, bio, housing, other_pets, time_spent, created_at')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, error: '找不到此使用者' });

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 更新使用者資訊
router.put('/:id', async (req, res) => {
  try {
    const { name, email, phone, address, line_id, facebook, avatar, bio, housing, other_pets, time_spent } = req.body;

    const { data, error } = await supabase
      .from('users')
      .update({ name, email, phone, address, line_id, facebook, avatar, bio, housing, other_pets, time_spent })
      .eq('id', req.params.id)
      .select('id, name, email, phone, address, line_id, facebook, avatar, bio, housing, other_pets, time_spent, created_at')
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
