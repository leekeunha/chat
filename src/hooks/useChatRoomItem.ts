import { useState, useRef, useEffect } from 'react';
import { useRenameChatRoom } from './useRenameChatRoom';
import type { Chat } from '@/models/Chat';

export function useChatRoomItem(chatRoom: Chat) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(chatRoom.title);
  const inputRef = useRef<HTMLInputElement>(null);
  // input의 onBlur와 Enter 키가 동시에 발생할 때 저장이 두 번 호출되는 것을 방지한다.
  const hasSubmittedRef = useRef(false);
  const { mutate: renameChatRoom, isPending: isRenaming } = useRenameChatRoom();

  useEffect(() => {
    if (isEditing) {
      hasSubmittedRef.current = false;
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleEditStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditValue(chatRoom.title);
    setIsEditing(true);
  };

  const handleEditSave = () => {
    if (hasSubmittedRef.current) {
      return;
    }
    hasSubmittedRef.current = true;
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== chatRoom.title) {
      renameChatRoom({ chatId: chatRoom.id, title: trimmed });
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleEditSave();
    } else if (e.key === 'Escape') {
      hasSubmittedRef.current = true;
      setIsEditing(false);
      setEditValue(chatRoom.title);
    }
  };

  return {
    isEditing,
    editValue,
    setEditValue,
    inputRef,
    isRenaming,
    handleEditStart,
    handleEditSave,
    handleEditKeyDown,
  };
}
