import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchMessages } from '@/lib/apiClient';
import type { PaginatedMessages } from '@/lib/types';

export function useMessages(chatId: string) {
  return useInfiniteQuery<PaginatedMessages>({
    queryKey: ['messages', chatId],
    queryFn: ({ pageParam }) => fetchMessages(chatId, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    enabled: !!chatId,
  });
}
