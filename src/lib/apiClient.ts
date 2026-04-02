import type { Chat, Message, PaginatedMessages } from './types';

const BASE = '/api';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: '알 수 없는 오류' }));
    throw new Error(err.error ?? '요청에 실패했습니다.');
  }
  return res.json() as Promise<T>;
}

// 채팅방 목록 조회
export async function fetchChats(): Promise<Chat[]> {
  const res = await fetch(`${BASE}/chats`);
  return handleResponse<Chat[]>(res);
}

// 채팅방 단건 조회
export async function fetchChat(chatId: string): Promise<Chat> {
  const res = await fetch(`${BASE}/chats/${chatId}`);
  return handleResponse<Chat>(res);
}

// 채팅방 생성
export async function createChat(message: string): Promise<Chat> {
  const res = await fetch(`${BASE}/chats`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  return handleResponse<Chat>(res);
}

// 채팅방 삭제
export async function deleteChat(chatId: string): Promise<void> {
  const res = await fetch(`${BASE}/chats/${chatId}`, { method: 'DELETE' });
  return handleResponse<void>(res);
}

// 채팅방 제목 수정
export async function updateChatTitle(chatId: string, title: string): Promise<Chat> {
  const res = await fetch(`${BASE}/chats/${chatId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return handleResponse<Chat>(res);
}

// 메시지 목록 조회
export async function fetchMessages(
  chatId: string,
  page: number
): Promise<PaginatedMessages> {
  const res = await fetch(`${BASE}/chats/${chatId}/messages?page=${page}`);
  return handleResponse<PaginatedMessages>(res);
}

// 메시지 전송 (사용자)
export async function sendMessage(
  chatId: string,
  content: string
): Promise<Message> {
  const res = await fetch(`${BASE}/chats/${chatId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  });
  return handleResponse<Message>(res);
}

// AI 응답 요청
export async function requestAIResponse(chatId: string): Promise<Message> {
  const res = await fetch(`${BASE}/chats/${chatId}/respond`, {
    method: 'POST',
  });
  return handleResponse<Message>(res);
}
