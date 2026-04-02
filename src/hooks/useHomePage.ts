import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateChat } from './useCreateChat';
import { PENDING_MSG_KEY, HOME_DRAFT_KEY } from '@/constants';

export function useHomePage() {
  const router = useRouter();
  const { mutateAsync: createChat, isPending } = useCreateChat();

  const [draft, setDraft] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
    }
    return '';
  });

  useEffect(() => {
    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (!pending) {
      const saved = sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
      setDraft(saved);
    }
  }, []);

  const handleValueChange = useCallback((value: string) => {
    setDraft(value);
    sessionStorage.setItem(HOME_DRAFT_KEY, value);
  }, []);

  const handleSubmit = useCallback(async (content: string) => {
    const chat = await createChat(content);
    sessionStorage.setItem(PENDING_MSG_KEY, content);
    sessionStorage.removeItem(HOME_DRAFT_KEY);
    router.push(`/c/${chat.id}`);
  }, [createChat, router]);

  return { draft, isPending, handleValueChange, handleSubmit };
}
