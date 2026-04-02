import { NextRequest, NextResponse } from 'next/server';
import { chatRepository } from '@/lib/ChatRepository';
import { createChatSchema } from '@/lib/schemas';

// GET /api/chats - 채팅방 목록 조회
export async function GET() {
  const chats = chatRepository.getAll();
  return NextResponse.json(chats);
}

// POST /api/chats - 채팅방 생성
export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = createChatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const chat = chatRepository.create(parsed.data.message);
  return NextResponse.json(chat, { status: 201 });
}
