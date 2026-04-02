import type { RemoteChat } from '@/models/RemoteChat';
import { API_BASE } from '@/constants/api';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: '알 수 없는 오류' }));
    throw new Error(err.error ?? '요청에 실패했습니다.');
  }
  return res.json() as Promise<T>;
}

export class ChatClient {
  async fetchChats(): Promise<RemoteChat[]> {
    const res = await fetch(`${API_BASE}/chats`);
    return handleResponse<RemoteChat[]>(res);
  }

  async fetchChat(chatId: string): Promise<RemoteChat> {
    const res = await fetch(`${API_BASE}/chats/${chatId}`);
    return handleResponse<RemoteChat>(res);
  }

  async createChat(message: string): Promise<RemoteChat> {
    const res = await fetch(`${API_BASE}/chats`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    return handleResponse<RemoteChat>(res);
  }

  async deleteChat(chatId: string): Promise<void> {
    const res = await fetch(`${API_BASE}/chats/${chatId}`, { method: 'DELETE' });
    return handleResponse<void>(res);
  }

  async updateChatTitle(chatId: string, title: string): Promise<RemoteChat> {
    const res = await fetch(`${API_BASE}/chats/${chatId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    return handleResponse<RemoteChat>(res);
  }
}
