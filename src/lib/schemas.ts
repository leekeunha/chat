import { z } from 'zod';

export const messageFormSchema = z.object({
  content: z.string().min(1, '메시지를 입력해주세요'),
});

export type MessageFormValues = z.infer<typeof messageFormSchema>;

export const createChatSchema = z.object({
  message: z.string().min(1),
});

export const sendMessageSchema = z.object({
  content: z.string().min(1),
});

export const updateChatTitleSchema = z.object({
  title: z.string().min(1),
});
