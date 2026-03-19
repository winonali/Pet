import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getUnreadCount } from '../utils/messages';

export default function BottomNav() {
  const location = useLocation();
  const path = location.pathname;
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Update unread count when path changes (e.g., after reading a message)
    setUnreadCount(getUnreadCount());
  }, [path]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto backdrop-blur-md border-t border-neutral-soft px-6 py-3 z-50 bg-zinc-50 dark:bg-zinc-950 shadow-[0_-8px_30px_rgb(0,0,0,0.06)]">
      <div className="flex items-center justify-between">
        <Link to="/" className={`flex flex-col items-center gap-1 ${path === '/' ? 'text-primary' : 'text-primary/40 hover:text-primary'} transition-colors`}>
          <span className={`material-symbols-outlined ${path === '/' ? 'fill-icon' : ''}`}>home</span>
          <span className="text-[10px] font-bold">首頁</span>
        </Link>
        <Link to="/explore" className={`flex flex-col items-center gap-1 ${path === '/explore' ? 'text-primary' : 'text-primary/40 hover:text-primary'} transition-colors`}>
          <span className={`material-symbols-outlined ${path === '/explore' ? 'fill-icon' : ''}`}>travel_explore</span>
          <span className="text-[10px] font-medium">探索</span>
        </Link>
        <div className="relative -top-6">
          <Link to="/apply" className="bg-primary w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/40 ring-4 ring-background-light">
            <span className="material-symbols-outlined text-3xl">add</span>
          </Link>
        </div>
        <Link to="/messages" className={`relative flex flex-col items-center gap-1 ${path === '/messages' ? 'text-primary' : 'text-primary/40 hover:text-primary'} transition-colors`}>
          <div className="relative">
            <span className={`material-symbols-outlined ${path === '/messages' ? 'fill-icon' : ''}`}>chat</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white ring-2 ring-white dark:ring-zinc-950">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">消息</span>
        </Link>
        <Link to="/profile" className={`flex flex-col items-center gap-1 ${path === '/profile' ? 'text-primary' : 'text-primary/40 hover:text-primary'} transition-colors`}>
          <span className={`material-symbols-outlined ${path === '/profile' ? 'fill-icon' : ''}`}>person</span>
          <span className="text-[10px] font-medium">我的</span>
        </Link>
      </div>
    </nav>
  );
}
