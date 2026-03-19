import { Router } from 'express';
import { supabase } from '../lib/supabaseClient';

const router = Router();

// 取得使用者消息
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ success: false, error: '缺少 userId 參數' });
    }

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data: data || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 發送消息
router.post('/', async (req, res) => {
  try {
    const { user_id, title, content, type, pet_id } = req.body;
    if (!user_id || !title || !content) {
      return res.status(400).json({ success: false, error: '缺少必要欄位' });
    }

    const { data, error } = await supabase
      .from('messages')
      .insert({
        user_id,
        title,
        content,
        type: type || 'system',
        pet_id: pet_id || null,
        read: false
      })
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 標為已讀
router.put('/:id/read', async (req, res) => {
  try {
    const { error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('id', req.params.id);

    if (error) throw error;

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 全部標為已讀
router.put('/read-all', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ success: false, error: '缺少 userId 參數' });
    }

    const { error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('user_id', userId)
      .eq('read', false);

    if (error) throw error;

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
