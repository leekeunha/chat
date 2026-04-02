'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { messageFormSchema, type MessageFormValues } from '@/lib/schemas';
import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

interface MessageFormProps {
  onSubmit: (content: string) => void | Promise<void>;
  disabled?: boolean;
  initialValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export interface MessageFormHandle {
  focus: () => void;
}

const MessageForm = forwardRef<MessageFormHandle, MessageFormProps>(
  function MessageForm(
    {
      onSubmit,
      disabled = false,
      initialValue,
      onValueChange,
      placeholder = '메시지 입력',
    },
    ref
  ) {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const {
      register,
      handleSubmit,
      reset,
      watch,
      setValue,
      formState: { isSubmitting },
    } = useForm<MessageFormValues>({
      resolver: zodResolver(messageFormSchema),
      defaultValues: { content: initialValue ?? '' },
    });

    const content = watch('content');

    useImperativeHandle(ref, () => ({
      focus: () => textareaRef.current?.focus(),
    }));

    useEffect(() => {
      if (initialValue !== undefined) {
        setValue('content', initialValue);
      }
    }, [initialValue, setValue]);

    useEffect(() => {
      onValueChange?.(content);
    }, [content, onValueChange]);

    const handleFormSubmit = handleSubmit(async (data) => {
      reset({ content: '' });
      await onSubmit(data.content);
    });

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleFormSubmit();
      }
    };

    const isEmpty = !content?.trim();
    const isDisabled = disabled || isSubmitting;

    const { ref: registerRef, ...registerRest } = register('content');

    return (
      <form onSubmit={handleFormSubmit} className="flex flex-col gap-2">
        <textarea
          {...registerRest}
          ref={(el) => {
            registerRef(el);
            textareaRef.current = el;
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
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
