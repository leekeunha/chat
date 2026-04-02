import { formatTime } from '@/lib/utils';
import type { Message } from '@/lib/types';
import FadeInText from './FadeInText';

interface MessageItemProps {
  message: Message;
  /** AI 응답 중 새로 받은 메시지면 true → 순차 페이드인 애니메이션 */
  isNew?: boolean;
}

export default function MessageItem({ message, isNew = false }: MessageItemProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`flex flex-col gap-1 max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? 'bg-indigo-600 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-800 rounded-bl-sm'
          }`}
        >
          {isUser ? (
            <span className="whitespace-pre-wrap break-words">{message.content}</span>
          ) : (
            <FadeInText
              text={message.content}
              animate={isNew}
              wordDelay={120}
            />
          )}
        </div>
        <span className="text-xs text-gray-400">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  );
}
