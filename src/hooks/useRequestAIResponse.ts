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
      setNewAIMessageId(aiMessage.id);
    },
  });

  const clearNewAIMessage = useCallback(() => setNewAIMessageId(null), []);

  return { ...mutation, newAIMessageId, clearNewAIMessage };
}
