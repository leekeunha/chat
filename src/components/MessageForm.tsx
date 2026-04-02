'use client';

import { forwardRef } from 'react';
import { useMessageForm } from '@/hooks/useMessageForm';
import type { MessageFormProps, MessageFormHandle } from './types';

export type { MessageFormHandle };

const MessageForm = forwardRef<MessageFormHandle, MessageFormProps>(
  function MessageForm(props, ref) {
    const { registerRest, textareaRefCallback, handleFormSubmit, handleKeyDown, isEmpty, isDisabled } =
      useMessageForm(ref, props);

    return (
      <form onSubmit={handleFormSubmit} className="flex flex-col gap-2">
        <textarea
          {...registerRest}
          ref={textareaRefCallback}
          onKeyDown={handleKeyDown}
          placeholder={props.placeholder ?? '메시지 입력'}
          disabled={isDisabled}
          rows={3}
          className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isEmpty || isDisabled}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            전송
          </button>
        </div>
      </form>
    );
  }
);

export default MessageForm;
