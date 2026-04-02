import type { RemoteMessage, RemotePaginatedMessages } from '@/models/RemoteMessage';
import { API_BASE } from '@/constants/api';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: '알 수 없는 오류' }));
    throw new Error(err.error ?? '요청에 실패했습니다.');
  }
  return res.json() as Promise<T>;
}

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
