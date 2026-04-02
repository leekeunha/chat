import { useState, useRef, useEffect } from 'react';
import { useUpdateChatTitle } from './useUpdateChatTitle';
import type { ChatModel } from '@/models/ChatModel';

export function useChatItem(chat: ChatModel) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(chat.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasSubmittedRef = useRef(false);
  const { mutate: updateTitle, isPending: isUpdating } = useUpdateChatTitle();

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
    setEditValue(chat.title);
    setIsEditing(true);
  };

  const handleEditSave = () => {
    if (hasSubmittedRef.current) {
      return;
    }
    hasSubmittedRef.current = true;
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== chat.title) {
      updateTitle({ chatId: chat.id, title: trimmed });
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
      setEditValue(chat.title);
    }
  };

  return {
    isEditing,
    editValue,
    setEditValue,
    inputRef,
    isUpdating,
    handleEditStart,
    handleEditSave,
    handleEditKeyDown,
  };
}
