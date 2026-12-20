import React, { useEffect, useRef } from 'react';

/* Dot + lens-ring cursor for mouse users (hidden on touch screens).
   It moves the two elements directly with a GPU transform once per frame instead of
   re-rendering React on every mouse move, and the ring follows the pointer without a
   trailing delay, so the page stays smooth and the cursor never feels like it lags. */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = -100;
    let y = -100;
    let hovered = false;
    let frame = 0;

    const paint = () => {
      frame = 0;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.scale = hovered ? '1.85' : '1';
      dot.dataset.hover = hovered ? '1' : '';
      ring.dataset.hover = hovered ? '1' : '';
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      hovered = !!target?.closest('button, a, input, select, textarea, label, summary, [role="button"], [role="radio"], [role="checkbox"], .cursor-pointer');
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const hide = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', hide);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', hide);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* Small center dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] w-1 h-1 rounded-full bg-[#121316] opacity-0 will-change-transform data-[hover=1]:bg-[#C5A880]"
      />
      {/* Optical lens ring (only its size and colour animate, never its position) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] w-[26px] h-[26px] rounded-full border border-[rgba(18,19,22,0.25)] opacity-0 will-change-transform transition-[scale,border-color,background-color] duration-200 data-[hover=1]:border-[rgba(197,168,128,0.7)] data-[hover=1]:bg-[rgba(197,168,128,0.06)]"
      />
    </>
  );
};
