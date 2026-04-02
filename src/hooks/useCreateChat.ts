import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';
import { QUERY_KEYS } from '@/constants';

export function useCreateChat() {
  const queryClient = useQueryClient();

  const chatClient = new ChatClient();
  const chatService = new ChatService(chatClient);

  return useMutation({
    mutationFn: (message: string) => chatService.createChat(message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
    },
  });
}
