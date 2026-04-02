import type { Message, PaginatedMessages } from '@/lib/types';

const g = globalThis as typeof globalThis & {
  _messages?: Record<string, Message[]>;
};
if (!g._messages) {
  g._messages = {};
}

export const messageRepository = {
  getPage(chatId: string, page: number, limit = 50): PaginatedMessages {
    const msgs = g._messages![chatId] ?? [];
    const total = msgs.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    // page 1 = 가장 최근 50개, page 2 = 그 이전 50개
    const end = total - (page - 1) * limit;
    const start = Math.max(0, end - limit);
    return {
      messages: msgs.slice(start, end),
      page,
      totalPages,
      hasMore: start > 0,
    };
  },

  add(chatId: string, role: 'user' | 'assistant', content: string): Message {
    if (!g._messages![chatId]) { g._messages![chatId] = []; }
    const message: Message = {
      id: crypto.randomUUID(),
      chatId,
      role,
      content,
      createdAt: new Date().toISOString(),
    };
    g._messages![chatId].push(message);
    return message;
  },

  deleteChat(chatId: string): void {
    delete g._messages![chatId];
  },
};
