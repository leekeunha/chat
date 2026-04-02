import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { MessageRepository } from '@/repositories/MessageRepository';
import { ERROR_MESSAGES, DUMMY_RESPONSES } from '@/constants';
import type { Params } from '../types';

// POST /api/chats/[chatId]/respond - AI 응답 생성 (2초 지연 후 더미 메시지 응답)
export async function POST(_request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!ChatRepository.exists(chatId)) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = DUMMY_RESPONSES[Math.floor(Math.random() * DUMMY_RESPONSES.length)];
  const message = MessageRepository.add(chatId, 'assistant', response);
  ChatRepository.update(chatId, { lastMessage: message.content, lastMessageAt: message.createdAt });

  return NextResponse.json(message, { status: 201 });
}
