import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { MessageRepository } from '@/repositories/MessageRepository';
import { updateChatTitleSchema } from '@/lib/schemas';
import { ERROR_MESSAGES } from '@/constants';
import type { Params } from './types';

// GET /api/chats/[chatId] - 채팅방 조회
export async function GET(_request: NextRequest, { params }: Params) {
  const { chatId } = await params;
  const chat = ChatRepository.findById(chatId);

  if (!chat) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  return NextResponse.json(chat);
}

// DELETE /api/chats/[chatId] - 채팅방 삭제
export async function DELETE(_request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!ChatRepository.exists(chatId)) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  ChatRepository.delete(chatId);
  MessageRepository.deleteChat(chatId);
  return NextResponse.json({ success: true });
}

// PATCH /api/chats/[chatId] - 채팅방 제목 수정
export async function PATCH(request: NextRequest, { params }: Params) {
  const { chatId } = await params;
  const body = await request.json();
  const parsed = updateChatTitleSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const chat = ChatRepository.update(chatId, { title: parsed.data.title });

  if (!chat) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  return NextResponse.json(chat);
}
