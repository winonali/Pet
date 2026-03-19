import { Router } from 'express';
import { supabase } from '../lib/supabaseClient';

const router = Router();

// 取得所有寵物列表
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = supabase.from('pets').select('*').order('created_at', { ascending: false });

    if (status && typeof status === 'string') {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) throw error;

    // 前端搜尋過濾
    let pets = data || [];
    if (search && typeof search === 'string') {
      const term = search.toLowerCase();
      pets = pets.filter((p: any) =>
        p.name.toLowerCase().includes(term) ||
        p.type.toLowerCase().includes(term) ||
        p.location.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term)) ||
        (p.tags && p.tags.some((tag: string) => tag.toLowerCase().includes(term)))
      );
    }

    res.json({ success: true, data: pets });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 取得單隻寵物詳情
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, error: '找不到此寵物' });

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
