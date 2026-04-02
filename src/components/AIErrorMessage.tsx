import type { AIErrorMessageProps } from './types';

export default function AIErrorMessage({ message, onRetry }: AIErrorMessageProps) {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-red-50 border border-red-200 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-red-600 flex items-center gap-3">
        <span>{message}</span>
        <button onClick={onRetry} className="text-xs text-red-500 underline hover:text-red-700">
          재시도
        </button>
      </div>
    </div>
  );
}
