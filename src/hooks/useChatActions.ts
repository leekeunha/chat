import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { MessageClient } from '@/httpClient/MessageClient';
import { MessageService } from '@/services/MessageService';
import { QUERY_KEYS, ERROR_MESSAGES } from '@/constants';

export function useChatActions(chatId: string) {
  const queryClient = useQueryClient();

  const messageClient = new MessageClient();
  const messageService = new MessageService(messageClient);

  const [isSending, setIsSending] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [newAIMessageId, setNewAIMessageId] = useState<string | null>(null);

  const invalidateMessages = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messages(chatId) });
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
  }, [chatId, queryClient]);

  const requestAIMessage = useCallback(async () => {
    setIsAILoading(true);
    setAiError(null);
    try {
      const aiMessage = await messageService.requestAIResponse(chatId);
      invalidateMessages();
      setNewAIMessageId(aiMessage.id);
    } catch {
      setAiError(ERROR_MESSAGES.aiResponse);
    } finally {
      setIsAILoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, invalidateMessages]);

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
        const msg = err instanceof Error ? err.message : ERROR_MESSAGES.sendMessage;
        setAiError(msg);
      } finally {
        setIsSending(false);
      }

      if (sendError) {
        return;
      }

      await requestAIMessage();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chatId, invalidateMessages, requestAIMessage]
  );

  const clearNewAIMessage = useCallback(() => {
    setNewAIMessageId(null);
  }, []);

  return {
    sendMessage,
    isSending,
    isAILoading,
    aiError,
    newAIMessageId,
    clearNewAIMessage,
    retryAI: requestAIMessage,
  };
}
