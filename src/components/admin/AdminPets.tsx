import { useState, useEffect, useRef, FormEvent } from 'react';

interface Pet {
  id: string;
  name: string;
  type: string;
  location: string;
  age: string;
  image: string;
  description: string;
  weight: string;
  gender: string;
  tags: string[];
  status: string;
  created_at: string;
}

export default function AdminPets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({
    name: '', type: '', location: '', age: '', image: '', description: '',
    weight: '', gender: '', tags: '', status: 'available'
  });

  const loadPets = () => {
    fetch('/api/admin/pets', { credentials: 'include' })
      .then(r => r.json())
      .then(data => { if (data.success) setPets(data.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadPets(); }, []);

  const resetForm = () => {
    setForm({ name: '', type: '', location: '', age: '', image: '', description: '', weight: '', gender: '', tags: '', status: 'available' });
    setEditingPet(null);
    setIsAdding(false);
    setUploading(false);
  };

  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setForm(prev => ({ ...prev, image: data.data.url }));
      } else {
        alert(data.error || '上傳失敗');
      }
    } catch {
      alert('上傳失敗，請確認伺服器是否正常運作');
    } finally {
      setUploading(false);
    }
  };

  const openEdit = (pet: Pet) => {
    setForm({
      name: pet.name, type: pet.type, location: pet.location, age: pet.age,
      image: pet.image || '', description: pet.description || '', weight: pet.weight || '',
      gender: pet.gender || '', tags: (pet.tags || []).join(', '), status: pet.status
    });
    setEditingPet(pet);
    setIsAdding(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const body = {
      ...form,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };

    const url = editingPet ? `/api/admin/pets/${editingPet.id}` : '/api/admin/pets';
    const method = editingPet ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method, credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (data.success) { resetForm(); loadPets(); }
    else alert(data.error);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`確定要刪除「${name}」嗎？此操作無法復原。`)) return;
    const res = await fetch(`/api/admin/pets/${id}`, { method: 'DELETE', credentials: 'include' });
    const data = await res.json();
    if (data.success) loadPets();
    else alert(data.error);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-primary/10 text-primary">可領養</span>;
      case 'pending': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-warm-yellow/20 text-warm-yellow">審核中</span>;
      case 'adopted': return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-200 text-slate-600">已領養</span>;
      default: return null;
    }
  };

  if (loading) return <div className="flex items-center justify-center py-32"><svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-olive-dark">寵物管理</h1>
          <p className="text-sm text-slate-500 mt-1">共 {pets.length} 隻毛孩</p>
        </div>
        <button onClick={() => { resetForm(); setIsAdding(true); }}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
          <span className="material-symbols-outlined text-lg">add</span> 新增寵物
        </button>
      </div>

      {/* Add/Edit Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={resetForm}>
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold">{editingPet ? '編輯寵物' : '新增寵物'}</h3>
              <button onClick={resetForm}><span className="material-symbols-outlined text-slate-400">close</span></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-medium text-slate-500 ml-1">名稱 *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
                <div><label className="text-xs font-medium text-slate-500 ml-1">品種 *</label>
                  <input value={form.type} onChange={e => setForm({...form, type: e.target.value})} required className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-medium text-slate-500 ml-1">地點 *</label>
                  <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} required className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
                <div><label className="text-xs font-medium text-slate-500 ml-1">年齡 *</label>
                  <input value={form.age} onChange={e => setForm({...form, age: e.target.value})} required className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
              </div>
              <div><label className="text-xs font-medium text-slate-500 ml-1">寵物圖片</label>
                {/* 圖片預覽 */}
                {form.image && (
                  <div className="mt-2 mb-2 relative w-full h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={form.image} alt="預覽" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    <button type="button" onClick={() => setForm({...form, image: ''})} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-black/70 transition-colors">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                )}
                {/* 上傳區域 */}
                <div
                  className={`mt-1 border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                    uploading ? 'border-primary/40 bg-primary/5' : 'border-slate-200 hover:border-primary/30 hover:bg-primary/5'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={e => { e.preventDefault(); e.stopPropagation(); }}
                  onDrop={e => {
                    e.preventDefault(); e.stopPropagation();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleUpload(file);
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml"
                    className="hidden"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) handleUpload(file);
                      e.target.value = '';
                    }}
                  />
                  {uploading ? (
                    <div className="flex items-center justify-center gap-2 py-2">
                      <svg className="animate-spin h-5 w-5 text-primary" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      <span className="text-sm text-primary font-medium">上傳中...</span>
                    </div>
                  ) : (
                    <div className="py-2">
                      <span className="material-symbols-outlined text-3xl text-slate-300">cloud_upload</span>
                      <p className="text-sm text-slate-400 mt-1">點擊或拖曳圖片上傳</p>
                      <p className="text-[10px] text-slate-300 mt-0.5">支援 JPG、PNG、GIF、WebP（最大 10MB）</p>
                    </div>
                  )}
                </div>
                {/* URL 輸入 */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-px bg-slate-200"></div>
                  <span className="text-[10px] text-slate-400 font-medium">或輸入圖片網址</span>
                  <div className="flex-1 h-px bg-slate-200"></div>
                </div>
                <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." className="w-full mt-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/>
              </div>
              <div><label className="text-xs font-medium text-slate-500 ml-1">描述</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="text-xs font-medium text-slate-500 ml-1">體重</label>
                  <input value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
                <div><label className="text-xs font-medium text-slate-500 ml-1">性別</label>
                  <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})} className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="">未定</option><option value="公">公</option><option value="母">母</option>
                  </select></div>
                <div><label className="text-xs font-medium text-slate-500 ml-1">狀態</label>
                  <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="available">可領養</option><option value="pending">審核中</option><option value="adopted">已領養</option>
                  </select></div>
              </div>
              <div><label className="text-xs font-medium text-slate-500 ml-1">標籤 (逗號分隔)</label>
                <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="例: 已結紮, 已植晶片" className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"/></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={resetForm} className="flex-1 py-3 bg-slate-100 font-bold rounded-xl text-sm text-slate-600 hover:bg-slate-200 transition-colors">取消</button>
                <button type="submit" className="flex-1 py-3 bg-primary text-white font-bold rounded-xl text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                  {editingPet ? '儲存修改' : '新增寵物'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pets Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-olive-light/50 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-olive-light/30 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">寵物</th>
              <th className="px-4 py-4">品種</th>
              <th className="px-4 py-4">地點</th>
              <th className="px-4 py-4">年齡</th>
              <th className="px-4 py-4">狀態</th>
              <th className="px-4 py-4 text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-olive-light/30">
            {pets.map(pet => (
              <tr key={pet.id} className="hover:bg-olive-light/10 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {pet.image ? (
                      <div className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0" style={{backgroundImage: `url('${pet.image}')`}}/>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-olive-light flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary text-xl">pets</span>
                      </div>
                    )}
                    <span className="font-bold text-sm text-olive-dark">{pet.name}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{pet.type}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{pet.location}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{pet.age}</td>
                <td className="px-4 py-4">{getStatusBadge(pet.status)}</td>
                <td className="px-4 py-4 text-center">
                  <div className="inline-flex gap-1">
                    <button onClick={() => openEdit(pet)} className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors" title="編輯">
                      <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                    <button onClick={() => handleDelete(pet.id, pet.name)} className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors" title="刪除">
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pets.length === 0 && (
          <div className="text-center py-16 text-slate-400 text-sm">目前沒有寵物資料</div>
        )}
      </div>
    </div>
  );
}
