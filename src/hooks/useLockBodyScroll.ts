import { useEffect } from 'react';

/** Блокирует прокрутку основного экрана, пока открыт поверх него слой. */
export function useLockBodyScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}
