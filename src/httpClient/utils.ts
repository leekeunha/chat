import { ERROR_MESSAGES } from '@/constants';

export async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: ERROR_MESSAGES.unknownError }));
    throw new Error(err.error ?? ERROR_MESSAGES.requestFailed);
  }
  return res.json() as Promise<T>;
}
