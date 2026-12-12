import { useCallback, useEffect, useRef } from 'react';

export function useAutoAdvance() {
  const timer = useRef<number | null>(null);
  const cancel = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const schedule = useCallback((callback: () => void, delay: number) => {
    timer.current = window.setTimeout(callback, delay);
  }, []);

  useEffect(() => cancel, [cancel]);
  return { schedule, cancel };
}
