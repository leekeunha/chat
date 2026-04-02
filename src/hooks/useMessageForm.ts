import { useEffect, useRef, useImperativeHandle } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { messageFormSchema, type MessageFormValues } from '@/lib/schemas';
import type { MessageFormHandle, MessageFormProps } from '@/components/types';

export function useMessageForm(
  ref: React.ForwardedRef<MessageFormHandle>,
  { onSubmit, disabled = false, initialValue, onValueChange }: MessageFormProps
) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const prevInitialValueRef = useRef(initialValue);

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
    if (initialValue !== undefined && initialValue !== prevInitialValueRef.current) {
      prevInitialValueRef.current = initialValue;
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

  const textareaRefCallback = (el: HTMLTextAreaElement | null) => {
    registerRef(el);
    textareaRef.current = el;
  };

  return { registerRest, textareaRefCallback, handleFormSubmit, handleKeyDown, isEmpty, isDisabled };
}
