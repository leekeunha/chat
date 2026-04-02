import type { Chat } from './types';

const g = globalThis as typeof globalThis & { _chats?: Chat[] };
if (!g._chats) {
  g._chats = [];
}

export class ChatRepository {
  private static get store(): Chat[] {
    return g._chats!;
  }

  private static set store(value: Chat[]) {
    g._chats = value;
  }

  static getAll(): Chat[] {
    return [...this.store];
  }

  static findById(id: string): Chat | undefined {
    return this.store.find((c) => c.id === id);
  }

  static save(chat: Chat): void {
    this.store.push(chat);
  }

  static delete(id: string): void {
    this.store = this.store.filter((c) => c.id !== id);
  }

  static update(id: string, data: Partial<Omit<Chat, 'id'>>): Chat | undefined {
    const chat = this.store.find((c) => c.id === id);
    if (chat) {
      Object.assign(chat, data);
    }
    return chat;
  }

  static exists(id: string): boolean {
    return this.store.some((c) => c.id === id);
  }
}
