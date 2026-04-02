import type { RemoteMessage } from './RemoteMessage';
import { formatTime } from '@/lib/utils';

export class MessageModel {
  private readonly _id: string;
  private readonly _chatId: string;
  private readonly _role: 'user' | 'assistant';
  private readonly _content: string;
  private readonly _createdAt: string;

  constructor(data: RemoteMessage) {
    this._id = data.id;
    this._chatId = data.chatId;
    this._role = data.role;
    this._content = data.content;
    this._createdAt = data.createdAt;
  }

  get id(): string {
    return this._id;
  }

  get chatId(): string {
    return this._chatId;
  }

  get role(): 'user' | 'assistant' {
    return this._role;
  }

  get content(): string {
    return this._content;
  }

  get createdAt(): string {
    return this._createdAt;
  }

  get formattedCreatedAt(): string {
    return formatTime(this._createdAt);
  }

  get isUser(): boolean {
    return this._role === 'user';
  }
}
