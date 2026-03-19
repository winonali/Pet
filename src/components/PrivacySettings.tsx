import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PrivacySettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    publicProfile: true,
    showContactInfo: false,
    allowMessages: true,
    dataSharing: false,
    activityTracking: true
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="pb-10 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-neutral-soft dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <button 
            className="text-slate-900 dark:text-slate-100 p-2 hover:bg-primary/10 rounded-full transition-colors"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined block">arrow_back</span>
          </button>
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">隱私設定</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="p-6 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-primary pl-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">個人檔案設定</h2>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-neutral-soft dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">公開個人檔案</h3>
                <p className="text-xs text-slate-500 mt-1">允許其他使用者或中途之家查看您的基本資料</p>
              </div>
              <button 
                onClick={() => handleToggle('publicProfile')}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.publicProfile ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.publicProfile ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="h-px bg-neutral-soft dark:bg-slate-700 w-full"></div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">顯示聯絡資訊</h3>
                <p className="text-xs text-slate-500 mt-1">在您的公開檔案中顯示 Email 與電話號碼</p>
              </div>
              <button 
                onClick={() => handleToggle('showContactInfo')}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.showContactInfo ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.showContactInfo ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-primary pl-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">通訊與資料設定</h2>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-neutral-soft dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">接收推播通知</h3>
                <p className="text-xs text-slate-500 mt-1">允許應用程式發送新消息與申請進度通知</p>
              </div>
              <button 
                onClick={() => handleToggle('allowMessages')}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.allowMessages ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.allowMessages ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="h-px bg-neutral-soft dark:bg-slate-700 w-full"></div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">活動追蹤</h3>
                <p className="text-xs text-slate-500 mt-1">幫助我們根據您的瀏覽紀錄推薦更適合的毛孩</p>
              </div>
              <button 
                onClick={() => handleToggle('activityTracking')}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.activityTracking ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.activityTracking ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        <div className="pt-6">
          <button className="w-full py-4 text-red-500 font-bold bg-red-50 dark:bg-red-900/10 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors">
            刪除帳號與所有資料
          </button>
        </div>
      </main>
    </div>
  );
}
