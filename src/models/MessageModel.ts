import type { RemoteMessage } from './RemoteMessage';
import { formatTime } from '@/lib/utils';

export class MessageModel {
  readonly #id: string;
  readonly #chatId: string;
  readonly #role: 'user' | 'assistant';
  readonly #content: string;
  readonly #createdAt: string;

  constructor(data: RemoteMessage) {
    this.#id = data.id;
    this.#chatId = data.chatId;
    this.#role = data.role;
    this.#content = data.content;
    this.#createdAt = data.createdAt;
  }

  get id(): string {
    return this.#id;
  }

  get chatId(): string {
    return this.#chatId;
  }

  get role(): 'user' | 'assistant' {
    return this.#role;
  }

  get content(): string {
    return this.#content;
  }

  get createdAt(): string {
    return this.#createdAt;
  }

  get formattedCreatedAt(): string {
    return formatTime(this.#createdAt);
  }

  get isUser(): boolean {
    return this.#role === 'user';
  }
}
