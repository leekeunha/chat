import type { ChatClient } from '@/httpClient/ChatClient';
import { ChatModel } from '@/models/ChatModel';

export class ChatService {
  constructor(private readonly client: ChatClient) {}

  async fetchChats(): Promise<ChatModel[]> {
    const data = await this.client.fetchChats();
    return data.map((item) => new ChatModel(item));
  }

  async fetchChat(chatId: string): Promise<ChatModel> {
    const data = await this.client.fetchChat(chatId);
    return new ChatModel(data);
  }

  async createChat(message: string): Promise<ChatModel> {
    const data = await this.client.createChat(message);
    return new ChatModel(data);
  }

  async deleteChat(chatId: string): Promise<void> {
    return this.client.deleteChat(chatId);
  }

  async updateChatTitle(chatId: string, title: string): Promise<ChatModel> {
    const data = await this.client.updateChatTitle(chatId, title);
    return new ChatModel(data);
  }
}
