const API_BASE = '/api';

// ============ 寵物 API ============
export async function fetchPets(search?: string) {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  params.set('status', 'available');
  const res = await fetch(`${API_BASE}/pets?${params}`);
  const data = await res.json();
  return data.success ? data.data : [];
}

export async function fetchPetById(id: string) {
  const res = await fetch(`${API_BASE}/pets/${id}`);
  const data = await res.json();
  return data.success ? data.data : null;
}

// ============ 使用者 API ============
export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_BASE}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function registerUser(name: string, email: string, phone: string, password: string) {
  const res = await fetch(`${API_BASE}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, phone, password })
  });
  return res.json();
}

export async function fetchUser(userId: string) {
  const res = await fetch(`${API_BASE}/users/${userId}`);
  return res.json();
}

export async function updateUser(userId: string, data: any) {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

// ============ 領養申請 API ============
export async function submitApplication(data: any) {
  const res = await fetch(`${API_BASE}/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function fetchApplications(userId?: string) {
  const params = userId ? `?userId=${userId}` : '';
  const res = await fetch(`${API_BASE}/applications${params}`);
  const data = await res.json();
  return data.success ? data.data : [];
}

// ============ 收藏 API ============
export async function fetchFavorites(userId: string) {
  const res = await fetch(`${API_BASE}/favorites?userId=${userId}`);
  const data = await res.json();
  return data.success ? data.data : [];
}

export async function addFavorite(userId: string, petId: string) {
  const res = await fetch(`${API_BASE}/favorites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, pet_id: petId })
  });
  return res.json();
}

export async function removeFavorite(userId: string, petId: string) {
  const res = await fetch(`${API_BASE}/favorites?user_id=${userId}&pet_id=${petId}`, {
    method: 'DELETE'
  });
  return res.json();
}

// ============ 消息 API ============
export async function fetchMessages(userId: string) {
  const res = await fetch(`${API_BASE}/messages?userId=${userId}`);
  const data = await res.json();
  return data.success ? data.data : [];
}

export async function markMessageRead(messageId: string) {
  const res = await fetch(`${API_BASE}/messages/${messageId}/read`, {
    method: 'PUT'
  });
  return res.json();
}

export async function markAllMessagesRead(userId: string) {
  const res = await fetch(`${API_BASE}/messages/read-all?userId=${userId}`, {
    method: 'PUT'
  });
  return res.json();
}

export async function getUnreadMessageCount(userId: string) {
  const messages = await fetchMessages(userId);
  return messages.filter((m: any) => !m.read).length;
}
