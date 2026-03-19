import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

import petsRouter from './routes/pets';
import usersRouter from './routes/users';
import applicationsRouter from './routes/applications';
import favoritesRouter from './routes/favorites';
import messagesRouter from './routes/messages';
import adminRouter from './routes/admin';

const app = express();
const PORT = process.env.SERVER_PORT || 80;

// 中介軟體
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'pet-adoption-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));
// 靜態檔案 - 供上傳圖片存取
app.use('/uploads', express.static(path.resolve(process.cwd(), 'public', 'uploads')));

// API 路由
app.use('/api/pets', petsRouter);
app.use('/api/users', usersRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/admin', adminRouter);

// 健康檢查
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 前端靜態檔案 (build 後的 dist 目錄)
const distPath = path.resolve(process.cwd(), 'dist');
app.use(express.static(distPath));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🐾 寵物領養平台已啟動: http://localhost${PORT === 80 || PORT === '80' ? '' : ':' + PORT}`);
  console.log(`📋 API: http://localhost${PORT === 80 || PORT === '80' ? '' : ':' + PORT}/api/health`);
  console.log(`🔧 後台管理: http://localhost${PORT === 80 || PORT === '80' ? '' : ':' + PORT}/admin`);
});
