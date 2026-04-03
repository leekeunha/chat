import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useChatRooms } from './useChatRooms';
import { useDeleteChatRoom } from './useDeleteChatRoom';

export function useSidebar() {
  const { data: chatRooms = [], isLoading } = useChatRooms();
  const { mutate: deleteChatRoom, isPending: isDeleting } = useDeleteChatRoom();
  const pathname = usePathname();
  const [deletingChatRoomId, setDeletingChatRoomId] = useState<string | null>(null);

  const handleDeleteChatRoom = (e: React.MouseEvent, chatId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDeletingChatRoomId(chatId);
    deleteChatRoom(chatId, {
      onSettled: () => setDeletingChatRoomId(null),
    });
  };

  return { chatRooms, isLoading, pathname, deletingChatRoomId, isDeleting, handleDeleteChatRoom };
}
