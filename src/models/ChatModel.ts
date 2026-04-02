import type { RemoteChat } from './RemoteChat';
import { formatTime } from '@/lib/utils';

export class ChatModel {
  private readonly _id: string;
  private readonly _title: string;
  private readonly _lastMessage: string | null;
  private readonly _lastMessageAt: string | null;
  private readonly _createdAt: string;

  constructor(data: RemoteChat) {
    this._id = data.id;
    this._title = data.title;
    this._lastMessage = data.lastMessage;
    this._lastMessageAt = data.lastMessageAt;
    this._createdAt = data.createdAt;
  }

  get id(): string {
    return this._id;
  }

  get title(): string {
    return this._title;
  }

  get lastMessage(): string | null {
    return this._lastMessage;
  }

  get lastMessageAt(): string | null {
    return this._lastMessageAt;
  }

  get createdAt(): string {
    return this._createdAt;
  }

  get formattedLastMessageAt(): string | null {
    return this._lastMessageAt ? formatTime(this._lastMessageAt) : null;
  }

  withTitle(title: string): ChatModel {
    return new ChatModel({
      id: this._id,
      title,
      lastMessage: this._lastMessage,
      lastMessageAt: this._lastMessageAt,
      createdAt: this._createdAt,
    });
  }
}
