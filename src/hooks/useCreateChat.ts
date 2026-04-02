import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createChat } from '@/lib/apiClient';

export function useCreateChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => createChat(message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
}
