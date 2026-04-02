'use client';

import { useEffect, useState } from 'react';
import type { FadeInTextProps } from './types';

export default function FadeInText({
  text,
  animate,
  wordDelay = 60,
  onComplete,
}: FadeInTextProps) {
  const words = text.split(/(\s+)/); // 공백 포함하여 분리
  const [visibleCount, setVisibleCount] = useState(animate ? 0 : words.length);

  useEffect(() => {
    if (!animate) {
      setVisibleCount(words.length);
      return;
    }

    setVisibleCount(0);
    let count = 0;

    const interval = setInterval(() => {
      count += 1;
      setVisibleCount(count);

      if (count >= words.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, wordDelay);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, animate]);

  if (!animate) {
    return <span className="whitespace-pre-wrap break-words">{text}</span>;
  }

  return (
    <span className="whitespace-pre-wrap break-words">
      {words.map((word, index) => (
        <span
          key={index}
          className={
            index < visibleCount
              ? 'word-fade-in'
              : 'opacity-0'
          }
          style={
            index < visibleCount
              ? { animationDelay: `0ms` } // 이미 setInterval로 순차 제어하므로 delay 0
              : undefined
          }
        >
          {word}
        </span>
      ))}
    </span>
  );
}
