import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter, usePathname } from 'next/navigation';
import { chatService } from '@/services';
import { QUERY_KEYS } from '@/constants';

export function useDeleteChat() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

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
