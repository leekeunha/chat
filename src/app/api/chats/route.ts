import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { createChatSchema } from '@/lib/schemas';

// GET /api/chats - 채팅방 목록 조회
export async function GET() {
  const chats = ChatRepository.getAll().sort((a, b) => {
    const aTime = a.lastMessageAt ?? a.createdAt;
    const bTime = b.lastMessageAt ?? b.createdAt;
    return new Date(bTime).getTime() - new Date(aTime).getTime();
  });
  return NextResponse.json(chats);
}

// POST /api/chats - 채팅방 생성
export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = createChatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const message = parsed.data.message;
  const now = new Date().toISOString();
  const chat = {
    id: crypto.randomUUID(),
    title: message.length > 30 ? message.slice(0, 30) + '...' : message,
    lastMessage: null,
    lastMessageAt: null,
    createdAt: now,
  };

  ChatRepository.save(chat);
  return NextResponse.json(chat, { status: 201 });
}
