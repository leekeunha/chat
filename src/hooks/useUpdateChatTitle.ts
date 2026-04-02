import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatClient } from '@/httpClient/ChatClient';
import { ChatService } from '@/services/ChatService';
import type { ChatModel } from '@/models/ChatModel';

export function useUpdateChatTitle() {
  const queryClient = useQueryClient();

  const chatClient = new ChatClient();
  const chatService = new ChatService(chatClient);

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      chatService.updateChatTitle(chatId, title),

    // 낙관적 업데이트: API 응답을 기다리지 않고 즉시 UI에 반영
    onMutate: async ({ chatId, title }) => {
      await queryClient.cancelQueries({ queryKey: ['chats'] });
      const previousChats = queryClient.getQueryData<ChatModel[]>(['chats']);

      queryClient.setQueryData<ChatModel[]>(['chats'], (old) =>
        old?.map((c) => (c.id === chatId ? c.withTitle(title) : c)) ?? []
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
