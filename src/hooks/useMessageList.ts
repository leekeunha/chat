import { useEffect, useRef, useCallback, useMemo } from 'react';
import { useMessages } from './useMessages';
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
        const currentDate = message.createdAt.slice(0, 10);
        const prevDate = index > 0 ? allMessages[index - 1].createdAt.slice(0, 10) : null;
        return {
          message,
          showDateSeparator: currentDate !== prevDate,
          dateLabel: formatDate(message.createdAt),
        };
      }),
    [allMessages]
  );

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number>(0);
  const isFirstLoadRef = useRef(true);
  const topSentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollContainerRef.current) {
      return;
    }
    const container = scrollContainerRef.current;
    if (isFirstLoadRef.current && !isLoading) {
      container.scrollTop = container.scrollHeight;
      isFirstLoadRef.current = false;
    } else if (!isFetchingNextPage && !isFirstLoadRef.current) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [allMessages.length, isLoading, isFetchingNextPage, isAILoading]);

  useEffect(() => {
    const shouldRestore =
      !isFetchingNextPage &&
      prevScrollHeightRef.current > 0 &&
      scrollContainerRef.current !== null;

    if (!shouldRestore) {
      return;
    }

    const diff = scrollContainerRef.current!.scrollHeight - prevScrollHeightRef.current;
    scrollContainerRef.current!.scrollTop += diff;
    prevScrollHeightRef.current = 0;
  }, [isFetchingNextPage]);

  const handleFetchMore = useCallback(() => {
    const canFetch = hasNextPage && !isFetchingNextPage && scrollContainerRef.current !== null;
    if (!canFetch) {
      return;
    }
    prevScrollHeightRef.current = scrollContainerRef.current!.scrollHeight;
    fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    const sentinel = topSentinelRef.current;
    if (!sentinel) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleFetchMore();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleFetchMore]);

  return { messagesWithSeparators, isLoading, isFetchingNextPage, scrollContainerRef, topSentinelRef };
}
