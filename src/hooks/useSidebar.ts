import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useChats } from './useChats';
import { useDeleteChat } from './useDeleteChat';

export function useSidebar() {
  const { data: chats = [], isLoading } = useChats();
  const { mutate: deleteChat, isPending: isDeleting } = useDeleteChat();
  const pathname = usePathname();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = (e: React.MouseEvent, chatId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDeletingId(chatId);
    deleteChat(chatId, {
      onSettled: () => setDeletingId(null),
    });
  };

  return { chats, isLoading, pathname, deletingId, isDeleting, handleDelete };
}
