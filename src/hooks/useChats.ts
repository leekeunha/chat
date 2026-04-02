import { useQuery } from '@tanstack/react-query';
import { chatService } from '@/services';

export function useChats() {
  return useQuery({
    queryKey: ['chats'],
    queryFn: () => chatService.fetchChats(),
  });
}
