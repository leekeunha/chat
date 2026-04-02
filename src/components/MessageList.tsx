'use client';

import { useEffect, useRef, useCallback, useMemo } from 'react';
import { useMessages } from '@/hooks/useMessages';
import MessageItem from './MessageItem';
import { formatDate } from '@/lib/utils';
import type { Message } from '@/lib/types';

interface MessageListProps {
  chatId: string;
  isAILoading: boolean;
  aiError: string | null;
  newAIMessageId: string | null;
  onRetry: () => void;
}

export default function MessageList({
  chatId,
  isAILoading,
  aiError,
  newAIMessageId,
  onRetry,
}: MessageListProps) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useMessages(chatId);

  // 페이지 순서 역전: 최신 페이지(page1)가 하단, 오래된 페이지가 상단
  const allMessages: Message[] = useMemo(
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
    if (
      !isFetchingNextPage &&
      prevScrollHeightRef.current > 0 &&
      scrollContainerRef.current
    ) {
      const diff =
        scrollContainerRef.current.scrollHeight - prevScrollHeightRef.current;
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
      (entries) => {
        if (entries[0].isIntersecting) handleFetchMore();
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleFetchMore]);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <LoadingDots size="md" />
      </div>
    );
  }

  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-4">
      {/* 스크롤 최상단 감지 sentinel */}
      <div ref={topSentinelRef} className="h-1" />

      {/* 이전 메시지 로딩 인디케이터 */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-3">
          <LoadingDots size="sm" />
        </div>
      )}

      {/* 메시지 목록 */}
      {allMessages.map((message, index) => {
        const currentDate = message.createdAt.slice(0, 10);
        const prevDate = index > 0 ? allMessages[index - 1].createdAt.slice(0, 10) : null;
        const showDateSeparator = currentDate !== prevDate;
        return (
          <div key={message.id}>
            {showDateSeparator && (
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 flex-shrink-0">
                  {formatDate(message.createdAt)}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            )}
            <MessageItem
              message={message}
              isNew={message.id === newAIMessageId}
            />
          </div>
        );
      })}

      {/* AI 응답 에러 */}
      {aiError && (
        <div className="flex justify-start mb-4">
          <div className="bg-red-50 border border-red-200 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-red-600 flex items-center gap-3">
            <span>{aiError}</span>
            <button
              onClick={onRetry}
              className="text-xs text-red-500 underline hover:text-red-700"
            >
              재시도
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LoadingDots({ size }: { size: 'sm' | 'md' }) {
  const dot =
    size === 'md'
      ? 'w-2 h-2 bg-gray-400 rounded-full animate-bounce'
      : 'w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce';
  return (
    <div className="flex gap-1 items-center">
      <span className={`${dot} [animation-delay:0ms]`} />
      <span className={`${dot} [animation-delay:150ms]`} />
      <span className={`${dot} [animation-delay:300ms]`} />
    </div>
  );
}
