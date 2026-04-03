'use client';

import { useEffect } from 'react';
import { AlertCircleIcon } from '@/components/icons';

export default function ChatLayoutError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[Chat Error]', error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
        <AlertCircleIcon className="h-6 w-6 text-red-500" />
      </div>
      <div className="text-center">
        <h2 className="text-lg font-semibold text-gray-900">문제가 발생했습니다</h2>
        <p className="mt-1 text-sm text-gray-500">
          예상치 못한 오류가 발생했습니다. 다시 시도해주세요.
        </p>
      </div>
      <button
        onClick={reset}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
      >
        다시 시도
      </button>
    </div>
  );
}
