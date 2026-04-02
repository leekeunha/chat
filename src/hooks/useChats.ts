import { useQuery } from '@tanstack/react-query';
import { chatService } from '@/services';
import { QUERY_KEYS } from '@/constants';

export function useChats() {
  return useQuery({
    queryKey: QUERY_KEYS.chats,
    queryFn: () => chatService.fetchChats(),
  });
}
