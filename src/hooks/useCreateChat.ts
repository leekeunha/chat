import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';

export function useCreateChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => chatService.createChat(message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
}
