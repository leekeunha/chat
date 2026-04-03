import { useQuery } from '@tanstack/react-query';
import { chatService } from '@/services';

export function useChatRooms() {
  return useQuery({
    queryKey: ['chatRooms'],
    queryFn: () => chatService.fetchChatRooms(),
  });
}
