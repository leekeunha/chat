import type { Chat, Message, PaginatedMessages } from './types';
import { DUMMY_RESPONSES } from '@/constants';

// globalThis를 사용해 Next.js 라우트 간 모듈 인스턴스 분리 문제를 방지
const g = globalThis as typeof globalThis & {
  _chatStore?: { chats: Chat[]; messages: Record<string, Message[]> };
};
if (!g._chatStore) {
  g._chatStore = { chats: [], messages: {} };
}
const store = g._chatStore;


export function getDummyResponse(): string {
  return DUMMY_RESPONSES[Math.floor(Math.random() * DUMMY_RESPONSES.length)];
}

export const chatStore = {
  getChats(): Chat[] {
    return [...store.chats].sort((a, b) => {
      const aTime = a.lastMessageAt ?? a.createdAt;
      const bTime = b.lastMessageAt ?? b.createdAt;
      return new Date(bTime).getTime() - new Date(aTime).getTime();
    });
  },

  getChat(id: string): Chat | undefined {
    return store.chats.find((c) => c.id === id);
  },

  createChat(firstMessage: string): Chat {
    const id = crypto.randomUUID().toString();
    const title =
      firstMessage.length > 30
        ? firstMessage.slice(0, 30) + '...'
        : firstMessage;
    const now = new Date().toISOString();
    const chat: Chat = {
      id,
      title,
      lastMessage: null,
      lastMessageAt: null,
      createdAt: now,
    };
    store.chats.push(chat);
    store.messages[id] = [];
    return chat;
  },

  deleteChat(id: string): void {
    store.chats = store.chats.filter((c) => c.id !== id);
    delete store.messages[id];
  },

  updateChatTitle(id: string, title: string): Chat | undefined {
    const chat = store.chats.find((c) => c.id === id);
    if (chat) { chat.title = title; }
    return chat;
  },

  getMessages(chatId: string, page: number, limit = 50): PaginatedMessages {
    const msgs = store.messages[chatId] ?? [];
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

  addMessage(
    chatId: string,
    role: 'user' | 'assistant',
    content: string
  ): Message {
    const message: Message = {
      id: crypto.randomUUID(),
      chatId,
      role,
      content,
      createdAt: new Date().toISOString(),
    };
    if (!store.messages[chatId]) { store.messages[chatId] = []; }
    store.messages[chatId].push(message);

    const chat = store.chats.find((c) => c.id === chatId);
    if (chat) {
      chat.lastMessage = content;
      chat.lastMessageAt = message.createdAt;
    }
    return message;
  },

  chatExists(chatId: string): boolean {
    return store.chats.some((c) => c.id === chatId);
  },
};
