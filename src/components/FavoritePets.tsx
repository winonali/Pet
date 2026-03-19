import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Pet, getFavorites, toggleFavorite } from '../utils/favorites';

export default function FavoritePets() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Pet[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRemoveFavorite = (e: React.MouseEvent, pet: Pet) => {
    e.preventDefault();
    toggleFavorite(pet);
    setFavorites(getFavorites());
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
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">收藏的毛孩</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="p-4">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-primary">favorite_border</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">目前沒有收藏</h3>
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
          <div className="grid grid-cols-2 gap-4">
            {favorites.map(pet => (
              <Link key={pet.id} to={`/pet/${pet.id}`} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-neutral-soft dark:border-slate-700 relative group block">
                <div className="h-40 bg-cover bg-center" style={{backgroundImage: `url('${pet.image}')`}}></div>
                <div className="p-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm font-bold truncate pr-2">{pet.name}</h3>
                    <button 
                      onClick={(e) => handleRemoveFavorite(e, pet)}
                      className="p-1.5 rounded-full bg-primary text-white hover:bg-red-500 transition-colors -mt-1 -mr-1"
                    >
                      <span className="material-symbols-outlined text-sm fill-icon">favorite</span>
                    </button>
                  </div>
                  <p className="text-xs text-primary/60 flex items-center gap-1 truncate"><span className="material-symbols-outlined text-[10px]">location_on</span> {pet.location}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
