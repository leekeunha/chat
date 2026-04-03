import type { Chat } from './types';

// Next.js dev 환경에서 HMR(핫 리로드)마다 모듈이 재실행되어 변수가 초기화되는 문제를 방지하기 위해
// globalThis에 데이터를 저장한다. 프로덕션에서는 서버 프로세스가 재시작될 때만 초기화된다.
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
