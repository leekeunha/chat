import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { createChatSchema } from '@/lib/schemas';

export async function GET() {
  // 마지막 메시지 시각 기준으로 내림차순 정렬. 메시지가 없으면 생성 시각을 사용한다.
  const chats = ChatRepository.getAll().sort((a, b) => {
    const aTime = a.lastMessageAt ?? a.createdAt;
    const bTime = b.lastMessageAt ?? b.createdAt;
    return new Date(bTime).getTime() - new Date(aTime).getTime();
  });
  return NextResponse.json(chats);
}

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
