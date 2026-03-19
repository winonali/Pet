import { Router } from 'express';
import { supabase } from '../lib/supabaseClient';

const router = Router();

// 取得使用者的領養申請
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    let query = supabase
      .from('applications')
      .select('*, pets(id, name, type, image)')
      .order('created_at', { ascending: false });

    if (userId && typeof userId === 'string') {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json({ success: true, data: data || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 提交領養申請
router.post('/', async (req, res) => {
  try {
    const {
      user_id, pet_id,
      applicant_name, applicant_phone, applicant_email, applicant_address,
      applicant_line_id, applicant_facebook,
      housing, other_pets, time_spent
    } = req.body;

    if (!pet_id || !applicant_name || !applicant_phone || !applicant_address) {
      return res.status(400).json({ success: false, error: '請填寫必填欄位' });
    }

    const { data, error } = await supabase
      .from('applications')
      .insert({
        user_id: user_id || null,
        pet_id,
        applicant_name,
        applicant_phone,
        applicant_email,
        applicant_address,
        applicant_line_id,
        applicant_facebook,
        housing,
        other_pets,
        time_spent,
        status: 'pending'
      })
      .select('*, pets(id, name, type, image)')
      .single();

    if (error) throw error;

    // 自動發送系統消息
    if (user_id) {
      const petName = data.pets?.name || '毛孩';
      await supabase.from('messages').insert({
        user_id,
        title: '領養申請已送出！',
        content: `您對 ${petName} 的領養申請已成功送出，工作人員將於 3-5 個工作天內聯繫您。`,
        type: 'application',
        pet_id,
        read: false
      });
    }

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 更新申請狀態（後台用）
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: '無效的狀態值' });
    }

    const { data, error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', req.params.id)
      .select('*, pets(id, name, type, image)')
      .single();

    if (error) throw error;

    // 發送通知給申請人
    if (data.user_id) {
      const petName = data.pets?.name || '毛孩';
      const statusText = status === 'approved' ? '已通過' : '未通過';
      const content = status === 'approved'
        ? `恭喜您！您對 ${petName} 的領養申請已經通過審核。中途之家將會盡快與您聯繫安排面談時間，請留意您的手機來電。`
        : `很遺憾，您對 ${petName} 的領養申請未通過審核。您可以嘗試申請其他毛孩。`;

      await supabase.from('messages').insert({
        user_id: data.user_id,
        title: `領養申請${statusText}`,
        content,
        type: 'application',
        pet_id: data.pet_id,
        read: false
      });
    }

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
