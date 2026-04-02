import type { MessageClient } from '@/httpClient/MessageClient';
import { MessageModel } from '@/models/MessageModel';

export interface PaginatedMessageModels {
  messages: MessageModel[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export class MessageService {
  constructor(private readonly client: MessageClient) {}

  async fetchMessages(chatId: string, page: number): Promise<PaginatedMessageModels> {
    const data = await this.client.fetchMessages(chatId, page);
    return {
      messages: data.messages.map((item) => new MessageModel(item)),
      page: data.page,
      totalPages: data.totalPages,
      hasMore: data.hasMore,
    };
  }

  async sendMessage(chatId: string, content: string): Promise<MessageModel> {
    const data = await this.client.sendMessage(chatId, content);
    return new MessageModel(data);
  }

  async requestAIResponse(chatId: string): Promise<MessageModel> {
    const data = await this.client.requestAIResponse(chatId);
    return new MessageModel(data);
  }
}
