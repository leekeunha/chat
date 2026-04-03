import { useInfiniteQuery } from '@tanstack/react-query';
import { messageService } from '@/services';
import type { PaginatedMessageModels } from '@/services/types';

export function useMessages(chatId: string) {
  return useInfiniteQuery<PaginatedMessageModels>({
    queryKey: ['messages', chatId],
    queryFn: ({ pageParam }) => messageService.fetchMessages(chatId, pageParam as number),
    initialPageParam: 1,
    // hasMore가 false이면 undefined를 반환해 더 이상 페이지를 요청하지 않는다.
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    enabled: !!chatId,
  });
}
