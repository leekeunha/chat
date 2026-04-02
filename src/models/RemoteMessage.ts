export interface RemoteMessage {
  id: string;
  chatId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface RemotePaginatedMessages {
  messages: RemoteMessage[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}
