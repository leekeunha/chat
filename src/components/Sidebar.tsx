'use client';

import Logo from './Logo';
import ChatItem from './ChatItem';
import { useSidebar } from '@/hooks/useSidebar';

export default function Sidebar() {
  const { chats, isLoading, pathname, deletingId, isDeleting, handleDelete } = useSidebar();

  return (
    <aside className="flex h-screen w-[280px] flex-shrink-0 flex-col border-r border-gray-200 bg-gray-50">
      <div className="flex items-center px-4 py-4 border-b border-gray-200">
        <Logo />
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {isLoading && <ChatListSkeleton />}

        {!isLoading && chats.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-gray-400">
            채팅방이 없습니다.
            <br />
            메시지를 입력해 시작하세요.
          </p>
        )}

        {!isLoading && chats.length > 0 && (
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

function ChatListSkeleton() {
  return (
    <ul className="space-y-1 px-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="rounded-lg bg-gray-200 animate-pulse h-14" />
      ))}
    </ul>
  );
}
