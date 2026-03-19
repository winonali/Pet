export interface Pet {
  id: string;
  name: string;
  type: string;
  location: string;
  age: string;
  image: string;
  description?: string;
  weight?: string;
  gender?: string;
  tags?: string[];
  updateTime?: string;
}

export const PET_DB: Record<string, Pet> = {
  '1': {
    id: '1',
    name: '波比 (Bobbi)',
    type: '西高地白梗',
    location: '台北市',
    age: '3歲',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-Pd2C90fR_dyZhyYzfFiXRpnJw12THQGTCOo-2TqLjA4hw1DZVc1q0L7gQd67qaMczvAGIiGn0fqGcRanCyTig_GbcZ6FWi3N2TecHthihz_uOHAXNohhCS512al4lTThzDXJkTRd-YilHVUPc-tQavOWj6MJiCGWmMwcQBzdd_n9S3ODtfvpuVO59-DJZxJBYIQKJcmEyNdNsNJubfeRjqCYu-oSWeuUgHmn4J_C7e-5YoCcK9p9URdTocScvqMj8xcRAikKaYA',
    description: '"活潑開朗的西高地白梗，充滿好奇心且對人極度友善，是家中的開心果..."'
  },
  '2': {
    id: '2',
    name: '露露 (Lulu)',
    type: '米克斯',
    location: '台中市',
    age: '1歲',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbVgALi9eT_Ba5qfyFZGVr--O3xWQvrn_vEDfxlbApRYEEiC6If62gluZn0wCAavT93W9g8Jtcpflyr6ZL7J5CoUdb_ZM7EXc96_3fl-pnVGDPKkjT-rfSzFTj6OWyrcLhYWoIp-u5PNMMD3bOrvt0l_oM-ehvrbgFCYPuH-8AjcVFvfc97n03MoWQvAPNde6nTxra_uJTmZdWO2ZIYssJoWTaAqIVCDgPZPkf2BgdWAAn54EVM65BKU0QrBO0zyvqFyD5x5TxVzE',
    description: '"安靜的小紳士，喜歡待在窗邊看鳥，適合單身貴族租屋族。"'
  },
  '3': {
    id: '3',
    name: '可可 (Coco)',
    type: '米格魯',
    location: '新北市',
    age: '2歲',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl0oxYYGS6rjg4mpUM6zYlHFUE1CauuPds4_t7U7C5h2G5Knn1VVIqd9877CpTx91JBe-IuCMsSWuqK6kVYS2rcFHPR3F6ged8MY4coH950nQDFsbAbf8C3-Sv9eKof2m7C-u4MH9-4BD8igiihdA5F4n_rD_8eTuNKqDvSekiG4AJurc1dDoTRHRdGEFbX7pSO7biHZ_TG8YPMS9MW-irfAHsmTGWCaE3pHBZxjfU0iCr1a_J6PUiFXGdljGHVU9lprLTm950J6Q',
    weight: '8kg',
    gender: '公',
    tags: ['健康檢查通過'],
    updateTime: '3小時前更新'
  },
  '4': {
    id: '4',
    name: '橘子 (Tangerine)',
    type: '混種橘貓',
    location: '高雄市',
    age: '3個月',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDrDtfi4SukEwsSZ5u9NUGUoOBJjqVlTIivKCvuuTvYG55KYXBzk7cbTaUDqJGLPO15_EOiJX6Xu1CBcg98QdckVvrR2WGcaQ6TWeM8GVzykkk4uPl0g47k_W_In-v-Y-1NKy6JsvW0aqJjzHiAS26XPMyAQZzoO1dfQghn8E7FTFzQ3wsBINrNb3ns7QGjlWsQ5swoaH55hJmzvVMqGj73YN5er0Z_0e8n7jexRgkhO1Gcuh6rn0Nnu8O9MMPq-Ecvg6HRw7RiV8',
    weight: '4kg',
    gender: '母',
    tags: ['已結紮', '已植晶片'],
    updateTime: '昨天'
  },
  '5': {
    id: '5',
    name: '麻糬 (Mochi)',
    type: '混種幼犬',
    location: '桃園市',
    age: '6個月',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHXG6H_S_qBfB3P_u-f_P9QG9pWwN0vY5k8R9z8L7M6j5I4H3G2F1E0D9C8B7A6Z5Y4X3W2V1U0T9S8R7Q6P5O4N3M2L1K0J9I8H7G6F5E4D3C2B1A',
    weight: '5kg',
    gender: '未定',
    tags: ['室內飼養'],
    updateTime: '2天前'
  }
};

export const getFavorites = (): Pet[] => {
  const saved = localStorage.getItem('favoritePets');
  return saved ? JSON.parse(saved) : [];
};

export const toggleFavorite = (pet: Pet): boolean => {
  const favorites = getFavorites();
  const index = favorites.findIndex(p => p.id === pet.id);
  if (index >= 0) {
    favorites.splice(index, 1);
    localStorage.setItem('favoritePets', JSON.stringify(favorites));
    return false; // Removed
  } else {
    favorites.push(pet);
    localStorage.setItem('favoritePets', JSON.stringify(favorites));
    return true; // Added
  }
};

export const isFavorited = (id: string): boolean => {
  const favorites = getFavorites();
  return favorites.some(p => p.id === id);
};
