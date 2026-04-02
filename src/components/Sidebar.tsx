'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useChats } from '@/hooks/useChats';
import { useDeleteChat } from '@/hooks/useDeleteChat';
import { useUpdateChatTitle } from '@/hooks/useUpdateChatTitle';
import { formatTime } from '@/lib/utils';
import type { Chat } from '@/lib/types';

export default function Sidebar() {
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

  return (
    <aside className="flex h-screen w-[280px] flex-shrink-0 flex-col border-r border-gray-200 bg-gray-50">
      {/* 로고 */}
      <div className="flex items-center px-4 py-4 border-b border-gray-200">
        <Logo />
      </div>

      {/* 채팅방 목록 */}
      <div className="flex-1 overflow-y-auto py-2">
        {isLoading ? (
          <ChatListSkeleton />
        ) : chats.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-gray-400">
            채팅방이 없습니다.
            <br />
            메시지를 입력해 시작하세요.
          </p>
        ) : (
          <ul role="list">
            {chats.map((chat) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                isActive={pathname === `/c/${chat.id}`}
                isDeleting={deletingId === chat.id && isDeleting}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

interface ChatItemProps {
  chat: Chat;
  isActive: boolean;
  isDeleting: boolean;
  onDelete: (e: React.MouseEvent, chatId: string) => void;
}

function ChatItem({ chat, isActive, isDeleting, onDelete }: ChatItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(chat.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const committedRef = useRef(false); // blur 이중 호출 방지
  const { mutate: updateTitle, isPending: isUpdating } = useUpdateChatTitle();

  // 편집 모드 진입 시 input에 포커스
  useEffect(() => {
    if (isEditing) {
      committedRef.current = false;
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
    // Enter → input unmount → blur 순서로 두 번 호출되는 것을 방지
    if (committedRef.current) return;
    committedRef.current = true;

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
      committedRef.current = true; // blur가 save를 트리거하지 않도록
      setIsEditing(false);
      setEditValue(chat.title);
    }
  };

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
            disabled={isUpdating}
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
          <span
            className={`flex-1 truncate text-sm font-medium ${
              isActive ? 'text-indigo-700' : 'text-gray-800'
            }`}
          >
            {chat.title}
          </span>

          {/* 편집/삭제 버튼 (hover 시 표시) */}
          <div className="hidden group-hover:flex items-center gap-0.5 flex-shrink-0">
            {/* 제목 편집 버튼 */}
            <button
              onClick={handleEditStart}
              aria-label={`"${chat.title}" 채팅방 제목 편집`}
              className="flex items-center justify-center w-5 h-5 rounded text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M13.488 2.513a1.75 1.75 0 0 0-2.475 0L6.75 6.774a2.75 2.75 0 0 0-.596.892l-.848 2.047a.75.75 0 0 0 .98.98l2.047-.848a2.75 2.75 0 0 0 .892-.596l4.261-4.263a1.75 1.75 0 0 0 0-2.474ZM4.75 14a.75.75 0 0 0 0-1.5h-.5A1.75 1.75 0 0 1 2.5 10.75v-7C2.5 2.784 3.284 2 4.25 2h4a.75.75 0 0 0 0-1.5h-4A3.25 3.25 0 0 0 1 3.75v7A3.25 3.25 0 0 0 4.25 14h.5Z" />
              </svg>
            </button>

            {/* 삭제 버튼 */}
            <button
              onClick={(e) => onDelete(e, chat.id)}
              disabled={isDeleting}
              aria-label={`"${chat.title}" 채팅방 삭제`}
              className="flex items-center justify-center w-5 h-5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path
                  fillRule="evenodd"
                  d="M5 3.25V4H2.75a.75.75 0 0 0 0 1.5h.3l.815 8.15A1.5 1.5 0 0 0 5.357 15h5.285a1.5 1.5 0 0 0 1.493-1.35l.815-8.15h.3a.75.75 0 0 0 0-1.5H11v-.75A2.25 2.25 0 0 0 8.75 1h-1.5A2.25 2.25 0 0 0 5 3.25Zm2.25-.75a.75.75 0 0 0-.75.75V4h3v-.75a.75.75 0 0 0-.75-.75h-1.5ZM6.05 6a.75.75 0 0 1 .787.713l.275 5.5a.75.75 0 0 1-1.498.075l-.275-5.5A.75.75 0 0 1 6.05 6Zm3.9 0a.75.75 0 0 1 .712.787l-.275 5.5a.75.75 0 0 1-1.498-.075l.275-5.5a.75.75 0 0 1 .786-.711Z"
                  clipRule="evenodd"
                />
              </svg>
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

function ChatListSkeleton() {
  return (
    <ul className="space-y-1 px-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="rounded-lg bg-gray-200 animate-pulse h-14" />
      ))}
    </ul>
  );
}
