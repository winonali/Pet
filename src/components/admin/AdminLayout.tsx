import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [admin, setAdmin] = useState<{ username: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetch('/api/admin/check', { credentials: 'include' })
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setAdmin(data.data);
        } else {
          navigate('/admin');
        }
      })
      .catch(() => navigate('/admin'));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    navigate('/admin');
  };

  const navItems = [
    { path: '/admin/dashboard', icon: 'dashboard', label: '儀表板' },
    { path: '/admin/pets', icon: 'pets', label: '寵物管理' },
    { path: '/admin/applications', icon: 'assignment', label: '申請審核' },
  ];

  if (!admin) return null;

  return (
    <div className="min-h-screen bg-[#f5f7f3] flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-olive-light shadow-sm transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-olive-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined fill-icon">pets</span>
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <h2 className="text-sm font-bold text-olive-dark truncate">寵物領養平台</h2>
                <p className="text-[10px] text-primary/50 font-medium">管理後台</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                location.pathname === item.path
                  ? 'bg-primary/10 text-primary shadow-sm'
                  : 'text-slate-600 hover:bg-olive-light/50 hover:text-olive-dark'
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${location.pathname === item.path ? 'fill-icon' : ''}`}>{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-olive-light">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-olive-light/50 transition-all text-sm"
          >
            <span className="material-symbols-outlined text-xl">{sidebarOpen ? 'chevron_left' : 'chevron_right'}</span>
            {sidebarOpen && <span>收合側欄</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-olive-light px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-primary text-sm hover:underline flex items-center gap-1" target="_blank">
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              前台首頁
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-sm">admin_panel_settings</span>
              </div>
              <span className="text-sm font-medium text-olive-dark">{admin.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-sm">logout</span>
              登出
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
