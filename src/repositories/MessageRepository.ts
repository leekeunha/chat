import type { Message, PaginatedMessages } from './types';
import { paginate } from '@/lib/paginate';

// ChatRepository와 동일한 이유로 globalThis에 저장 (HMR 대응)
// chatId를 키로 메시지 배열을 관리한다.
const g = globalThis as typeof globalThis & { _messages?: Record<string, Message[]> };
if (!g._messages) {
  g._messages = {};
}

export class MessageRepository {
  private static get store(): Record<string, Message[]> {
    return g._messages!;
  }

  static getPage(chatId: string, page: number, limit = 50): PaginatedMessages {
    const msgs = this.store[chatId] ?? [];
    const result = paginate(msgs, page, limit);
    return {
      messages: result.items,
      page: result.page,
      totalPages: result.totalPages,
      hasMore: result.hasMore,
    };
  }

  static add(chatId: string, role: 'user' | 'assistant', content: string): Message {
    if (!this.store[chatId]) {
      this.store[chatId] = [];
    }
    const message: Message = {
      id: crypto.randomUUID(),
      chatId,
      role,
      content,
      createdAt: new Date().toISOString(),
    };
    this.store[chatId].push(message);
    return message;
  }

  static deleteChat(chatId: string): void {
    delete this.store[chatId];
  }
}
