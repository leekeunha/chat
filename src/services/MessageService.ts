import type { MessageClient } from '@/httpClient/MessageClient';
import { Message } from '@/models/Message';
import type { PaginatedMessageModels } from './types';

export type { PaginatedMessageModels };

export class MessageService {
  constructor(private readonly client: MessageClient) {}

  async fetchMessages(chatId: string, page: number): Promise<PaginatedMessageModels> {
    const data = await this.client.fetchMessages(chatId, page);
    return {
      messages: data.messages.map((item) => new Message(item)),
      page: data.page,
      totalPages: data.totalPages,
      hasMore: data.hasMore,
    };
  }

  async sendMessage(chatId: string, content: string): Promise<Message> {
    const data = await this.client.sendMessage(chatId, content);
    return new Message(data);
  }

  async requestAIResponse(chatId: string): Promise<Message> {
    const data = await this.client.requestAIResponse(chatId);
    return new Message(data);
  }
}
