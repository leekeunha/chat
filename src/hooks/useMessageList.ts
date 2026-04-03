import { useMemo } from 'react';
import { useMessages } from './useMessages';
import { useInfiniteScroll } from './useInfiniteScroll';
import { formatDate } from '@/lib/utils';
import type { Message } from '@/models/Message';

export interface MessageWithSeparator {
  message: Message;
  showDateSeparator: boolean;
  dateLabel: string;
}

export function useMessageList(chatId: string, isAILoading: boolean) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useMessages(chatId);

  // React Query는 pages[0]이 가장 최근 페이지이므로, 역순으로 뒤집어 시간순으로 만든다.
  const allMessages: Message[] = useMemo(
    () => (data ? [...data.pages].reverse().flatMap((page) => page.messages) : []),
    [data]
  );

  const messagesWithSeparators: MessageWithSeparator[] = useMemo(
    () =>
      allMessages.map((message, index) => {
        const currentDate = formatDate(message.createdAt);
        const prevDate = index > 0 ? formatDate(allMessages[index - 1].createdAt) : null;
        return {
          message,
          showDateSeparator: currentDate !== prevDate,
          dateLabel: formatDate(message.createdAt),
        };
      }),
    [allMessages]
  );

  const { scrollContainerRef, topSentinelRef } = useInfiniteScroll({
    isLoading,
    isFetchingNextPage,
    hasNextPage: hasNextPage ?? false,
    isAILoading,
    messagesLength: allMessages.length,
    onFetchMore: fetchNextPage,
  });

  return { messagesWithSeparators, isLoading, isFetchingNextPage, scrollContainerRef, topSentinelRef };
}
