import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';
import { QUERY_KEYS } from '@/constants';

export function useCreateChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => chatService.createChat(message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
    },
  });
}
