import { useEffect, useState } from 'react';

export function useFadeInText(
  text: string,
  animate: boolean,
  wordDelay: number,
  onComplete?: () => void
) {
  const words = text.split(/(\s+)/);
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

  return { words, visibleCount };
}
