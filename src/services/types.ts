import type { MessageModel } from '@/models/MessageModel';

export interface PaginatedMessageModels {
  messages: MessageModel[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}
