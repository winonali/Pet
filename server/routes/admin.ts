import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { supabase } from '../lib/supabaseClient';
import { generateCaptcha } from '../lib/captcha';

// 確保上傳目錄存在
const uploadDir = path.resolve(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer 設定
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `pet_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, name);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowed = /\.(jpg|jpeg|png|gif|webp|svg)$/i;
    if (allowed.test(path.extname(file.originalname))) {
      cb(null, true);
    } else {
      cb(new Error('僅支援 JPG、PNG、GIF、WebP、SVG 格式'));
    }
  }
});

const router = Router();

// 圖片上傳
router.post('/upload', upload.single('image'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: '未選擇檔案' });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ success: true, data: { url: imageUrl } });
});

// 產生驗證碼
router.get('/captcha', (req: Request, res: Response) => {
  const captcha = generateCaptcha();
  (req.session as any).captcha = captcha.text;
  res.type('svg').send(captcha.svg);
});

// 管理員登入
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password, captcha } = req.body;

    // 驗證碼檢查
    const sessionCaptcha = (req.session as any).captcha;
    if (!captcha || !sessionCaptcha || captcha.toLowerCase() !== sessionCaptcha.toLowerCase()) {
      return res.status(400).json({ success: false, error: '驗證碼錯誤' });
    }
    // 清除已用驗證碼
    (req.session as any).captcha = null;

    if (!username || !password) {
      return res.status(400).json({ success: false, error: '請填寫帳號與密碼' });
    }

    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('username', username)
      .single();

    if (error || !data) {
      return res.status(401).json({ success: false, error: '帳號或密碼錯誤' });
    }

    const valid = await bcrypt.compare(password, data.password_hash);
    if (!valid) {
      return res.status(401).json({ success: false, error: '帳號或密碼錯誤' });
    }

    (req.session as any).adminId = data.id;
    (req.session as any).adminUsername = data.username;

    res.json({ success: true, data: { id: data.id, username: data.username } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 管理員登出
router.post('/logout', (req: Request, res: Response) => {
  (req.session as any).adminId = null;
  (req.session as any).adminUsername = null;
  res.json({ success: true });
});

// 檢查管理員登入狀態
router.get('/check', (req: Request, res: Response) => {
  if ((req.session as any).adminId) {
    res.json({
      success: true,
      data: {
        id: (req.session as any).adminId,
        username: (req.session as any).adminUsername
      }
    });
  } else {
    res.status(401).json({ success: false, error: '未登入' });
  }
});

// 管理後台中介軟體 - 驗證是否已登入
function requireAdmin(req: Request, res: Response, next: any) {
  if (!(req.session as any).adminId) {
    return res.status(401).json({ success: false, error: '請先登入管理後台' });
  }
  next();
}

// 後台儀表板統計
router.get('/dashboard', requireAdmin, async (req: Request, res: Response) => {
  try {
    const [petsResult, appsResult, usersResult, adoptedResult] = await Promise.all([
      supabase.from('pets').select('id', { count: 'exact' }),
      supabase.from('applications').select('id, status', { count: 'exact' }),
      supabase.from('users').select('id', { count: 'exact' }),
      supabase.from('adopted_pets').select('id', { count: 'exact' }),
    ]);

    // 統計各狀態申請數
    const pendingApps = (appsResult.data || []).filter((a: any) => a.status === 'pending').length;
    const approvedApps = (appsResult.data || []).filter((a: any) => a.status === 'approved').length;

    res.json({
      success: true,
      data: {
        totalPets: petsResult.count || 0,
        totalApplications: appsResult.count || 0,
        pendingApplications: pendingApps,
        approvedApplications: approvedApps,
        totalUsers: usersResult.count || 0,
        totalAdopted: adoptedResult.count || 0,
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 後台寵物管理 - 列表
router.get('/pets', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 新增寵物
router.post('/pets', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { name, type, location, age, image, description, weight, gender, tags, status } = req.body;
    if (!name || !type || !location || !age) {
      return res.status(400).json({ success: false, error: '請填寫必要欄位' });
    }

    const { data, error } = await supabase
      .from('pets')
      .insert({ name, type, location, age, image, description, weight, gender, tags: tags || [], status: status || 'available' })
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 編輯寵物
router.put('/pets/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { name, type, location, age, image, description, weight, gender, tags, status } = req.body;

    const { data, error } = await supabase
      .from('pets')
      .update({ name, type, location, age, image, description, weight, gender, tags, status })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 刪除寵物
router.delete('/pets/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { error } = await supabase
      .from('pets')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 後台查看所有申請
router.get('/applications', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*, pets(id, name, type, image)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 後台更新申請狀態
router.put('/applications/:id/status', requireAdmin, async (req: Request, res: Response) => {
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

    // 發送通知
    if (data.user_id) {
      const petName = data.pets?.name || '毛孩';
      const statusText = status === 'approved' ? '已通過' : '未通過';
      const content = status === 'approved'
        ? `恭喜您！您對 ${petName} 的領養申請已經通過審核。中途之家將會盡快與您聯繫安排面談時間。`
        : `很遺憾，您對 ${petName} 的領養申請未通過審核。`;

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
