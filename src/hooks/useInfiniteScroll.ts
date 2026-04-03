import { useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  isAILoading: boolean;
  messagesLength: number;
  onFetchMore: () => void;
}

export function useInfiniteScroll({
  isLoading,
  isFetchingNextPage,
  hasNextPage,
  isAILoading,
  messagesLength,
  onFetchMore,
}: UseInfiniteScrollOptions) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  // 이전 페이지 로드 전 scrollHeight를 기억해두고, 로드 후 차이만큼 scrollTop을 보정해서
  // 위쪽 메시지가 추가돼도 현재 보던 위치가 유지되게 한다.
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
  }, [messagesLength, isLoading, isFetchingNextPage, isAILoading]);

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
    onFetchMore();
  }, [hasNextPage, isFetchingNextPage, onFetchMore]);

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

  return { scrollContainerRef, topSentinelRef };
}
