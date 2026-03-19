import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import BottomNav from './BottomNav';
import { getFavorites } from '../utils/favorites';

export default function Profile() {
  const navigate = useNavigate();
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    setFavoriteCount(getFavorites().length);
  }, []);

  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse user profile', e);
      }
    }
    return {
      name: 'Alex Johnson',
      bio: '追求簡約生活的動物愛好者',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCq7nSXAZ5QeeaerT454fY_Brt3MsHdepUSPKE0KVz1rjpRzpCRF1Mohmh7TFQTwHtx_d1b5AyThN2qRQHjNNolJtNOpdTw2uruN6SDoc7tTB25h72wRNCVRdifvcX2L64KShxdbzWjp-Wik3iC3D1waz8BL6qZz2Extty-P6f4NNdBWhnOvcWbGlRI4IKlFSlPqDClppT8HfTgAC0aaLCZjE_0q2M2HNWnE1JsAiAUW73Or6EiCQ0qR_SUonTKgZFevrIDid6Y59M',
      email: 'alex.johnson@example.com',
      phone: '0912-345-678',
      address: '台北市信義區信義路五段7號',
      lineId: 'alex_j',
      facebook: 'Alex Johnson',
      housing: '公寓/大樓',
      otherPets: '無',
      timeSpent: '4-8 小時',
    };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profileData);
  const [showToast, setShowToast] = useState(false);

  const handleEditClick = () => {
    setEditForm(profileData);
    setIsEditing(true);
  };

  const handleSaveProfile = () => {
    setProfileData(editForm);
    localStorage.setItem('userProfile', JSON.stringify(editForm));
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="pb-24 min-h-screen">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 backdrop-blur-md bg-opacity-90">
        <div 
          className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-display">會員中心</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-full size-10 hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">settings</span>
          </button>
        </div>
      </div>

      <div className="flex p-6 @container">
        <div className="flex w-full flex-col gap-6 items-center">
          <div className="relative flex flex-col items-center">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 ring-4 ring-primary/20" 
              style={{backgroundImage: `url('${profileData.avatar}')`}}
            ></div>
            <button 
              onClick={handleEditClick}
              className="absolute bottom-0 right-0 bg-warm-yellow text-slate-900 rounded-full p-2 shadow-lg border-2 border-background-light flex items-center justify-center hover:bg-yellow-400 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">edit</span>
            </button>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-slate-900 dark:text-slate-100 text-2xl font-bold leading-tight tracking-[-0.015em]">{profileData.name}</p>
            <p className="text-primary font-medium text-sm mt-1">{profileData.bio}</p>
          </div>
          <button 
            onClick={handleEditClick}
            className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-all shadow-md"
          >
            <span className="truncate">編輯個人資料</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 px-4 py-3">
        <Link to="/applications" className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/10 bg-white dark:bg-white/5 p-4 items-center text-center shadow-sm hover:bg-primary/5 transition-colors cursor-pointer">
          <p className="text-primary tracking-light text-2xl font-bold leading-tight">3</p>
          <div className="flex items-center gap-2"><p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal">已申請</p></div>
        </Link>
        <Link to="/favorite-pets" className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/10 bg-white dark:bg-white/5 p-4 items-center text-center shadow-sm hover:bg-primary/5 transition-colors cursor-pointer">
          <p className="text-primary tracking-light text-2xl font-bold leading-tight">{favoriteCount}</p>
          <div className="flex items-center gap-2"><p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal">收藏中</p></div>
        </Link>
        <Link to="/adopted" className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/10 bg-white dark:bg-white/5 p-4 items-center text-center shadow-sm hover:bg-primary/5 transition-colors cursor-pointer">
          <p className="text-primary tracking-light text-2xl font-bold leading-tight">2</p>
          <div className="flex items-center gap-2"><p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal">已領養</p></div>
        </Link>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">我的申請回顧</h3>
          <Link to="/applications" className="text-primary text-sm font-medium cursor-pointer hover:underline">查看全部</Link>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-white dark:bg-white/5 rounded-xl border border-primary/5 shadow-sm">
            <div className="w-14 h-14 rounded-lg bg-center bg-cover" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMKSGpS9Hi7MGTiXaEdwAqgH0wM0tMRxVsc9BJ73DUYNtlcsBu5-ko-EfQdJ26fF8CDgMSD2c4cSP0dzsIL3aRG4x5cQYLIO93QeK6sXXZcq6qxddK53SGXE9ZZRpAQrJVjyp9hTm5tMI2K4pI-kR5l7CRk-LAQhnjkuFZnVJvA9WK8J32N-2m9qOvDCCDwvNCiq7UmJO83-iDJqOMqzFjDghJkcwOtOpjGEDzGeSbpwV2t6boc_JaZ8ZJ5ZOR8nKHS96Tq984D-Q')"}}></div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-slate-100 font-bold text-sm">米格魯 - 波波</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs">申請日期: 2023/10/12</p>
            </div>
            <div className="px-3 py-1 bg-warm-yellow/20 text-warm-yellow text-[10px] font-bold rounded-full">審核中</div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white dark:bg-white/5 rounded-xl border border-primary/5 shadow-sm">
            <div className="w-14 h-14 rounded-lg bg-center bg-cover" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB8ZhvZ7CD07DFoN_IY7XR5zFzKVJzQOnbLwX1M88qSwnQmRFJZSV4wzvgdEgJEmZDMpRTZY0HZK8x1_jLSyp-1jDy2JmnNdVN4EFBDoG6r39kOUCVwmC9wM4_tjtPTtlHS0ToNay5ZwFPy-lEjxBUCHyHBKo021F3YT9YM6_6VUiGV48NsTQtD_Yz7sqgJ1_JaC5f-TJNiJ-YkEuvUWUIzq5LMucDkqOJInnVdHqzwG4_gRUbo-ztDQ8Ka3A9-tiHJ7grFpFsiZSY')"}}></div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-slate-100 font-bold text-sm">英短藍貓 - 咪咪</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs">申請日期: 2023/09/28</p>
            </div>
            <div className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded-full">已通過</div>
          </div>
        </div>
      </div>

      <div className="py-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">收藏的毛孩</h3>
          <Link to="/favorite-pets" className="text-primary text-sm font-medium cursor-pointer hover:underline">查看全部</Link>
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 hide-scrollbar pb-2">
          {getFavorites().slice(0, 3).map(pet => (
            <Link key={pet.id} to={`/pet/${pet.id}`} className="flex-none w-32 group cursor-pointer">
              <div className="aspect-square rounded-xl bg-center bg-cover mb-2 group-hover:opacity-90 transition-opacity" style={{backgroundImage: `url('${pet.image}')`}}></div>
              <p className="text-slate-900 dark:text-slate-100 text-xs font-bold text-center truncate">{pet.name}</p>
            </Link>
          ))}
          {getFavorites().length === 0 && (
            <div className="w-full text-center py-4 text-slate-500 text-sm">
              目前沒有收藏的毛孩
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-12 mt-4">
        <div className="bg-white dark:bg-white/5 rounded-2xl border border-primary/5 overflow-hidden shadow-sm">
          <Link to="/privacy-settings" className="flex items-center gap-3 p-4 hover:bg-primary/5 transition-colors border-b border-primary/5">
            <span className="material-symbols-outlined text-primary">security</span>
            <span className="flex-1 text-sm font-medium">隱私設定</span>
            <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
          </Link>
          <Link to="/help-support" className="flex items-center gap-3 p-4 hover:bg-primary/5 transition-colors border-b border-primary/5">
            <span className="material-symbols-outlined text-primary">help</span>
            <span className="flex-1 text-sm font-medium">幫助與支援</span>
            <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
          </Link>
          <a className="flex items-center gap-3 p-4 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-red-500">logout</span>
            <span className="flex-1 text-sm font-medium text-red-500">登出帳號</span>
          </a>
        </div>
      </div>

      <BottomNav />

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 transition-opacity" onClick={() => setIsEditing(false)}>
          <div 
            className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-3xl sm:rounded-2xl p-6 shadow-xl transform transition-transform animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">編輯個人資料</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-5">
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <div 
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 ring-4 ring-primary/20 opacity-80" 
                    style={{backgroundImage: `url('${editForm.avatar}')`}}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-full cursor-pointer hover:bg-black/40 transition-colors">
                    <span className="material-symbols-outlined text-white">photo_camera</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">點擊更換大頭貼</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">顯示名稱</label>
                <input 
                  type="text" 
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100"
                  placeholder="輸入您的名稱"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">個人簡介</label>
                <textarea 
                  value={editForm.bio}
                  onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-slate-900 dark:text-slate-100"
                  placeholder="介紹一下自己吧..."
                  rows={2}
                ></textarea>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-primary mb-3">聯絡資訊</h4>
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">電子郵件</label>
                    <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">聯絡電話</label>
                    <input type="tel" value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">通訊地址</label>
                    <input type="text" value={editForm.address} onChange={(e) => setEditForm({...editForm, address: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Line ID</label>
                      <input type="text" value={editForm.lineId} onChange={(e) => setEditForm({...editForm, lineId: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Facebook</label>
                      <input type="text" value={editForm.facebook} onChange={(e) => setEditForm({...editForm, facebook: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-primary mb-3">居住環境評估</h4>
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">住宅類型</label>
                    <select value={editForm.housing} onChange={(e) => setEditForm({...editForm, housing: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100 appearance-none">
                      <option value="公寓/大樓">公寓/大樓</option>
                      <option value="透天別墅">透天別墅</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">家中其他寵物</label>
                    <input type="text" value={editForm.otherPets} onChange={(e) => setEditForm({...editForm, otherPets: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100" placeholder="例：兩隻成貓（已結紮）" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">每日預計陪伴時間</label>
                    <select value={editForm.timeSpent} onChange={(e) => setEditForm({...editForm, timeSpent: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-slate-100 appearance-none">
                      <option value="4 小時以下">4 小時以下</option>
                      <option value="4-8 小時">4-8 小時</option>
                      <option value="8-12 小時">8-12 小時</option>
                      <option value="24 小時（居家辦公/多人輪流）">24 小時（居家辦公/多人輪流）</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button 
                onClick={() => setIsEditing(false)}
                className="flex-1 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleSaveProfile}
                className="flex-1 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                儲存變更
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-accent-yellow">check_circle</span>
            <span className="text-sm font-medium">個人資料已更新</span>
          </div>
        </div>
      )}
    </div>
  );
}
