import { useQuery } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';

export function useChats() {
  const chatClient = new ChatClient();
  const chatService = new ChatService(chatClient);

  return useQuery({
    queryKey: ['chats'],
    queryFn: () => chatService.fetchChats(),
  });
}
