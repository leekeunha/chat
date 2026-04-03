'use client';

import MessageForm from '@/components/MessageForm';
import { useHomePage } from '@/hooks/useHomePage';

export default function HomePage() {
  const { draft, isCreatingChatRoom, handleDraftChange, handleSubmit } = useHomePage();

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
          disabled={isCreatingChatRoom}
          initialValue={draft}
          onValueChange={handleDraftChange}
        />
      </div>
    </div>
  );
}
