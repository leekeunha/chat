import type { RemoteChat } from './RemoteChat';
import { formatTime } from '@/lib/utils';

export class ChatModel {
  readonly #id: string;
  readonly #title: string;
  readonly #lastMessage: string | null;
  readonly #lastMessageAt: string | null;
  readonly #createdAt: string;

  constructor(data: RemoteChat) {
    this.#id = data.id;
    this.#title = data.title;
    this.#lastMessage = data.lastMessage;
    this.#lastMessageAt = data.lastMessageAt;
    this.#createdAt = data.createdAt;
  }

  get id(): string {
    return this.#id;
  }

  get title(): string {
    return this.#title;
  }

  get lastMessage(): string | null {
    return this.#lastMessage;
  }

  get lastMessageAt(): string | null {
    return this.#lastMessageAt;
  }

  get createdAt(): string {
    return this.#createdAt;
  }

  get formattedLastMessageAt(): string | null {
    return this.#lastMessageAt ? formatTime(this.#lastMessageAt) : null;
  }

  withTitle(title: string): ChatModel {
    return new ChatModel({
      id: this.#id,
      title,
      lastMessage: this.#lastMessage,
      lastMessageAt: this.#lastMessageAt,
      createdAt: this.#createdAt,
    });
  }
}
