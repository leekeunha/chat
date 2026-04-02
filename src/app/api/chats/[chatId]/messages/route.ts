import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { MessageRepository } from '@/repositories/MessageRepository';
import { sendMessageSchema } from '@/lib/schemas';
import { ERROR_MESSAGES } from '@/constants';
import type { Params } from '../types';

// GET /api/chats/[chatId]/messages?page=1 - 메시지 목록 조회 (50개씩 페이지네이션)
export async function GET(request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!ChatRepository.exists(chatId)) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  const url = new URL(request.url);
  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));

  const result = MessageRepository.getPage(chatId, page, 50);
  return NextResponse.json(result);
}

// POST /api/chats/[chatId]/messages - 메시지 전송
export async function POST(request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!ChatRepository.exists(chatId)) {
    return NextResponse.json({ error: ERROR_MESSAGES.chatNotFound }, { status: 404 });
  }

  const body = await request.json();
  const parsed = sendMessageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const message = MessageRepository.add(chatId, 'user', parsed.data.content);
  ChatRepository.update(chatId, { lastMessage: message.content, lastMessageAt: message.createdAt });
  return NextResponse.json(message, { status: 201 });
}
