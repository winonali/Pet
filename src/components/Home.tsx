import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import BottomNav from './BottomNav';
import { Pet, toggleFavorite, getFavorites, PET_DB } from '../utils/favorites';
import { fetchPets } from '../utils/api';

// 判斷寵物是狗還是貓
const CAT_KEYWORDS = ['貓', '喵', 'cat', '波斯', '暹羅', '布偶', '英短', '美短', '折耳', '緬因', '俄藍', '孟加拉', '挪威森林'];
const DOG_KEYWORDS = ['犬', '狗', 'dog', '梗', '柴', '哈士奇', '拉布拉多', '黃金', '柯基', '貴賓', '馬爾濟斯', '米格魯', '牧羊', '比熊', '法鬥', '巴哥', '臘腸', '鬆獅', '秋田', '薩摩耶'];

function getPetCategory(type: string): 'dog' | 'cat' | 'other' {
  const t = type.toLowerCase();
  if (CAT_KEYWORDS.some(k => t.includes(k))) return 'cat';
  if (DOG_KEYWORDS.some(k => t.includes(k))) return 'dog';
  // 米克斯可能是狗或貓，預設歸為狗
  return 'other';
}

export default function Home() {
  const [favorites, setFavorites] = useState<Pet[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<'all' | 'dog' | 'cat'>('all');
  const [apiPets, setApiPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setFavorites(getFavorites());
    // 嘗試從 API 載入寵物
    fetchPets()
      .then(data => {
        if (data && data.length > 0) setApiPets(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleToggleFavorite = (e: React.MouseEvent, pet: Pet) => {
    e.preventDefault();
    toggleFavorite(pet);
    setFavorites(getFavorites());
  };

  const isFavorited = (id: string) => favorites.some(p => p.id === id);

  // 依分類過濾
  const filterByCategory = (pets: any[]) => {
    if (category === 'all') return pets;
    return pets.filter((p: any) => getPetCategory(p.type) === category);
  };

  // 使用 API 資料或 fallback 到本地資料
  const featuredPets = useMemo(() => {
    let pets = apiPets.length > 0 ? apiPets.slice(0, 2) : Object.values(PET_DB).filter(p => ['1', '2'].includes(p.id));
    return filterByCategory(pets);
  }, [apiPets, category]);

  const waitingPets = useMemo(() => {
    let pets: any[];
    if (apiPets.length > 0) {
      pets = apiPets.slice(2);
    } else {
      pets = Object.values(PET_DB).filter(p => ['3', '4', '5'].includes(p.id));
    }
    pets = filterByCategory(pets);
    if (!searchTerm.trim()) return pets;
    const term = searchTerm.toLowerCase();
    return pets.filter((p: any) =>
      p.name.toLowerCase().includes(term) ||
      p.type.toLowerCase().includes(term) ||
      p.location.toLowerCase().includes(term) ||
      (p.description && p.description.toLowerCase().includes(term)) ||
      (p.tags && p.tags.some((tag: string) => tag.toLowerCase().includes(term)))
    );
  }, [searchTerm, apiPets, category]);

  return (
    <div className="pb-24 min-h-screen">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-40">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl fill-icon">pets</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none tracking-tight text-primary font-display">領養代替購買</span>
                <span className="text-[8px] font-bold text-primary/40 tracking-[0.2em] uppercase leading-none mt-0.5">Adopt, Don't Shop</span>
              </div>
            </div>
            <div className="flex items-center gap-1 mb-2">
              <span className="material-symbols-outlined text-[14px] text-primary">location_on</span>
              <span className="text-[12px] font-bold text-text-main dark:text-slate-100">台北市</span>
              <span className="material-symbols-outlined text-[14px] text-primary/60">expand_more</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-text-main dark:text-slate-100">尋找你的毛孩家人</h1>
          </div>
          <button className="bg-primary/10 p-2 rounded-full text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-primary/60">search</span>
          </div>
          <input
            className="w-full bg-neutral-soft dark:bg-slate-800 border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 text-text-main dark:text-slate-100 placeholder:text-primary/40 text-sm"
            placeholder="搜尋品種、個性、或所在地區..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute inset-y-0 right-4 flex items-center">
            <span className="material-symbols-outlined text-primary/60 text-xl">tune</span>
          </div>
        </div>
      </header>

      <section className="px-6 py-4">
        <div className="flex justify-center w-full gap-10">
          <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setCategory('all')}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${category === 'all' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-soft dark:bg-slate-800 text-primary group-hover:bg-primary/10'}`}>
              <span className="material-symbols-outlined text-3xl">apps</span>
            </div>
            <span className={`text-sm font-bold ${category === 'all' ? 'text-primary' : 'text-primary/60'}`}>全部</span>
          </div>
          <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setCategory(category === 'dog' ? 'all' : 'dog')}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${category === 'dog' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-soft dark:bg-slate-800 text-primary group-hover:bg-primary/10'}`}>
              <span className="text-3xl">🐕</span>
            </div>
            <span className={`text-sm font-bold ${category === 'dog' ? 'text-primary' : 'text-primary/60'}`}>汪星人</span>
          </div>
          <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setCategory(category === 'cat' ? 'all' : 'cat')}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${category === 'cat' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-soft dark:bg-slate-800 text-primary group-hover:bg-primary/10'}`}>
              <span className="text-3xl">🐈</span>
            </div>
            <span className={`text-sm font-bold ${category === 'cat' ? 'text-primary' : 'text-primary/60'}`}>喵星人</span>
          </div>
        </div>
      </section>

      <section className="mt-4">
        <div className="flex items-center justify-between px-6 mb-4">
          <h2 className="text-xl font-bold">精選毛孩</h2>
        </div>
        <div className="flex overflow-x-auto gap-6 px-6 pb-6 hide-scrollbar">
          {featuredPets.map((pet: any) => (
            <Link key={pet.id} to={`/pet/${pet.id}`} className="min-w-[280px] w-[280px] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-neutral-soft dark:border-slate-700 relative group block">
              <div className="h-80 bg-cover bg-center" style={{backgroundImage: `url('${pet.image}')`}}></div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold">{pet.name}</h3>
                    <p className="text-sm text-primary/60 flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> {pet.location} · {pet.age}</p>
                  </div>
                  <button
                    onClick={(e) => handleToggleFavorite(e, pet)}
                    className={`p-2 rounded-full transition-colors ${isFavorited(pet.id) ? 'bg-primary text-white' : 'bg-neutral-soft dark:bg-slate-700 text-primary hover:bg-primary hover:text-white'}`}
                  >
                    <span className={`material-symbols-outlined ${isFavorited(pet.id) ? 'fill-icon' : ''}`}>favorite</span>
                  </button>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed italic">{pet.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-6 px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">等待認養</h2>
          <div className="flex gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="w-2 h-2 rounded-full bg-primary/20"></span>
            <span className="w-2 h-2 rounded-full bg-primary/20"></span>
          </div>
        </div>
        <div className="space-y-4">
          {waitingPets.length > 0 ? waitingPets.map((pet: any) => (
            <Link key={pet.id} to={`/pet/${pet.id}`} className="flex gap-4 p-3 bg-white dark:bg-slate-800 rounded-xl border border-neutral-soft dark:border-slate-700 shadow-sm hover:border-primary/30 transition-all block">
              <div className="w-24 h-24 rounded-lg bg-cover bg-center flex-shrink-0" style={{backgroundImage: `url('${pet.image}')`}}></div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-base">{pet.name}</h4>
                    <span className="text-accent font-bold text-xs">{pet.type}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {pet.weight ? `體重：${pet.weight} · ` : ''}
                    {pet.gender ? `性別：${pet.gender}` : `年齡：${pet.age}`}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">
                    {pet.tags && pet.tags.length > 0 ? pet.tags.join(' · ') : '等待認養'}
                  </span>
                  <span className="text-xs text-slate-400">{pet.update_time || pet.updateTime || '最近更新'}</span>
                </div>
              </div>
            </Link>
          )) : (
            <div className="text-center py-8 text-slate-500 text-sm">
              找不到符合「{searchTerm}」的毛孩
            </div>
          )}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
