'use client';

import { useFadeInText } from '@/hooks/useFadeInText';
import type { FadeInTextProps } from './types';

export default function FadeInText({ text, animate, wordDelay = 60, onComplete }: FadeInTextProps) {
  const { words, visibleCount } = useFadeInText(text, animate, wordDelay, onComplete);

  if (!animate) {
    return <span className="whitespace-pre-wrap break-words">{text}</span>;
  }

  return (
    <span className="whitespace-pre-wrap break-words">
      {words.map((word, index) => (
        <span
          key={index}
          className={index < visibleCount ? 'word-fade-in' : 'opacity-0'}
          style={index < visibleCount ? { animationDelay: '0ms' } : undefined}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
