import { useEffect, useRef, useState, useCallback } from 'react';

interface CursorState {
  x: number;
  y: number;
  ringX: number;
  ringY: number;
  isHovering: boolean;
  isTouch: boolean;
}

export function useCursor() {
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  const [state, setState] = useState<CursorState>({
    x: 0, y: 0, ringX: 0, ringY: 0, isHovering: false, isTouch,
  });

  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const raf = useRef<number>(0);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    ring.current.x = lerp(ring.current.x, pos.current.x, 0.15);
    ring.current.y = lerp(ring.current.y, pos.current.y, 0.15);

    setState({
      x: pos.current.x,
      y: pos.current.y,
      ringX: ring.current.x,
      ringY: ring.current.y,
      isHovering: hovering.current,
      isTouch,
    });

    raf.current = requestAnimationFrame(animate);
  }, [isTouch]);

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onEnter = () => { hovering.current = true; };
    const onLeave = () => { hovering.current = false; };

    document.addEventListener('mousemove', onMove);

    const setupHoverListeners = () => {
      document.querySelectorAll('[data-cursor="hover"]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    setupHoverListeners();

    const mutObs = new MutationObserver(setupHoverListeners);
    mutObs.observe(document.body, { childList: true, subtree: true });

    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
      mutObs.disconnect();
    };
  }, [isTouch, animate]);

  return state;
}
