import { useQuery } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';

export function useChats() {
  return useQuery({
    queryKey: ['chats'],
    queryFn: () => new ChatService(new ChatClient()).fetchChats(),
  });
}
