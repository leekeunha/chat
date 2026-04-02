import type { Chat } from '@/lib/types';

const g = globalThis as typeof globalThis & {
  _chats?: Chat[];
};
if (!g._chats) {
  g._chats = [];
}

export const chatRepository = {
  getAll(): Chat[] {
    return [...g._chats!].sort((a, b) => {
      const aTime = a.lastMessageAt ?? a.createdAt;
      const bTime = b.lastMessageAt ?? b.createdAt;
      return new Date(bTime).getTime() - new Date(aTime).getTime();
    });
  },

  findById(id: string): Chat | undefined {
    return g._chats!.find((c) => c.id === id);
  },

  create(firstMessage: string): Chat {
    const id = crypto.randomUUID();
    const title = firstMessage.length > 30 ? firstMessage.slice(0, 30) + '...' : firstMessage;
    const now = new Date().toISOString();
    const chat: Chat = { id, title, lastMessage: null, lastMessageAt: null, createdAt: now };
    g._chats!.push(chat);
    return chat;
  },

  delete(id: string): void {
    g._chats = g._chats!.filter((c) => c.id !== id);
  },

  updateTitle(id: string, title: string): Chat | undefined {
    const chat = g._chats!.find((c) => c.id === id);
    if (chat) { chat.title = title; }
    return chat;
  },

  updateLastMessage(id: string, content: string, at: string): void {
    const chat = g._chats!.find((c) => c.id === id);
    if (chat) {
      chat.lastMessage = content;
      chat.lastMessageAt = at;
    }
  },

  exists(id: string): boolean {
    return g._chats!.some((c) => c.id === id);
  },
};
