'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import MessageForm from '@/components/MessageForm';
import { useCreateChat } from '@/hooks/useCreateChat';
import { PENDING_MSG_KEY, HOME_DRAFT_KEY } from '@/constants/storage';

export default function HomePage() {
  const router = useRouter();
  const { mutateAsync: createChat, isPending } = useCreateChat();

  // hard navigation 후에도 홈에서 입력한 메시지 상태 유지 (sessionStorage 활용)
  const [draft, setDraft] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
    }
    return '';
  });

  const handleValueChange = useCallback((value: string) => {
    setDraft(value);
    sessionStorage.setItem(HOME_DRAFT_KEY, value);
  }, []);

  const handleSubmit = useCallback(
    async (content: string) => {
      // 채팅방 생성 후 해당 채팅방으로 이동
      // 이동 전 pendingMessage를 sessionStorage에 저장 (hard navigation 대비)
      const chat = await createChat(content);
      sessionStorage.setItem(PENDING_MSG_KEY, content);
      sessionStorage.removeItem(HOME_DRAFT_KEY);
      router.push(`/c/${chat.id}`);
    },
    [createChat, router]
  );

  // 홈 복귀 시 draft 초기화 (성공적으로 채팅방 이동 후)
  useEffect(() => {
    // pending message가 없으면 draft 복원
    const pending = sessionStorage.getItem(PENDING_MSG_KEY);
    if (!pending) {
      const saved = sessionStorage.getItem(HOME_DRAFT_KEY) ?? '';
      setDraft(saved);
    }
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">무엇을 도와드릴까요?</h1>
        <p className="mt-2 text-gray-500 text-sm">
          아래에 메시지를 입력하면 새 채팅이 시작됩니다.
        </p>
      </div>

      <div className="w-full max-w-2xl">
        <MessageForm
          onSubmit={handleSubmit}
          disabled={isPending}
          initialValue={draft}
          onValueChange={handleValueChange}
        />
      </div>
    </div>
  );
}
