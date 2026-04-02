import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useChatActions } from './useChatActions';
import { PENDING_MSG_KEY } from '@/constants';

export function useChatPage(chatId: string) {
  const router = useRouter();
  const initialSentRef = useRef(false);
  const { sendMessage, clearNewAIMessage, ...rest } = useChatActions(chatId);

  useEffect(() => {
    if (initialSentRef.current) {
      return;
    }
    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (pending) {
      initialSentRef.current = true;
      sessionStorage.removeItem(PENDING_MSG_KEY);
      sendMessage(pending).catch(() => router.push('/'));
    }
  }, [sendMessage, router]);

  const handleSubmit = useCallback(
    async (content: string) => {
      clearNewAIMessage();
      await sendMessage(content);
    },
    [clearNewAIMessage, sendMessage]
  );

  return { handleSubmit, ...rest };
}
