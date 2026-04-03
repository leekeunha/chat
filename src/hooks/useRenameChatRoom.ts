import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';
import type { Chat } from '@/models/Chat';

export function useRenameChatRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      chatService.renameChatRoom(chatId, title),

    // Optimistic update: API 응답을 기다리지 않고 즉시 캐시를 업데이트해서 UI를 빠르게 반영한다.
    // 실패하면 onError에서 이전 상태로 롤백한다.
    onMutate: async ({ chatId, title }) => {
      await queryClient.cancelQueries({ queryKey: ['chatRooms'] });
      const previousChatRooms = queryClient.getQueryData<Chat[]>(['chatRooms']);

      queryClient.setQueryData<Chat[]>(['chatRooms'], (old) =>
        old?.map((c) => (c.id === chatId ? c.withTitle(title) : c)) ?? []
      );

      return { previousChatRooms };
    },

    onError: (_err, _vars, context) => {
      if (context?.previousChatRooms) {
        queryClient.setQueryData(['chatRooms'], context.previousChatRooms);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] });
    },
  });
}
