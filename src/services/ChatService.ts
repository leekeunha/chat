import type { ChatClient } from '@/httpClient/ChatClient';
import { Chat } from '@/models/Chat';

export class ChatService {
  constructor(private readonly client: ChatClient) {}

  async fetchChatRooms(): Promise<Chat[]> {
    const data = await this.client.fetchChatRooms();
    return data.map((item) => new Chat(item));
  }

  async createChatRoom(firstMessage: string): Promise<Chat> {
    const data = await this.client.createChatRoom(firstMessage);
    return new Chat(data);
  }

  async deleteChatRoom(chatId: string): Promise<void> {
    return this.client.deleteChatRoom(chatId);
  }

  async renameChatRoom(chatId: string, title: string): Promise<Chat> {
    const data = await this.client.renameChatRoom(chatId, title);
    return new Chat(data);
  }
}
