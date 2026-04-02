import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';
import { QUERY_KEYS } from '@/constants';
import type { ChatModel } from '@/models/ChatModel';

export function useUpdateChatTitle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId, title }: { chatId: string; title: string }) =>
      chatService.updateChatTitle(chatId, title),

    onMutate: async ({ chatId, title }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.chats });
      const previousChats = queryClient.getQueryData<ChatModel[]>(QUERY_KEYS.chats);

      queryClient.setQueryData<ChatModel[]>(QUERY_KEYS.chats, (old) =>
        old?.map((c) => (c.id === chatId ? c.withTitle(title) : c)) ?? []
      );

      return { previousChats };
    },

    onError: (_err, _vars, context) => {
      if (context?.previousChats) {
        queryClient.setQueryData(QUERY_KEYS.chats, context.previousChats);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.chats });
    },
  });
}
