import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Pet, toggleFavorite, isFavorited, PET_DB } from '../utils/favorites';
import { fetchPetById } from '../utils/api';

export default function PetDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [pet, setPet] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setIsFavorite(isFavorited(id));
      // 嘗試從 API 獲取
      fetchPetById(id)
        .then(data => {
          if (data) setPet(data);
          else {
            // Fallback 到本地資料
            setPet(PET_DB[id] || PET_DB['1']);
          }
        })
        .catch(() => setPet(PET_DB[id] || PET_DB['1']))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleToggleFavorite = () => {
    if (pet) {
      const localPet: Pet = {
        id: pet.id,
        name: pet.name,
        type: pet.type,
        location: pet.location,
        age: pet.age,
        image: pet.image,
        description: pet.description
      };
      const newState = toggleFavorite(localPet);
      setIsFavorite(newState);
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'line') {
      window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'ig') {
      navigator.clipboard.writeText(url);
      alert('連結已複製！您可以前往 Instagram 貼上分享。');
    }
    setIsShareOpen(false);
  };

  if (loading || !pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      </div>
    );
  }

  return (
    <div className="pb-24 min-h-screen relative">
      {/* Share Modal */}
      {isShareOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsShareOpen(false)}>
          <div
            className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-3xl p-6 transform transition-transform animate-in slide-in-from-bottom-full duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">分享毛孩資訊</h3>
              <button onClick={() => setIsShareOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <button onClick={() => handleShare('facebook')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center">
                  <span className="text-2xl font-bold font-serif">f</span>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Facebook</span>
              </button>

              <button onClick={() => handleShare('line')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-[#00C300]/10 hover:bg-[#00C300]/20 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#00C300] text-white flex items-center justify-center">
                  <span className="text-xl font-bold">LINE</span>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Line</span>
              </button>

              <button onClick={() => handleShare('ig')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] opacity-90 hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center border border-white/30">
                  <span className="material-symbols-outlined text-2xl">photo_camera</span>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Instagram</span>
              </button>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('連結已複製！');
                setIsShareOpen(false);
              }}
              className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span className="material-symbols-outlined">link</span>
              <span>複製連結</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center p-4 pb-2 justify-between">
        <div className="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center cursor-pointer" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">毛孩詳情</h2>
        <div className="size-12 flex items-center justify-end cursor-pointer" onClick={() => setIsShareOpen(true)}>
          <span className="material-symbols-outlined text-2xl text-slate-900 dark:text-slate-100 hover:text-primary transition-colors">share</span>
        </div>
      </div>

      <div className="@container">
        <div className="@[480px]:px-4 @[480px]:py-3">
          <div className="relative w-full aspect-square bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden @[480px]:rounded-xl shadow-sm" style={{backgroundImage: `url('${pet.image}')`}}>
            <div onClick={handleToggleFavorite} className="absolute top-4 right-4 bg-white/80 dark:bg-black/40 backdrop-blur-md p-2 rounded-full shadow-sm cursor-pointer transition-transform active:scale-90">
              <span className={`material-symbols-outlined ${isFavorite ? 'text-red-500 fill-icon' : 'text-slate-400'}`}>favorite</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pt-8 pb-4">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-slate-900 dark:text-slate-100 tracking-tight text-4xl font-bold leading-tight">{pet.name}</h1>
            <p className="text-primary font-medium text-base mt-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">pets</span>
              {pet.type} • {pet.age}
            </p>
          </div>
          <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">location_on</span>
            {pet.location}
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight mb-4">健康狀態</h3>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-xl border border-primary/20">
            <span className="material-symbols-outlined text-lg">verified_user</span>
            <span className="text-sm font-semibold">已預防接種</span>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-xl border border-primary/20">
            <span className="material-symbols-outlined text-lg">memory</span>
            <span className="text-sm font-semibold">已植入晶片</span>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-xl border border-primary/20">
            <span className="material-symbols-outlined text-lg">content_cut</span>
            <span className="text-sm font-semibold">已結紮</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight mb-3">關於 {pet.name}</h3>
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-sm border border-primary/10">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            {pet.description || `${pet.name} 是一個超級愛笑的大男孩！個性溫和且充滿好奇心，非常喜歡在草地上奔跑和玩球。他特別親人，也很擅長與其他狗狗相處。如果你正在尋找一個忠實的夥伴，${pet.name} 一定會溫暖你的家。`}
          </p>
        </div>
      </div>

      <div className="px-6 py-4">
        <div className="flex flex-wrap gap-3">
          <span className="text-slate-500 text-sm bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">#親人好動</span>
          <span className="text-slate-500 text-sm bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">#聰明好教</span>
          <span className="text-slate-500 text-sm bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">#喜歡散步</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/90 dark:via-background-dark/90 to-transparent flex gap-3">
        <button
          onClick={handleToggleFavorite}
          className={`flex-1 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 border ${isFavorite ? 'bg-red-50 border-red-200 text-red-500 dark:bg-red-500/10 dark:border-red-500/20' : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'} shadow-sm`}
        >
          <span className={`material-symbols-outlined ${isFavorite ? 'fill-icon' : ''}`}>favorite</span>
          <span>{isFavorite ? '已收藏' : '收藏'}</span>
        </button>
        <button
          onClick={() => navigate(`/apply?petId=${id || '1'}`)}
          className="flex-[2] bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">edit_document</span>
          <span>申請領養</span>
        </button>
      </div>
    </div>
  );
}
