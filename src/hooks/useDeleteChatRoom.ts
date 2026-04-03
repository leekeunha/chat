import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter, usePathname } from 'next/navigation';
import { chatService } from '@/services';

export function useDeleteChatRoom() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  return useMutation({
    mutationFn: (chatId: string) => chatService.deleteChatRoom(chatId),
    onSuccess: (_data, chatId) => {
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] });
      queryClient.removeQueries({ queryKey: ['messages', chatId] });

      if (pathname === `/c/${chatId}`) {
        router.push('/');
      }
    },
  });
}
