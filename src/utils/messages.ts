export interface Message {
  id: string;
  title: string;
  content: string;
  date: string;
  read: boolean;
  type: 'system' | 'application' | 'match';
  petId?: string;
}

export const getMessages = (): Message[] => {
  const stored = localStorage.getItem('adoptionMessages');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse messages', e);
      return [];
    }
  }
  return [];
};

export const addMessage = (message: Omit<Message, 'id' | 'date' | 'read'>) => {
  const messages = getMessages();
  const newMessage: Message = {
    ...message,
    id: Date.now().toString(),
    date: new Date().toISOString(),
    read: false,
  };
  localStorage.setItem('adoptionMessages', JSON.stringify([newMessage, ...messages]));
  return newMessage;
};

export const markAsRead = (id: string) => {
  const messages = getMessages();
  const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
  localStorage.setItem('adoptionMessages', JSON.stringify(updated));
};

export const markAllAsRead = () => {
  const messages = getMessages();
  const updated = messages.map(m => ({ ...m, read: true }));
  localStorage.setItem('adoptionMessages', JSON.stringify(updated));
};

export const getUnreadCount = (): number => {
  return getMessages().filter(m => !m.read).length;
};
