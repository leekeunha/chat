'use client';

import Link from 'next/link';
import { PencilIcon, TrashIcon } from './icons';
import { useChatRoomItem } from '@/hooks/useChatRoomItem';
import { formatTime } from '@/lib/utils';
import type { ChatItemProps } from './types';

export default function ChatItem({ chat, isActive, isDeleting, onDelete }: ChatItemProps) {
  const { isEditing, editValue, setEditValue, inputRef, isRenaming, handleEditStart, handleEditSave, handleEditKeyDown } = useChatRoomItem(chat);

  if (isEditing) {
    return (
      <li>
        <div className={`flex flex-col gap-1 px-4 py-3 ${isActive ? 'bg-indigo-50 border-r-2 border-indigo-500' : 'bg-gray-100'}`}>
          <input
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={handleEditSave}
            disabled={isRenaming}
            className="w-full rounded-md border border-indigo-400 bg-white px-2 py-1 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
            aria-label="채팅방 제목 편집"
          />
          <p className="text-xs text-gray-400">Enter 저장 · Esc 취소</p>
        </div>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={`/c/${chat.id}`}
        className={`group relative flex flex-col gap-1 px-4 py-3 hover:bg-gray-100 transition-colors ${
          isActive ? 'bg-indigo-50 border-r-2 border-indigo-500' : ''
        } ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className={`flex-1 truncate text-sm font-medium ${isActive ? 'text-indigo-700' : 'text-gray-800'}`}>
            {chat.title}
          </span>

          <div className="hidden group-hover:flex items-center gap-0.5 flex-shrink-0">
            <button
              onClick={handleEditStart}
              aria-label={`"${chat.title}" 채팅방 제목 편집`}
              className="flex items-center justify-center w-5 h-5 rounded text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 transition-colors"
            >
              <PencilIcon className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => onDelete(e, chat.id)}
              disabled={isDeleting}
              aria-label={`"${chat.title}" 채팅방 삭제`}
              className="flex items-center justify-center w-5 h-5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <TrashIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {chat.lastMessage && (
          <span className="truncate text-xs text-gray-500">{chat.lastMessage}</span>
        )}
        {chat.lastMessageAt && (
          <span className="text-xs text-gray-400">{formatTime(chat.lastMessageAt)}</span>
        )}
      </Link>
    </li>
  );
}
