import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from './BottomNav';
import { Message, getMessages, markAllAsRead, markAsRead } from '../utils/messages';
import { PET_DB } from '../utils/favorites';

export default function Messages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setMessages(getMessages());
  }, []);

  const handleMarkAllRead = () => {
    markAllAsRead();
    setMessages(getMessages());
  };

  const handleMessageClick = (msg: Message) => {
    if (!msg.read) {
      markAsRead(msg.id);
      setMessages(getMessages());
    }
    if (msg.petId) {
      navigate(`/pet/${msg.petId}`);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} 分鐘前`;
    if (diffHours < 24) return `${diffHours} 小時前`;
    if (diffDays === 1) return '昨天';
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-40 border-b border-neutral-soft dark:border-slate-800 flex justify-between items-end">
        <h1 className="text-2xl font-bold tracking-tight text-text-main dark:text-slate-100 font-display">消息</h1>
        {messages.some(m => !m.read) && (
          <button 
            onClick={handleMarkAllRead}
            className="text-xs font-medium text-primary hover:text-primary/80 transition-colors"
          >
            全部標為已讀
          </button>
        )}
      </header>
      
      <div className="p-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-primary">chat</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">目前沒有新消息</h3>
            <p className="text-slate-500 text-sm max-w-[200px]">
              當您申請領養或有中途之家與您聯繫時，消息會顯示在這裡。
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => {
              const pet = msg.petId ? PET_DB[msg.petId] : null;
              return (
                <div 
                  key={msg.id}
                  onClick={() => handleMessageClick(msg)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    msg.read 
                      ? 'bg-white dark:bg-slate-800 border-neutral-soft dark:border-slate-700 opacity-80' 
                      : 'bg-primary/5 dark:bg-primary/10 border-primary/20 shadow-sm'
                  }`}
                >
                  <div className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      {pet ? (
                        <div 
                          className="w-12 h-12 rounded-full bg-cover bg-center ring-2 ring-white dark:ring-slate-800"
                          style={{ backgroundImage: `url('${pet.image}')` }}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center ring-2 ring-white dark:ring-slate-800">
                          <span className="material-symbols-outlined">notifications</span>
                        </div>
                      )}
                      {!msg.read && (
                        <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`text-sm font-bold truncate pr-2 ${msg.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-slate-100'}`}>
                          {msg.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap flex-shrink-0 mt-0.5">
                          {formatDate(msg.date)}
                        </span>
                      </div>
                      <p className={`text-xs line-clamp-2 leading-relaxed ${msg.read ? 'text-slate-500 dark:text-slate-400' : 'text-slate-600 dark:text-slate-300 font-medium'}`}>
                        {msg.content}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
