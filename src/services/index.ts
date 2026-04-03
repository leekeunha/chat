import { ChatClient } from '@/httpClient/ChatClient';
import { MessageClient } from '@/httpClient/MessageClient';
import { ChatService } from './ChatService';
import { MessageService } from './MessageService';

// 서비스 인스턴스를 싱글톤으로 export. 훅에서 직접 import해서 사용한다.
export const chatService = new ChatService(new ChatClient());
export const messageService = new MessageService(new MessageClient());
