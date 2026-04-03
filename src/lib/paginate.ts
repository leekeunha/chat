export interface PaginationResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

// 메시지는 배열 끝(최신)부터 역순으로 페이지를 나눈다.
// page 1 = 가장 최근 limit개, page 2 = 그 이전 limit개, ...
// hasMore: 아직 앞에 더 오래된 메시지가 있는지 여부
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
