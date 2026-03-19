import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', captcha: '' });
  const [captchaSvg, setCaptchaSvg] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loadCaptcha = async () => {
    try {
      const res = await fetch('/api/admin/captcha', { credentials: 'include' });
      const svg = await res.text();
      setCaptchaSvg(svg);
    } catch (e) {
      console.error('載入驗證碼失敗', e);
    }
  };

  useEffect(() => {
    // 檢查登入狀態
    fetch('/api/admin/check', { credentials: 'include' })
      .then(r => r.json())
      .then(data => {
        if (data.success) navigate('/admin/dashboard');
      })
      .catch(() => {});
    loadCaptcha();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        navigate('/admin/dashboard');
      } else {
        setError(data.error || '登入失敗');
        loadCaptcha();
        setForm(prev => ({ ...prev, captcha: '' }));
      }
    } catch (err) {
      setError('伺服器連線失敗');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e8f5e1] via-[#f0f8eb] to-[#fef9e7] p-4">
      <div className="w-full max-w-md">
        {/* Logo Area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary shadow-lg shadow-primary/30 mb-4">
            <span className="material-symbols-outlined text-white text-4xl fill-icon">pets</span>
          </div>
          <h1 className="text-3xl font-bold text-olive-dark font-display tracking-tight">後台管理系統</h1>
          <p className="text-sm text-primary/60 mt-2 font-medium">浪跡與發現 - 寵物領養平台</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-primary/10 border border-primary/10 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Alert */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <span className="material-symbols-outlined text-lg">error</span>
                {error}
              </div>
            )}

            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-olive-dark ml-1">管理員帳號</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/40 text-xl">person</span>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-olive-light bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-olive-dark placeholder:text-primary/30"
                  placeholder="請輸入帳號"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-olive-dark ml-1">密碼</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/40 text-xl">lock</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-olive-light bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-olive-dark placeholder:text-primary/30"
                  placeholder="請輸入密碼"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            {/* Captcha */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-olive-dark ml-1">驗證碼</label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/40 text-xl">verified_user</span>
                  <input
                    type="text"
                    value={form.captcha}
                    onChange={(e) => setForm({ ...form, captcha: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-olive-light bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-olive-dark placeholder:text-primary/30"
                    placeholder="輸入驗證碼"
                    maxLength={6}
                    required
                  />
                </div>
                <div
                  className="flex-shrink-0 w-[150px] h-[50px] bg-olive-light rounded-xl overflow-hidden cursor-pointer border border-primary/10 hover:border-primary/30 transition-colors flex items-center justify-center"
                  onClick={loadCaptcha}
                  title="點擊刷新驗證碼"
                  dangerouslySetInnerHTML={{ __html: captchaSvg }}
                />
              </div>
              <p className="text-xs text-primary/40 ml-1">看不清楚？點擊圖片刷新驗證碼</p>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 font-bold rounded-xl text-white shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 ${
                isLoading ? 'bg-primary/60 cursor-not-allowed' : 'bg-primary hover:bg-primary/90 active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  登入中...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-xl">login</span>
                  登入管理後台
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-primary/40 mt-6">
          © 2024 浪跡與發現 寵物領養平台 — 後台管理系統
        </p>
      </div>
    </div>
  );
}
