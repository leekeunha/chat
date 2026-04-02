import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { MessageClient } from '@/httpClient/MessageClient';
import { MessageService } from '@/services/MessageService';

export function useChatActions(chatId: string) {
  const queryClient = useQueryClient();

  const messageClient = new MessageClient();
  const messageService = new MessageService(messageClient);

  const [isSending, setIsSending] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [newAIMessageId, setNewAIMessageId] = useState<string | null>(null);

  const invalidateMessages = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
    queryClient.invalidateQueries({ queryKey: ['chats'] });
  }, [chatId, queryClient]);

  const sendMessage = useCallback(
    async (content: string) => {
      setIsSending(true);
      setAiError(null);

      let sendError = false;
      try {
        await messageService.sendMessage(chatId, content);
        invalidateMessages();
      } catch (err) {
        sendError = true;
        const msg = err instanceof Error ? err.message : '메시지 전송에 실패했습니다.';
        setAiError(msg);
      } finally {
        setIsSending(false);
      }

      if (sendError) return;

      // AI 응답 (서버에서 2초 지연)
      setIsAILoading(true);
      try {
        const aiMessage = await messageService.requestAIResponse(chatId);
        invalidateMessages();
        setNewAIMessageId(aiMessage.id);
      } catch {
        setAiError('AI 응답을 받지 못했습니다. 다시 시도해주세요.');
      } finally {
        setIsAILoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chatId, invalidateMessages]
  );

  const clearNewAIMessage = useCallback(() => {
    setNewAIMessageId(null);
  }, []);

  const retryAI = useCallback(async () => {
    setIsAILoading(true);
    setAiError(null);
    try {
      const aiMessage = await messageService.requestAIResponse(chatId);
      invalidateMessages();
      setNewAIMessageId(aiMessage.id);
    } catch {
      setAiError('AI 응답을 받지 못했습니다. 다시 시도해주세요.');
    } finally {
      setIsAILoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, invalidateMessages]);

  return {
    sendMessage,
    isSending,
    isAILoading,
    aiError,
    newAIMessageId,
    clearNewAIMessage,
    retryAI,
  };
}
