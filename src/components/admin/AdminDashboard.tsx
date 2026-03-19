import { useState, useEffect } from 'react';

interface DashboardStats {
  totalPets: number;
  totalApplications: number;
  pendingApplications: number;
  approvedApplications: number;
  totalUsers: number;
  totalAdopted: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard', { credentials: 'include' })
      .then(r => r.json())
      .then(data => {
        if (data.success) setStats(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const cards = stats ? [
    { label: '寵物總數', value: stats.totalPets, icon: 'pets', color: 'bg-primary', iconBg: 'bg-primary/10', textColor: 'text-primary' },
    { label: '待審申請', value: stats.pendingApplications, icon: 'pending_actions', color: 'bg-warm-yellow', iconBg: 'bg-warm-yellow/10', textColor: 'text-warm-yellow' },
    { label: '已通過申請', value: stats.approvedApplications, icon: 'check_circle', color: 'bg-emerald-500', iconBg: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { label: '註冊使用者', value: stats.totalUsers, icon: 'group', color: 'bg-blue-500', iconBg: 'bg-blue-50', textColor: 'text-blue-600' },
    { label: '已領養數量', value: stats.totalAdopted, icon: 'home', color: 'bg-rose-500', iconBg: 'bg-rose-50', textColor: 'text-rose-600' },
    { label: '總申請數', value: stats.totalApplications, icon: 'assignment', color: 'bg-purple-500', iconBg: 'bg-purple-50', textColor: 'text-purple-600' },
  ] : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <p className="text-sm text-slate-500">載入中...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-olive-dark">儀表板</h1>
        <p className="text-sm text-slate-500 mt-1">查看平台的整體運營數據</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-olive-light/50 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                <span className={`material-symbols-outlined ${card.textColor} text-2xl`}>{card.icon}</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-olive-dark">{card.value}</p>
            <p className="text-sm text-slate-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
