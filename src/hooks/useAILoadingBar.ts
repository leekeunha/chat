import { useEffect, useRef, useState } from 'react';
import { LOADING_BAR } from '@/constants';

type Phase = 'hidden' | 'filling' | 'completing' | 'fading';

export function useAILoadingBar(isLoading: boolean) {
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
      // CSS transition이 0 → 85%를 감지하려면 한 프레임 뒤에 width를 변경해야 한다.
      schedule(() => setWidth(LOADING_BAR.fillTargetWidth), LOADING_BAR.fillStartDelay);
    } else {
      if (phase === 'hidden') {
        return;
      }
      clearTimers();
      setPhase('completing');
      setWidth(100);
      schedule(() => setPhase('fading'), LOADING_BAR.completeToFadeDelay);
      schedule(() => {
        setPhase('hidden');
        setWidth(0);
      }, LOADING_BAR.fadeToHiddenDelay);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  return { phase, width };
}
