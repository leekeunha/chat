'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useMessages } from '@/hooks/useMessages';
import MessageItem from './MessageItem';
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
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useMessages(chatId);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number>(0);
  const isFirstLoadRef = useRef(true);
  const topSentinelRef = useRef<HTMLDivElement>(null);

  // 새 메시지 또는 초기 로드 시 스크롤 최하단 이동
  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;

    if (isFirstLoadRef.current && !isLoading) {
      // 초기 로드 시 즉시 최하단
      container.scrollTop = container.scrollHeight;
      isFirstLoadRef.current = false;
    } else if (!isFetchingNextPage && !isFirstLoadRef.current) {
      // 새 메시지 수신 시 부드럽게 최하단
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [data?.pages.length, data?.pages[0]?.messages.length, isLoading, isFetchingNextPage, isAILoading]);

  // 이전 메시지 로드 시 스크롤 위치 복원
  useEffect(() => {
    if (!isFetchingNextPage && prevScrollHeightRef.current > 0 && scrollContainerRef.current) {
      const newScrollHeight = scrollContainerRef.current.scrollHeight;
      const diff = newScrollHeight - prevScrollHeightRef.current;
      scrollContainerRef.current.scrollTop += diff;
      prevScrollHeightRef.current = 0;
    }
  }, [isFetchingNextPage]);

  // 스크롤 최상단 감지 - IntersectionObserver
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
        if (entries[0].isIntersecting) {
          handleFetchMore();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleFetchMore]);

  // 페이지 순서 역전: 최신 페이지(page1)가 하단, 오래된 페이지가 상단
  const allMessages: Message[] = data
    ? [...data.pages].reverse().flatMap((page) => page.messages)
    : [];

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="flex-1 overflow-y-auto px-6 py-4"
    >
      {/* 스크롤 최상단 감지 sentinel */}
      <div ref={topSentinelRef} className="h-1" />

      {/* 이전 메시지 로딩 인디케이터 */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-3">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      )}

      {/* 메시지 목록 */}
      {allMessages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          isNew={message.id === newAIMessageId}
        />
      ))}

      {/* AI 응답 로딩 */}
      {isAILoading && (
        <div className="flex justify-start mb-4">
          <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
            <div className="flex gap-1 items-center h-5">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        </div>
      )}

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
