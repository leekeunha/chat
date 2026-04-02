import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter, usePathname } from 'next/navigation';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';
import { QUERY_KEYS } from '@/constants';

export function useDeleteChat() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  const chatClient = new ChatClient();
  const chatService = new ChatService(chatClient);

  return useMutation({
    mutationFn: (chatId: string) => chatService.deleteChat(chatId),
    onSuccess: (_data, chatId) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
      queryClient.removeQueries({ queryKey: QUERY_KEYS.messages(chatId) });

      if (pathname === `/c/${chatId}`) {
        router.push('/');
      }
    },
  });
}
