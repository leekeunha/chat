'use client';

import { use, useEffect, useRef } from 'react';
import MessageForm, { type MessageFormHandle } from '@/components/MessageForm';
import MessageList from '@/components/MessageList';
import AILoadingBar from '@/components/AILoadingBar';
import { useChatPage } from '@/hooks/useChatPage';
import type { ChatPageProps } from './types';

export default function ChatPage({ params }: ChatPageProps) {
  const { chatId } = use(params);
  const formRef = useRef<MessageFormHandle>(null);
  const { handleSubmit, isSending, isAILoading, aiError, newAIMessageId, retryAI } = useChatPage(chatId);

  useEffect(() => {
    if (!isAILoading && !isSending) {
      formRef.current?.focus();
    }
  }, [isAILoading, isSending]);

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <AILoadingBar isLoading={isAILoading} />
      <MessageList
        chatId={chatId}
        isAILoading={isAILoading}
        aiError={aiError}
        newAIMessageId={newAIMessageId}
        onRetry={retryAI}
      />
      <div className="border-t border-gray-200 px-6 py-4 bg-white">
        <MessageForm
          ref={formRef}
          onSubmit={handleSubmit}
          disabled={isSending || isAILoading}
        />
      </div>
    </div>
  );
}
