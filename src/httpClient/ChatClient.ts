import type { RemoteChat } from '@/models/RemoteChat';
import { API_BASE } from '@/constants';
import { handleResponse } from './utils';

export class ChatClient {
  async fetchChatRooms(): Promise<RemoteChat[]> {
    const res = await fetch(`${API_BASE}/chats`);
    return handleResponse<RemoteChat[]>(res);
  }

  async createChatRoom(firstMessage: string): Promise<RemoteChat> {
    const res = await fetch(`${API_BASE}/chats`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: firstMessage }),
    });
    return handleResponse<RemoteChat>(res);
  }

  async deleteChatRoom(chatId: string): Promise<void> {
    const res = await fetch(`${API_BASE}/chats/${chatId}`, { method: 'DELETE' });
    return handleResponse<void>(res);
  }

  async renameChatRoom(chatId: string, title: string): Promise<RemoteChat> {
    const res = await fetch(`${API_BASE}/chats/${chatId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    return handleResponse<RemoteChat>(res);
  }
}
