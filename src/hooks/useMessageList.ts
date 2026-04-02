import { useEffect, useRef, useCallback, useMemo } from 'react';
import { useMessages } from './useMessages';
import type { MessageModel } from '@/models/MessageModel';

export function useMessageList(chatId: string, isAILoading: boolean) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useMessages(chatId);

  const allMessages: MessageModel[] = useMemo(
    () => (data ? [...data.pages].reverse().flatMap((page) => page.messages) : []),
    [data]
  );

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number>(0);
  const isFirstLoadRef = useRef(true);
  const topSentinelRef = useRef<HTMLDivElement>(null);

  // 새 메시지 또는 초기 로드 시 스크롤 최하단 이동
  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    if (isFirstLoadRef.current && !isLoading) {
      container.scrollTop = container.scrollHeight;
      isFirstLoadRef.current = false;
    } else if (!isFetchingNextPage && !isFirstLoadRef.current) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [allMessages.length, isLoading, isFetchingNextPage, isAILoading]);

  // 이전 메시지 로드 시 스크롤 위치 복원
  useEffect(() => {
    if (!isFetchingNextPage && prevScrollHeightRef.current > 0 && scrollContainerRef.current) {
      const diff = scrollContainerRef.current.scrollHeight - prevScrollHeightRef.current;
      scrollContainerRef.current.scrollTop += diff;
      prevScrollHeightRef.current = 0;
    }
  }, [isFetchingNextPage]);

  // 스크롤 최상단 감지 (IntersectionObserver)
  const handleFetchMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage && scrollContainerRef.current) {
      prevScrollHeightRef.current = scrollContainerRef.current.scrollHeight;
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    const sentinel = topSentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) handleFetchMore(); },
      { threshold: 0.1 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleFetchMore]);

  return { allMessages, isLoading, isFetchingNextPage, scrollContainerRef, topSentinelRef };
}
