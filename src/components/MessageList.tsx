'use client';

import MessageItem from './MessageItem';
import { formatDate } from '@/lib/utils';
import { useMessageList } from '@/hooks/useMessageList';
import type { MessageListProps } from './types';

export default function MessageList({
  chatId,
  isAILoading,
  aiError,
  newAIMessageId,
  onRetry,
}: MessageListProps) {
  const { allMessages, isLoading, isFetchingNextPage, scrollContainerRef, topSentinelRef } =
    useMessageList(chatId, isAILoading);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <LoadingDots size="md" />
      </div>
    );
  }

  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-4">
      <div ref={topSentinelRef} className="h-1" />

      {isFetchingNextPage && (
        <div className="flex justify-center py-3">
          <LoadingDots size="sm" />
        </div>
      )}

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
            <MessageItem message={message} isNew={message.id === newAIMessageId} />
          </div>
        );
      })}

      {aiError && (
        <div className="flex justify-start mb-4">
          <div className="bg-red-50 border border-red-200 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-red-600 flex items-center gap-3">
            <span>{aiError}</span>
            <button onClick={onRetry} className="text-xs text-red-500 underline hover:text-red-700">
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
