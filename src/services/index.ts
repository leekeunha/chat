import { ChatClient } from '@/httpClient/ChatClient';
import { MessageClient } from '@/httpClient/MessageClient';
import { ChatService } from './ChatService';
import { MessageService } from './MessageService';

export const chatService = new ChatService(new ChatClient());
export const messageService = new MessageService(new MessageClient());
