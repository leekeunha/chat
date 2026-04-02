import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';
import type { ChatModel } from '@/models/ChatModel';

export function useUpdateChatTitle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      chatService.updateChatTitle(chatId, title),

    onMutate: async ({ chatId, title }) => {
      await queryClient.cancelQueries({ queryKey: ['chats'] });
      const previousChats = queryClient.getQueryData<ChatModel[]>(['chats']);

      queryClient.setQueryData<ChatModel[]>(['chats'], (old) =>
        old?.map((c) => (c.id === chatId ? c.withTitle(title) : c)) ?? []
      );

      return { previousChats };
    },

    onError: (_err, _vars, context) => {
      if (context?.previousChats) {
        queryClient.setQueryData(['chats'], context.previousChats);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
}
