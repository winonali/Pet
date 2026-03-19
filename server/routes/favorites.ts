import { Router } from 'express';
import { supabase } from '../lib/supabaseClient';

const router = Router();

// 取得使用者收藏
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ success: false, error: '缺少 userId 參數' });
    }

    const { data, error } = await supabase
      .from('favorites')
      .select('*, pets(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    // 回傳寵物列表
    const pets = (data || []).map((f: any) => ({ ...f.pets, favoriteId: f.id }));
    res.json({ success: true, data: pets });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 添加收藏
router.post('/', async (req, res) => {
  try {
    const { user_id, pet_id } = req.body;
    if (!user_id || !pet_id) {
      return res.status(400).json({ success: false, error: '缺少必要參數' });
    }

    const { data, error } = await supabase
      .from('favorites')
      .insert({ user_id, pet_id })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        return res.status(409).json({ success: false, error: '已經收藏過此寵物' });
      }
      throw error;
    }

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 取消收藏（by pet_id + user_id）
router.delete('/', async (req, res) => {
  try {
    const { user_id, pet_id } = req.query;
    if (!user_id || !pet_id) {
      return res.status(400).json({ success: false, error: '缺少必要參數' });
    }

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user_id as string)
      .eq('pet_id', pet_id as string);

    if (error) throw error;

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
