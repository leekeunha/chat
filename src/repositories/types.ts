export interface Chat {
  id: string;
  title: string;
  lastMessage: string | null;
  lastMessageAt: string | null;
  createdAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface PaginatedMessages {
  messages: Message[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}
