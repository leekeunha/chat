import type { Message, PaginatedMessages } from './types';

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
    const total = msgs.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const end = total - (page - 1) * limit;
    const start = Math.max(0, end - limit);
    return {
      messages: msgs.slice(start, end),
      page,
      totalPages,
      hasMore: start > 0,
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
