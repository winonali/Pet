import React from 'react';
import { useNavigate } from 'react-router-dom';

const mockAdopted = [
  {
    id: 'ad1',
    petName: '黑寶',
    petType: '米克斯',
    adoptDate: '2022/05/14',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHXG6H_S_qBfB3P_u-f_P9QG9pWwN0vY5k8R9z8L7M6j5I4H3G2F1E0D9C8B7A6Z5Y4X3W2V1U0T9S8R7Q6P5O4N3M2L1K0J9I8H7G6F5E4D3C2B1A'
  },
  {
    id: 'ad2',
    petName: '小白',
    petType: '博美',
    adoptDate: '2021/11/03',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXtQGr6VutIVgXkXz7CBj0QWjnyAzx_HAUTrgIHBNRqlN70kiGvihOveMJWQs2Pztq03VCQgyG_5RN_RzQqhykCKLmZ5UhMhewRMyDhM6RRp0YrN5lu7zTUYeeoI7y0PMdi8TJR_YDkJMumzw1I_8a7QHflK-buMgYexL9G45NacMuUPDg3MQzJOsmoMfZUxUGpn5YYNs8jMULOpGE6oLp_adxX-YV8CuBidcfacMLjvUOBz0Fx0HAVBpa_a8GEydONsHKTcKCno0'
  }
];

export default function AdoptedPets() {
  const navigate = useNavigate();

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
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">已領養的毛孩</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="p-4">
        {mockAdopted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-primary">pets</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">目前沒有領養紀錄</h3>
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
          <div className="grid grid-cols-1 gap-4">
            {mockAdopted.map(pet => (
              <div key={pet.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-neutral-soft dark:border-slate-700 relative block">
                <div className="h-48 bg-cover bg-center" style={{backgroundImage: `url('${pet.image}')`}}></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-md">我的家人</span>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{pet.petName}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{pet.petType}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400 mb-1">領養紀念日</p>
                      <p className="text-sm font-bold text-primary">{pet.adoptDate}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-neutral-soft dark:border-slate-700 flex gap-2">
                    <button className="flex-1 py-2 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20 transition-colors flex items-center justify-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-sm">edit_document</span>
                      成長日記
                    </button>
                    <button className="flex-1 py-2 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20 transition-colors flex items-center justify-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-sm">share</span>
                      分享喜悅
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
