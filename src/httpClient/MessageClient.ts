import type { RemoteMessage, RemotePaginatedMessages } from '@/models/RemoteMessage';
import { API_BASE } from '@/constants';
import { handleResponse } from './utils';

export class MessageClient {
  async fetchMessages(chatId: string, page: number): Promise<RemotePaginatedMessages> {
    const res = await fetch(`${API_BASE}/chats/${chatId}/messages?page=${page}`);
    return handleResponse<RemotePaginatedMessages>(res);
  }

  async sendMessage(chatId: string, content: string): Promise<RemoteMessage> {
    const res = await fetch(`${API_BASE}/chats/${chatId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    return handleResponse<RemoteMessage>(res);
  }

  async requestAIResponse(chatId: string): Promise<RemoteMessage> {
    const res = await fetch(`${API_BASE}/chats/${chatId}/respond`, {
      method: 'POST',
    });
    return handleResponse<RemoteMessage>(res);
  }
}
