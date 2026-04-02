'use client';

import { useAILoadingBar } from '@/hooks/useAILoadingBar';
import type { AILoadingBarProps } from './types';

export default function AILoadingBar({ isLoading }: AILoadingBarProps) {
  const { phase, width } = useAILoadingBar(isLoading);

  if (phase === 'hidden') return null;

  return (
    <div className="absolute top-0 left-0 right-0 z-10 h-1 bg-indigo-100" aria-hidden="true">
      <div
        className="h-full bg-indigo-500 rounded-r-full"
        style={{
          width: `${width}%`,
          opacity: phase === 'fading' ? 0 : 1,
          transition:
            phase === 'filling'
              ? 'width 1.9s cubic-bezier(0.1, 0.4, 0.2, 1)'
              : phase === 'fading'
              ? 'opacity 0.35s ease-out'
              : 'width 0.2s ease-in',
        }}
      />
    </div>
  );
}
