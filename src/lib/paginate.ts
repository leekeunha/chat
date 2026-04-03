export interface PaginationResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export function paginate<T>(items: T[], page: number, limit: number): PaginationResult<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const end = total - (page - 1) * limit;
  const start = Math.max(0, end - limit);
  return {
    items: items.slice(start, end),
    page,
    totalPages,
    hasMore: start > 0,
  };
}
