import { useEffect, useRef, useState } from 'react';

interface Options {
  onClose: () => void;
  enabled?: boolean;
  /** Смещение в px, после которого свайп закрывает слой. */
  threshold?: number;
}

/**
 * Свайп вниз от верхнего края прокручиваемого слоя закрывает его.
 * Внутренний скролл слоя не блокируется; перетаскивание начинается только
 * когда контент уже в самом верху.
 */
export function useSwipeDownDismiss<T extends HTMLElement>({
  onClose,
  enabled = true,
  threshold = 96,
}: Options) {
  const ref = useRef<T>(null);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const onCloseRef = useRef(onClose);
  const dragYRef = useRef(0);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let startX = 0;
    let startY = 0;
    let startScrollTop = 0;
    let active = false;

    const reset = () => {
      active = false;
      dragYRef.current = 0;
      setDragging(false);
      setDragY(0);
    };

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startScrollTop = el.scrollTop;
      active = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const dy = touch.clientY - startY;
      const dx = touch.clientX - startX;

      if (!active) {
        // Не отбираем вертикальный скролл у слоя: перетаскивание начинается
        // только от верхнего края и только при явно вниз направленном жесте.
        if (startScrollTop > 0 || dy <= 10 || dy <= Math.abs(dx) * 1.2) return;
        active = true;
        setDragging(true);
      }

      e.preventDefault();
      dragYRef.current = Math.max(0, dy);
      setDragY(dragYRef.current);
    };

    const onTouchEnd = () => {
      const distance = dragYRef.current;
      const shouldClose = active && distance >= threshold;
      reset();
      if (shouldClose) onCloseRef.current();
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [enabled, threshold]);

  return { ref, dragY, dragging };
}
