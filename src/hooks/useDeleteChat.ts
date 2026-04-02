import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter, usePathname } from 'next/navigation';
import { deleteChat } from '@/lib/apiClient';

export function useDeleteChat() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  return useMutation({
    mutationFn: (chatId: string) => deleteChat(chatId),
    onSuccess: (_data, chatId) => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
      queryClient.removeQueries({ queryKey: ['messages', chatId] });

      // 현재 삭제한 채팅방에 있으면 홈으로 이동
      if (pathname === `/c/${chatId}`) {
        router.push('/');
      }
    },
  });
}
