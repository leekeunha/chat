import FadeInText from './FadeInText';
import type { MessageItemProps } from './types';

export default function MessageItem({ message, isNew = false }: MessageItemProps) {
  return (
    <div className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex flex-col gap-1 max-w-[70%] ${message.isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            message.isUser
              ? 'bg-indigo-600 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-800 rounded-bl-sm'
          }`}
        >
          {message.isUser ? (
            <span className="whitespace-pre-wrap break-words">{message.content}</span>
          ) : (
            <FadeInText text={message.content} animate={isNew} wordDelay={120} />
          )}
        </div>
        <span className="text-xs text-gray-400">{message.formattedCreatedAt}</span>
      </div>
    </div>
  );
}
