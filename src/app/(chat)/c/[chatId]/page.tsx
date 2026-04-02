'use client';

import { use, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import MessageForm from '@/components/MessageForm';
import MessageList from '@/components/MessageList';
import { useChatActions } from '@/hooks/useChatActions';

const PENDING_MSG_KEY = 'pendingMessage';

interface ChatPageProps {
  params: Promise<{ chatId: string }>;
}

export default function ChatPage({ params }: ChatPageProps) {
  const { chatId } = use(params);
  const router = useRouter();
  const initialSentRef = useRef(false);

  const {
    sendMessage,
    isSending,
    isAILoading,
    aiError,
    newAIMessageId,
    retryAI,
    clearNewAIMessage,
  } = useChatActions(chatId);

  // 홈에서 입력된 메시지가 있으면 즉시 전송 (hard navigation 대비 sessionStorage 활용)
  useEffect(() => {
    if (initialSentRef.current) return;

    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (pending) {
      initialSentRef.current = true;
      sessionStorage.removeItem(PENDING_MSG_KEY);
      sendMessage(pending).catch(() => {
        // 전송 실패 시 홈으로
        router.push('/');
      });
    }
  }, [sendMessage, router]);

  const handleSubmit = async (content: string) => {
    clearNewAIMessage();
    await sendMessage(content);
  };

  const isInputDisabled = isSending || isAILoading;

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <MessageList
        chatId={chatId}
        isAILoading={isAILoading}
        aiError={aiError}
        newAIMessageId={newAIMessageId}
        onRetry={retryAI}
      />

      <div className="border-t border-gray-200 px-6 py-4 bg-white">
        <MessageForm
          onSubmit={handleSubmit}
          disabled={isInputDisabled}
        />
      </div>
    </div>
  );
}
