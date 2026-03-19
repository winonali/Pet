import React from 'react';
import { useNavigate } from 'react-router-dom';

const mockApplications = [
  {
    id: 'a1',
    petName: '波波',
    petType: '米格魯',
    date: '2023/10/12',
    status: 'pending',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKSGpS9Hi7MGTiXaEdwAqgH0wM0tMRxVsc9BJ73DUYNtlcsBu5-ko-EfQdJ26fF8CDgMSD2c4cSP0dzsIL3aRG4x5cQYLIO93QeK6sXXZcq6qxddK53SGXE9ZZRpAQrJVjyp9hTm5tMI2K4pI-kR5l7CRk-LAQhnjkuFZnVJvA9WK8J32N-2m9qOvDCCDwvNCiq7UmJO83-iDJqOMqzFjDghJkcwOtOpjGEDzGeSbpwV2t6boc_JaZ8ZJ5ZOR8nKHS96Tq984D-Q'
  },
  {
    id: 'a2',
    petName: '咪咪',
    petType: '英短藍貓',
    date: '2023/09/28',
    status: 'approved',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8ZhvZ7CD07DFoN_IY7XR5zFzKVJzQOnbLwX1M88qSwnQmRFJZSV4wzvgdEgJEmZDMpRTZY0HZK8x1_jLSyp-1jDy2JmnNdVN4EFBDoG6r39kOUCVwmC9wM4_tjtPTtlHS0ToNay5ZwFPy-lEjxBUCHyHBKo021F3YT9YM6_6VUiGV48NsTQtD_Yz7sqgJ1_JaC5f-TJNiJ-YkEuvUWUIzq5LMucDkqOJInnVdHqzwG4_gRUbo-ztDQ8Ka3A9-tiHJ7grFpFsiZSY'
  },
  {
    id: 'a3',
    petName: '大黑',
    petType: '台灣犬',
    date: '2023/08/15',
    status: 'rejected',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHXG6H_S_qBfB3P_u-f_P9QG9pWwN0vY5k8R9z8L7M6j5I4H3G2F1E0D9C8B7A6Z5Y4X3W2V1U0T9S8R7Q6P5O4N3M2L1K0J9I8H7G6F5E4D3C2B1A'
  }
];

export default function Applications() {
  const navigate = useNavigate();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <div className="px-3 py-1 bg-warm-yellow/20 text-warm-yellow text-xs font-bold rounded-full">審核中</div>;
      case 'approved':
        return <div className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">已通過</div>;
      case 'rejected':
        return <div className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs font-bold rounded-full">未通過</div>;
      default:
        return null;
    }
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
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">已申請的毛孩</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="p-4">
        {mockApplications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-primary">assignment</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">目前沒有申請紀錄</h3>
            <p className="text-slate-500 text-sm max-w-[200px] mb-6">
              去探索頁面看看有沒有與你有緣的毛孩吧！
            </p>
            <button 
              onClick={() => navigate('/explore')}
              className="px-6 py-3 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              去探索
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {mockApplications.map(app => (
              <div key={app.id} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-neutral-soft dark:border-slate-700 shadow-sm">
                <div className="w-16 h-16 rounded-xl bg-center bg-cover" style={{backgroundImage: `url('${app.image}')`}}></div>
                <div className="flex-1">
                  <p className="text-slate-900 dark:text-slate-100 font-bold text-base mb-0.5">{app.petType} - {app.petName}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">申請日期: {app.date}</p>
                </div>
                <div>
                  {getStatusBadge(app.status)}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
