'use client';

import { useEffect, useRef, useState } from 'react';

interface AILoadingBarProps {
  isLoading: boolean;
}

type Phase = 'hidden' | 'filling' | 'completing' | 'fading';

export default function AILoadingBar({ isLoading }: AILoadingBarProps) {
  const [phase, setPhase] = useState<Phase>('hidden');
  const [width, setWidth] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  useEffect(() => {
    if (isLoading) {
      clearTimers();
      setPhase('filling');
      setWidth(0);
      // 한 프레임 뒤에 목표 너비 설정 (transition 발동)
      schedule(() => setWidth(85), 30);
    } else {
      if (phase === 'hidden') return;
      clearTimers();
      // 100%까지 채우고 → 페이드 아웃 → 숨김
      setPhase('completing');
      setWidth(100);
      schedule(() => setPhase('fading'), 250);
      schedule(() => {
        setPhase('hidden');
        setWidth(0);
      }, 600);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  if (phase === 'hidden') return null;

  return (
    <div
      className="absolute top-0 left-0 right-0 z-10 h-1 bg-indigo-100"
      aria-hidden="true"
    >
      <div
        className="h-full bg-indigo-500 rounded-r-full"
        style={{
          width: `${width}%`,
          transition:
            phase === 'filling'
              ? 'width 1.9s cubic-bezier(0.1, 0.4, 0.2, 1)'
              : 'width 0.2s ease-in',
          opacity: phase === 'fading' ? 0 : 1,
          transitionProperty:
            phase === 'fading' ? 'opacity' : 'width',
          ...(phase === 'fading' && { transition: 'opacity 0.35s ease-out' }),
        }}
      />
    </div>
  );
}
