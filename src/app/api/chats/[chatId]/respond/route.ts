import { NextRequest, NextResponse } from 'next/server';
import { chatStore, getDummyResponse } from '@/lib/store';
import { ERROR_MESSAGES } from '@/constants';
import type { Params } from '../types';

// POST /api/chats/[chatId]/respond - AI 응답 생성 (2초 지연 후 더미 메시지 응답)
export async function POST(_request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!chatStore.chatExists(chatId)) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = getDummyResponse();
  const message = chatStore.addMessage(chatId, 'assistant', response);

  return NextResponse.json(message, { status: 201 });
}
