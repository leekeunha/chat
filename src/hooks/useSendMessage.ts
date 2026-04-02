import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MessageClient } from '@/httpClient/MessageClient';
import { MessageService } from '@/services/MessageService';
import { QUERY_KEYS } from '@/constants';

export function useSendMessage(chatId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => {
      const client = new MessageClient();
      const service = new MessageService(client);
      return service.sendMessage(chatId, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messages(chatId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
    },
  });
}
