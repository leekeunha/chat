import { useMemo } from 'react';
import { useMessages } from './useMessages';
import { useInfiniteScroll } from './useInfiniteScroll';
import { formatDate } from '@/lib/utils';
import type { MessageModel } from '@/models/MessageModel';

export interface MessageWithSeparator {
  message: MessageModel;
  showDateSeparator: boolean;
  dateLabel: string;
}

export function useMessageList(chatId: string, isAILoading: boolean) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useMessages(chatId);

  const allMessages: MessageModel[] = useMemo(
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
