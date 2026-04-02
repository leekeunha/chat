import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messageService } from '@/services';
import { QUERY_KEYS } from '@/constants';

export function useRequestAIResponse(chatId: string) {
  const queryClient = useQueryClient();
  const [newAIMessageId, setNewAIMessageId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => messageService.requestAIResponse(chatId),
    onSuccess: (aiMessage) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messages(chatId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
      setNewAIMessageId(aiMessage.id);
    },
  });

  const clearNewAIMessage = useCallback(() => setNewAIMessageId(null), []);

  return { ...mutation, newAIMessageId, clearNewAIMessage };
}
