import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateChatTitle } from '@/lib/apiClient';

export function useUpdateChatTitle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      updateChatTitle(chatId, title),
    onSuccess: (updatedChat) => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
      queryClient.setQueryData(['chats', updatedChat.id], updatedChat);
    },
  });
}
