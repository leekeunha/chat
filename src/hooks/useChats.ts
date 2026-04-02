import { useQuery } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';
import { QUERY_KEYS } from '@/constants';

export function useChats() {
  const chatClient = new ChatClient();
  const chatService = new ChatService(chatClient);

  return useQuery({
    queryKey: QUERY_KEYS.chats,
    queryFn: () => chatService.fetchChats(),
  });
}
