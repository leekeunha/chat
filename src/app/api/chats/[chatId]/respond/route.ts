import { NextRequest, NextResponse } from 'next/server';
import { ChatRepository } from '@/repositories/ChatRepository';
import { MessageRepository } from '@/repositories/MessageRepository';
import { ERROR_MESSAGES } from '@/constants';
import type { Params } from '../types';

const DUMMY_RESPONSES = [
  '안녕하세요! 저는 AI 어시스턴트입니다. 무엇을 도와드릴까요?',
  '좋은 질문이에요! 최선을 다해 답변해 드릴게요.',
  '네, 이해했습니다. 조금 더 구체적으로 알려주시면 더 잘 도와드릴 수 있을 것 같아요.',
  '흥미로운 주제네요! 이에 대해 자세히 이야기해 볼까요?',
  '물론입니다. 제가 알고 있는 범위 내에서 최대한 정확한 정보를 제공해 드리겠습니다.',
  '좋습니다! 해당 내용에 대해 설명해 드릴게요. 궁금한 점이 있으면 언제든지 질문해 주세요.',
  '감사합니다. 질문을 잘 이해했습니다. 다음과 같이 생각해볼 수 있을 것 같아요.',
  '맞습니다! 그 부분에 대해 더 자세히 살펴보겠습니다. 추가로 필요한 정보가 있으신가요?',
  '좋은 포인트를 짚어주셨어요. 이 주제는 여러 관점에서 바라볼 수 있습니다.',
  '도움이 되셨으면 좋겠습니다! 다른 질문이 있으시면 언제든지 말씀해 주세요.',
];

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
