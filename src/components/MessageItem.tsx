import FadeInText from './FadeInText';
import { formatTime } from '@/lib/utils';
import type { MessageItemProps } from './types';

export default function MessageItem({ message, isNew = false }: MessageItemProps) {
  const wrapperClass = message.isUser
    ? 'flex justify-end mb-4'
    : 'flex justify-start mb-4';

  const innerClass = message.isUser
    ? 'flex flex-col gap-1 max-w-[70%] items-end'
    : 'flex flex-col gap-1 max-w-[70%] items-start';

  const bubbleClass = message.isUser
    ? 'rounded-2xl px-4 py-3 text-sm leading-relaxed bg-indigo-600 text-white rounded-br-sm'
    : 'rounded-2xl px-4 py-3 text-sm leading-relaxed bg-gray-100 text-gray-800 rounded-bl-sm';

  return (
    <div className={wrapperClass}>
      <div className={innerClass}>
        <div className={bubbleClass}>
          {message.isUser ? (
            <span className="whitespace-pre-wrap break-words">{message.content}</span>
          ) : (
            <FadeInText text={message.content} animate={isNew} wordDelay={120} />
          )}
        </div>
        <span className="text-xs text-gray-400">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  );
}
