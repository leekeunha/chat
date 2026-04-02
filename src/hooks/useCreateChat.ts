import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';

export function useCreateChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => new ChatService(new ChatClient()).createChat(message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
}
