import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sendMessage, requestAIResponse } from '@/lib/apiClient';
import type { Message } from '@/lib/types';

interface ChatActionsState {
  isAILoading: boolean;
  aiError: string | null;
  newAIMessageId: string | null;
}

export function useChatActions(chatId: string) {
  const queryClient = useQueryClient();
  const [state, setState] = useState<ChatActionsState>({
    isAILoading: false,
    aiError: null,
    newAIMessageId: null,
  });

  const sendMutation = useMutation({
    mutationFn: (content: string) => sendMessage(chatId, content),
    onSuccess: async () => {
      // 사용자 메시지 반영
      await queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
      await queryClient.invalidateQueries({ queryKey: ['chats'] });

      // AI 응답 요청 (2초 지연은 서버에서 처리)
      setState((s) => ({ ...s, isAILoading: true, aiError: null }));
      try {
        const aiMessage: Message = await requestAIResponse(chatId);
        await queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
        await queryClient.invalidateQueries({ queryKey: ['chats'] });
        setState((s) => ({
          ...s,
          isAILoading: false,
          newAIMessageId: aiMessage.id,
        }));
      } catch {
        setState((s) => ({
          ...s,
          isAILoading: false,
          aiError: 'AI 응답을 받지 못했습니다. 다시 시도해주세요.',
        }));
      }
    },
  });

  const clearNewAIMessage = () => {
    setState((s) => ({ ...s, newAIMessageId: null }));
  };

  const retryAI = async () => {
    setState((s) => ({ ...s, isAILoading: true, aiError: null }));
    try {
      const aiMessage: Message = await requestAIResponse(chatId);
      await queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
      await queryClient.invalidateQueries({ queryKey: ['chats'] });
      setState((s) => ({
        ...s,
        isAILoading: false,
        newAIMessageId: aiMessage.id,
      }));
    } catch {
      setState((s) => ({
        ...s,
        isAILoading: false,
        aiError: 'AI 응답을 받지 못했습니다. 다시 시도해주세요.',
      }));
    }
  };

  return {
    sendMessage: sendMutation.mutateAsync,
    isSending: sendMutation.isPending,
    ...state,
    clearNewAIMessage,
    retryAI,
  };
}
