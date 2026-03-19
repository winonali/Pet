import { useState, useEffect } from 'react';

interface Application {
  id: string;
  applicant_name: string;
  applicant_phone: string;
  applicant_email: string;
  applicant_address: string;
  applicant_line_id: string;
  applicant_facebook: string;
  housing: string;
  other_pets: string;
  time_spent: string;
  status: string;
  created_at: string;
  pets: { id: string; name: string; type: string; image: string } | null;
}

export default function AdminApplications() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Application | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const loadApps = () => {
    fetch('/api/admin/applications', { credentials: 'include' })
      .then(r => r.json())
      .then(data => { if (data.success) setApps(data.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadApps(); }, []);

  const handleStatusChange = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/applications/${id}/status`, {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (data.success) {
      loadApps();
      setSelected(null);
    } else alert(data.error);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-warm-yellow/20 text-warm-yellow">審核中</span>;
      case 'approved': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-primary/10 text-primary">已通過</span>;
      case 'rejected': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-200 text-slate-500">未通過</span>;
      default: return null;
    }
  };

  const filteredApps = filterStatus === 'all' ? apps : apps.filter(a => a.status === filterStatus);

  const formatDate = (d: string) => new Date(d).toLocaleDateString('zh-TW');

  if (loading) return <div className="flex items-center justify-center py-32"><svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-olive-dark">申請審核</h1>
          <p className="text-sm text-slate-500 mt-1">共 {apps.length} 份申請</p>
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterStatus === s ? 'bg-primary text-white shadow-sm' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}>
              {s === 'all' ? '全部' : s === 'pending' ? '待審核' : s === 'approved' ? '已通過' : '未通過'}
            </button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold">申請詳情</h3>
              <button onClick={() => setSelected(null)}><span className="material-symbols-outlined text-slate-400">close</span></button>
            </div>

            {/* Pet Info */}
            {selected.pets && (
              <div className="flex items-center gap-3 p-4 bg-olive-light/30 rounded-xl mb-5">
                <div className="w-14 h-14 rounded-xl bg-cover bg-center" style={{backgroundImage: `url('${selected.pets.image}')`}}/>
                <div>
                  <p className="font-bold text-olive-dark">{selected.pets.name}</p>
                  <p className="text-xs text-slate-500">{selected.pets.type}</p>
                </div>
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">申請人</span><span className="font-medium">{selected.applicant_name}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">電話</span><span className="font-medium">{selected.applicant_phone}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">Email</span><span className="font-medium">{selected.applicant_email || '-'}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">Line ID</span><span className="font-medium">{selected.applicant_line_id || '-'}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">Facebook</span><span className="font-medium">{selected.applicant_facebook || '-'}</span></div>
              <div className="border-b border-slate-100 pb-2"><span className="text-slate-500 block mb-1">地址</span><span className="font-medium">{selected.applicant_address}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">住宅類型</span><span className="font-medium">{selected.housing}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">其他寵物</span><span className="font-medium">{selected.other_pets || '無'}</span></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">陪伴時間</span><span className="font-medium">{selected.time_spent}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">申請日期</span><span className="font-medium">{formatDate(selected.created_at)}</span></div>
            </div>

            {selected.status === 'pending' && (
              <div className="flex gap-3 mt-6">
                <button onClick={() => handleStatusChange(selected.id, 'rejected')}
                  className="flex-1 py-3 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors text-sm">
                  拒絕申請
                </button>
                <button onClick={() => handleStatusChange(selected.id, 'approved')}
                  className="flex-1 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-sm">
                  通過申請
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Applications Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-olive-light/50 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-olive-light/30 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">寵物</th>
              <th className="px-4 py-4">申請人</th>
              <th className="px-4 py-4">聯絡電話</th>
              <th className="px-4 py-4">申請日期</th>
              <th className="px-4 py-4">狀態</th>
              <th className="px-4 py-4 text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-olive-light/30">
            {filteredApps.map(app => (
              <tr key={app.id} className="hover:bg-olive-light/10 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {app.pets?.image ? (
                      <div className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0" style={{backgroundImage: `url('${app.pets.image}')`}}/>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-olive-light shrink-0"/>
                    )}
                    <span className="font-bold text-sm">{app.pets?.name || '未知'}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{app.applicant_name}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{app.applicant_phone}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatDate(app.created_at)}</td>
                <td className="px-4 py-4">{getStatusBadge(app.status)}</td>
                <td className="px-4 py-4 text-center">
                  <button onClick={() => setSelected(app)} className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors" title="查看詳情">
                    <span className="material-symbols-outlined text-lg">visibility</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredApps.length === 0 && (
          <div className="text-center py-16 text-slate-400 text-sm">目前沒有{filterStatus === 'all' ? '' : '符合的'}申請紀錄</div>
        )}
      </div>
    </div>
  );
}
