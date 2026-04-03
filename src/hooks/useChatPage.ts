import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useSendMessage } from './useSendMessage';
import { useRequestAIResponse } from './useRequestAIResponse';
import { PENDING_MSG_KEY } from '@/constants';

export function useChatPage(chatId: string) {
  const router = useRouter();
  const initialSentRef = useRef(false);

  const sendMessage = useSendMessage(chatId);
  const aiResponse = useRequestAIResponse(chatId);

  const sendAndRespond = useCallback(
    (content: string, onError?: () => void) => {
      aiResponse.clearNewAIMessage();
      sendMessage.mutate(content, {
        onSuccess: () => aiResponse.mutate(),
        onError,
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chatId],
  );

  useEffect(() => {
    if (initialSentRef.current) {
      return;
    }
    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (pending) {
      initialSentRef.current = true;
      sessionStorage.removeItem(PENDING_MSG_KEY);
      sendAndRespond(pending, () => router.push('/'));
    }
  }, [sendAndRespond, router]);

  const handleSubmit = useCallback(
    (content: string) => sendAndRespond(content),
    [sendAndRespond],
  );

  let aiError: string | null = null;
  if (sendMessage.error instanceof Error) { aiError = sendMessage.error.message; }
  else if (aiResponse.error instanceof Error) { aiError = aiResponse.error.message; }

  return {
    handleSubmit,
    isSending: sendMessage.isPending,
    isAILoading: aiResponse.isPending,
    aiError,
    newAIMessageId: aiResponse.newAIMessageId,
    clearNewAIMessage: aiResponse.clearNewAIMessage,
    retryAI: aiResponse.mutate,
  };
}
