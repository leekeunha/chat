import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messageService } from '@/services';

export function useSendMessage(chatId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => messageService.sendMessage(chatId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', chatId] });
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] });
    },
  });
}
