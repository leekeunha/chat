import type { Message } from '@/models/Message';

export interface PaginatedMessageModels {
  messages: Message[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}
