import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messageService } from '@/services';

export function useRequestAIResponse(chatId: string) {
  const queryClient = useQueryClient();
  const [newAIMessageId, setNewAIMessageId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => messageService.requestAIResponse(chatId),
    onSuccess: (aiMessage) => {
      queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] });
      // 방금 도착한 AI 메시지 ID를 추적해서 해당 메시지에만 fade-in 애니메이션을 적용한다.
      setNewAIMessageId(aiMessage.id);
    },
  });

  // 애니메이션이 끝나면 컴포넌트에서 이 함수를 호출해 id를 초기화한다.
  const clearNewAIMessage = useCallback(() => setNewAIMessageId(null), []);

  return { ...mutation, newAIMessageId, clearNewAIMessage };
}
