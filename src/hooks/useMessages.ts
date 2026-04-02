import { useInfiniteQuery } from '@tanstack/react-query';
import { messageService } from '@/services';
import { QUERY_KEYS } from '@/constants';
import type { PaginatedMessageModels } from '@/services/types';

export function useMessages(chatId: string) {
  return useInfiniteQuery<PaginatedMessageModels>({
    queryKey: QUERY_KEYS.messages(chatId),
    queryFn: ({ pageParam }) => messageService.fetchMessages(chatId, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    enabled: !!chatId,
  });
}
