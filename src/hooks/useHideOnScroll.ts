import { useEffect, useRef, useState } from 'react';

interface Options {
  /** До этой прокрутки элемент всегда виден (px). */
  threshold?: number;
  /** Минимальное накопленное смещение, чтобы считать движение вниз/вверх (px). */
  delta?: number;
}

/**
 * Прячет элемент (меню/тулбар) при прокрутке вниз и показывает при
 * прокрутке вверх. У самого верха страницы элемент всегда виден.
 *
 * Обновляем состояние прямо в обработчике scroll (без requestAnimationFrame):
 * в фоновых вкладках rAF сильно тормозит, и меню пряталось с опозданием.
 * React сам «схлопывает» одинаковые значения, поэтому лишних рендеров нет.
 */
export function useHideOnScroll({ threshold = 64, delta = 6 }: Options = {}): boolean {
  const [hidden, setHidden] = useState(false);
  const hiddenRef = useRef(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = (next: boolean) => {
      if (hiddenRef.current === next) return;
      hiddenRef.current = next;
      setHidden(next);
    };

    const onScroll = () => {
      const y = window.scrollY;
      // У верха страницы меню всегда на месте.
      if (y <= threshold) {
        update(false);
        lastY.current = y;
        return;
      }
      const diff = y - lastY.current;
      if (diff > delta) {
        update(true);
        lastY.current = y;
      } else if (diff < -delta) {
        update(false);
        lastY.current = y;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, delta]);

  return hidden;
}
