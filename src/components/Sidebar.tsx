'use client';

import Link from 'next/link';
import Logo from './Logo';
import ChatItem from './ChatItem';
import ChatListSkeleton from './ChatListSkeleton';
import { useSidebar } from '@/hooks/useSidebar';

export default function Sidebar() {
  const { chatRooms, isLoading, pathname, deletingChatRoomId, isDeleting, handleDeleteChatRoom } = useSidebar();

  return (
    <aside className="flex h-screen w-[260px] flex-shrink-0 flex-col bg-gray-50 border-r border-gray-200">
      {/* 헤더: 로고 */}
      <div className="flex items-center px-3 pt-4 pb-2">
        <Logo />
      </div>

      {/* New Chat 버튼 */}
      <div className="px-3 pb-3">
        <Link
          href="/"
          className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0">
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
          New chat
        </Link>
      </div>

      <div className="mx-3 border-t border-gray-200" />

      {/* 채팅방 목록 */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <p className="mb-1 px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Your chats
        </p>

        {isLoading && <ChatListSkeleton />}

        {!isLoading && chatRooms.length === 0 && (
          <p className="px-2 py-4 text-center text-sm text-gray-400">
            아직 채팅이 없습니다.
          </p>
        )}

        {!isLoading && chatRooms.length > 0 && (
          <ul role="list" className="space-y-0.5">
            {chatRooms.map((chatRoom) => (
              <ChatItem
                key={chatRoom.id}
                chat={chatRoom}
                isActive={pathname === `/c/${chatRoom.id}`}
                isDeleting={deletingChatRoomId === chatRoom.id && isDeleting}
                onDelete={handleDeleteChatRoom}
              />
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
