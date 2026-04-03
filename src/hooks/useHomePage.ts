import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateChatRoom } from './useCreateChatRoom';
import { PENDING_MSG_KEY, HOME_DRAFT_KEY } from '@/constants';

export function useHomePage() {
  const router = useRouter();
  const { mutateAsync: createChatRoom, isPending: isCreatingChatRoom } = useCreateChatRoom();

  const [draft, setDraft] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
    }
    return '';
  });

  useEffect(() => {
    // PENDING_MSG_KEY가 있으면 방금 채팅방을 만든 직후 홈으로 돌아온 상황이므로
    // draft를 복원하지 않는다 (곧 채팅 페이지로 리다이렉트될 예정)
    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (!pending) {
      const saved = sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
      setDraft(saved);
    }
  }, []);

  const handleDraftChange = useCallback((value: string) => {
    setDraft(value);
    sessionStorage.setItem(HOME_DRAFT_KEY, value);
  }, []);

  const handleSubmit = useCallback(async (content: string) => {
    const chatRoom = await createChatRoom(content);
    sessionStorage.setItem(PENDING_MSG_KEY, content);
    sessionStorage.removeItem(HOME_DRAFT_KEY);
    router.push(`/c/${chatRoom.id}`);
  }, [createChatRoom, router]);

  return { draft, isCreatingChatRoom, handleDraftChange, handleSubmit };
}
