import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateChatTitle } from '@/lib/apiClient';
import type { Chat } from '@/lib/types';

export function useUpdateChatTitle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      updateChatTitle(chatId, title),

    // 낙관적 업데이트: API 응답을 기다리지 않고 즉시 UI에 반영
    onMutate: async ({ chatId, title }) => {
      await queryClient.cancelQueries({ queryKey: ['chats'] });
      const previousChats = queryClient.getQueryData<Chat[]>(['chats']);

      queryClient.setQueryData<Chat[]>(['chats'], (old) =>
        old?.map((c) => (c.id === chatId ? { ...c, title } : c)) ?? []
      );

      return { previousChats };
    },

    // 실패 시 원래 데이터로 롤백
    onError: (_err, _vars, context) => {
      if (context?.previousChats) {
        queryClient.setQueryData(['chats'], context.previousChats);
      }
    },

    // 성공/실패 관계없이 서버와 동기화
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
}
