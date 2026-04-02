import { useQuery } from '@tanstack/react-query';
import { fetchChats } from '@/lib/apiClient';

export function useChats() {
  return useQuery({
    queryKey: ['chats'],
    queryFn: fetchChats,
  });
}
