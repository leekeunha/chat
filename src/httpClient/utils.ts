import { ERROR_MESSAGES } from '@/constants';

// 모든 HTTP 응답을 이 함수로 통과시킨다.
// 응답이 실패하면 서버가 내려준 error 메시지를 우선 사용하고, 파싱 자체가 실패하면 기본 메시지로 throw한다.
export async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: ERROR_MESSAGES.unknownError }));
    throw new Error(err.error ?? ERROR_MESSAGES.requestFailed);
  }
  return res.json() as Promise<T>;
}
