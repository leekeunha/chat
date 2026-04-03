import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services';

export function useCreateChatRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (firstMessage: string) => chatService.createChatRoom(firstMessage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] });
    },
  });
}
