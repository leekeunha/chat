import type { Chat, Message, PaginatedMessages } from './types';

// globalThis를 사용해 Next.js 라우트 간 모듈 인스턴스 분리 문제를 방지
const g = globalThis as typeof globalThis & {
  _chatStore?: { chats: Chat[]; messages: Record<string, Message[]> };
};
if (!g._chatStore) {
  g._chatStore = { chats: [], messages: {} };
}
const store = g._chatStore;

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

export function getDummyResponse(): string {
  return DUMMY_RESPONSES[Math.floor(Math.random() * DUMMY_RESPONSES.length)];
}

export const chatStore = {
  getChats(): Chat[] {
    return [...store.chats].sort((a, b) => {
      const aTime = a.lastMessageAt ?? a.createdAt;
      const bTime = b.lastMessageAt ?? b.createdAt;
      return new Date(bTime).getTime() - new Date(aTime).getTime();
    });
  },

  getChat(id: string): Chat | undefined {
    return store.chats.find((c) => c.id === id);
  },

  createChat(firstMessage: string): Chat {
    const id = crypto.randomUUID().toString();
    const title =
      firstMessage.length > 30
        ? firstMessage.slice(0, 30) + '...'
        : firstMessage;
    const now = new Date().toISOString();
    const chat: Chat = {
      id,
      title,
      lastMessage: null,
      lastMessageAt: null,
      createdAt: now,
    };
    store.chats.push(chat);
    store.messages[id] = [];
    return chat;
  },

  deleteChat(id: string): void {
    store.chats = store.chats.filter((c) => c.id !== id);
    delete store.messages[id];
  },

  updateChatTitle(id: string, title: string): Chat | undefined {
    const chat = store.chats.find((c) => c.id === id);
    if (chat) chat.title = title;
    return chat;
  },

  getMessages(chatId: string, page: number, limit = 50): PaginatedMessages {
    const msgs = store.messages[chatId] ?? [];
    const total = msgs.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    // page 1 = 가장 최근 50개, page 2 = 그 이전 50개
    const end = total - (page - 1) * limit;
    const start = Math.max(0, end - limit);
    return {
      messages: msgs.slice(start, end),
      page,
      totalPages,
      hasMore: start > 0,
    };
  },

  addMessage(
    chatId: string,
    role: 'user' | 'assistant',
    content: string
  ): Message {
    const message: Message = {
      id: crypto.randomUUID(),
      chatId,
      role,
      content,
      createdAt: new Date().toISOString(),
    };
    if (!store.messages[chatId]) store.messages[chatId] = [];
    store.messages[chatId].push(message);

    const chat = store.chats.find((c) => c.id === chatId);
    if (chat) {
      chat.lastMessage = content;
      chat.lastMessageAt = message.createdAt;
    }
    return message;
  },

  chatExists(chatId: string): boolean {
    return store.chats.some((c) => c.id === chatId);
  },
};
