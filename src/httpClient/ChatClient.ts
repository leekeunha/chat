import type { RemoteChat } from '@/models/RemoteChat';
import { API_BASE } from '@/constants';
import { handleResponse } from './utils';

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
