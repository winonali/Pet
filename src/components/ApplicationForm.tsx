import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import BottomNav from './BottomNav';
import { PET_DB } from '../utils/favorites';
import { addMessage } from '../utils/messages';

export default function ApplicationForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const petId = searchParams.get('petId');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    lineId: '',
    facebook: '',
    housing: '公寓/大樓',
    otherPets: '',
    timeSpent: '4-8 小時',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // 載入草稿或會員資料
  useEffect(() => {
    const draft = localStorage.getItem('adoptionDraft');
    if (draft) {
      try {
        setFormData(JSON.parse(draft));
      } catch (e) {
        console.error('Failed to parse draft', e);
      }
    } else {
      // 若無草稿，嘗試載入會員資料
      const userProfile = localStorage.getItem('userProfile');
      if (userProfile) {
        try {
          const profile = JSON.parse(userProfile);
          setFormData(prev => ({
            ...prev,
            name: profile.name || prev.name,
            email: profile.email || prev.email,
            phone: profile.phone || prev.phone,
            address: profile.address || prev.address,
            lineId: profile.lineId || prev.lineId,
            facebook: profile.facebook || prev.facebook,
            housing: profile.housing || prev.housing,
            otherPets: profile.otherPets || prev.otherPets,
            timeSpent: profile.timeSpent || prev.timeSpent,
          }));
        } catch (e) {
          console.error('Failed to parse user profile', e);
        }
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveDraft = () => {
    localStorage.setItem('adoptionDraft', JSON.stringify(formData));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  const handleSubmit = () => {
    // 簡易驗證
    if (!formData.name || !formData.phone || !formData.address) {
      alert('請填寫必填欄位（姓名、電話、通訊地址）');
      return;
    }

    setIsSubmitting(true);
    // 模擬 API 請求
    setTimeout(() => {
      alert('申請已成功送出！工作人員將於 3-5 個工作天內聯繫您。');
      localStorage.removeItem('adoptionDraft'); // 清除草稿
      
      // 模擬審核通過發送消息
      const petName = petId && PET_DB[petId] ? PET_DB[petId].name : '毛孩';
      addMessage({
        title: '領養申請已通過初步審核！',
        content: `恭喜您！您對 ${petName} 的領養申請已經通過初步審核。中途之家將會盡快與您聯繫安排面談時間，請留意您的手機來電。`,
        type: 'application',
        petId: petId || undefined
      });

      setIsSubmitting(false);
      navigate('/messages');
    }, 1500);
  };

  if (!petId) {
    return (
      <div className="pb-10 min-h-screen flex flex-col items-center justify-center bg-background-light dark:bg-background-dark p-6 text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary text-5xl">search</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">尚未選擇毛孩</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
          填寫領養申請表前，<br/>請先選擇您想給予溫暖家園的毛孩。
        </p>
        <button 
          onClick={() => navigate('/')} 
          className="w-full max-w-[200px] py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
        >
          去尋找毛孩
        </button>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="pb-10 min-h-screen">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-olive-light dark:border-olive-dark/30">
        <div className="flex items-center p-4 justify-between">
          <button 
            className="text-olive-dark dark:text-olive-light p-2 hover:bg-primary/10 rounded-full transition-colors"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined block">arrow_back</span>
          </button>
          <h1 className="text-olive-dark dark:text-slate-100 text-lg font-bold tracking-tight">領養申請表</h1>
          <div className="w-10"></div>
        </div>
        
        <div className="px-6 pb-4">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-primary font-bold text-sm tracking-wide">個人資訊與環境評估</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">即將完成申請</p>
            </div>
            <p className="text-olive-dark dark:text-slate-300 text-sm font-medium">Step 2 / 3</p>
          </div>
          <div className="h-1.5 w-full bg-olive-light dark:bg-olive-dark/40 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{width: '66%'}}></div>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-accent-yellow pl-3 mb-6">
            <h2 className="text-xl font-bold text-olive-dark dark:text-slate-100">個人資訊</h2>
          </div>
          <div className="space-y-4">
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">真實姓名 <span className="text-red-500">*</span></label>
              <input name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="例：林小明" type="text" />
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">電子郵件</label>
              <input name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="example@mail.com" type="email" />
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">聯絡電話 <span className="text-red-500">*</span></label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="0912-345-678" type="tel" />
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">通訊地址 <span className="text-red-500">*</span></label>
              <textarea name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300 resize-none" placeholder="請輸入您的居住地詳址" rows={2}></textarea>
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">Line ID</label>
              <input name="lineId" value={formData.lineId} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="輸入您的 Line ID" type="text" />
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">Facebook 帳號</label>
              <input name="facebook" value={formData.facebook} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="輸入您的 Facebook 名稱" type="text" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-accent-yellow pl-3 mb-6">
            <h2 className="text-xl font-bold text-olive-dark dark:text-slate-100">居住環境評估</h2>
          </div>
          <div className="space-y-5">
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3 ml-1">住宅類型</label>
              <div className="grid grid-cols-2 gap-3">
                <label className="relative flex items-center justify-center p-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 cursor-pointer hover:bg-olive-light/30 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input 
                    checked={formData.housing === '公寓/大樓'} 
                    onChange={handleChange} 
                    value="公寓/大樓" 
                    className="hidden" 
                    name="housing" 
                    type="radio" 
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">公寓/大樓</span>
                </label>
                <label className="relative flex items-center justify-center p-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 cursor-pointer hover:bg-olive-light/30 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input 
                    checked={formData.housing === '透天別墅'} 
                    onChange={handleChange} 
                    value="透天別墅" 
                    className="hidden" 
                    name="housing" 
                    type="radio" 
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">透天別墅</span>
                </label>
              </div>
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">目前家中是否有其他寵物？</label>
              <input name="otherPets" value={formData.otherPets} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="例：兩隻成貓（已結紮）" type="text" />
            </div>
            <div className="group">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5 ml-1">每日預計陪伴寵物的時間</label>
              <select name="timeSpent" value={formData.timeSpent} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-olive-light dark:border-olive-dark/50 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none">
                <option value="4 小時以下">4 小時以下</option>
                <option value="4-8 小時">4-8 小時</option>
                <option value="8-12 小時">8-12 小時</option>
                <option value="24 小時（居家辦公/多人輪流）">24 小時（居家辦公/多人輪流）</option>
              </select>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 pt-6">
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`w-full py-4 ${isSubmitting ? 'bg-primary/70' : 'bg-primary hover:bg-primary/90'} text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2`}
          >
            <span>{isSubmitting ? '送出中...' : '確認送出申請'}</span>
            {!isSubmitting && <span className="material-symbols-outlined text-base">check_circle</span>}
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleSaveDraft} className="py-3.5 bg-white dark:bg-slate-900 border border-olive-light dark:border-olive-dark/50 text-olive-dark dark:text-slate-200 font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              儲存草稿
            </button>
            <button onClick={handlePreview} className="py-3.5 bg-accent-yellow/10 border border-accent-yellow/30 text-olive-dark dark:text-accent-yellow font-medium rounded-xl hover:bg-accent-yellow/20 transition-colors">
              預覽內容
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-4 leading-relaxed italic border-t border-olive-light/50 dark:border-olive-dark/20 pt-6">
          「愛牠，就是給牠一個永遠的家。」<br/>
          提交後工作人員將於 3-5 個工作天內聯繫您。
        </p>
      </main>

      {/* Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setIsPreviewOpen(false)}>
          <div 
            className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 shadow-xl max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">預覽申請內容</h3>
              <button onClick={() => setIsPreviewOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-primary mb-2">個人資訊</h4>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">姓名</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.name || '未填寫'}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">電話</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.phone || '未填寫'}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">Email</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.email || '未填寫'}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">Line ID</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.lineId || '未填寫'}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">Facebook</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.facebook || '未填寫'}</span></div>
                  <div className="flex flex-col gap-1 mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 dark:text-slate-400">通訊地址</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{formData.address || '未填寫'}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-primary mb-2">居住環境評估</h4>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">住宅類型</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.housing}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-slate-400">每日陪伴時間</span><span className="font-medium text-slate-700 dark:text-slate-300">{formData.timeSpent}</span></div>
                  <div className="flex flex-col gap-1 mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 dark:text-slate-400">家中其他寵物</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{formData.otherPets || '無'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button 
                onClick={() => setIsPreviewOpen(false)}
                className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
              >
                返回編輯
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-accent-yellow">check_circle</span>
            <span className="text-sm font-medium">草稿已儲存！下次進入時將自動載入。</span>
          </div>
        </div>
      )}
    </div>
  );
}

