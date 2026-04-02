import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messageService } from '@/services';
import { QUERY_KEYS } from '@/constants';

export function useSendMessage(chatId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => messageService.sendMessage(chatId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messages(chatId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
    },
  });
}
