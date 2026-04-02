import { NextRequest, NextResponse } from 'next/server';
import { chatStore, getDummyResponse } from '@/lib/store';

type Params = { params: Promise<{ chatId: string }> };

// POST /api/chats/[chatId]/respond - AI 응답 생성 (2초 지연 후 더미 메시지 응답)
export async function POST(_request: NextRequest, { params }: Params) {
  const { chatId } = await params;

  if (!chatStore.chatExists(chatId)) {
    return NextResponse.json({ error: '채팅방을 찾을 수 없습니다.' }, { status: 404 });
  }

  // 2초 지연
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = getDummyResponse();
  const message = chatStore.addMessage(chatId, 'assistant', response);

  return NextResponse.json(message, { status: 201 });
}
