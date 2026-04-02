'use client';

import MessageItem from './MessageItem';
import DateSeparator from './DateSeparator';
import AIErrorMessage from './AIErrorMessage';
import LoadingDots from './LoadingDots';
import { useMessageList } from '@/hooks/useMessageList';
import type { MessageListProps } from './types';

export default function MessageList({
  chatId,
  isAILoading,
  aiError,
  newAIMessageId,
  onRetry,
}: MessageListProps) {
  const { messagesWithSeparators, isLoading, isFetchingNextPage, scrollContainerRef, topSentinelRef } =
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

      {messagesWithSeparators.map(({ message, showDateSeparator, dateLabel }) => (
        <div key={message.id}>
          {showDateSeparator && <DateSeparator label={dateLabel} />}
          <MessageItem message={message} isNew={message.id === newAIMessageId} />
        </div>
      ))}

      {aiError && <AIErrorMessage message={aiError} onRetry={onRetry} />}
    </div>
  );
}
