import { useEffect, useRef } from 'react';

/**
 * Moves its content left and right with the cursor (owner request,
 * 2026-11-18). The cursor is tracked across the whole section the image sits
 * in (not just the image), so the image moves as soon as the cursor moves.
 * The shift follows the cursor's horizontal position across that section, up
 * to `range` px each way, with a small tilt for depth, and eases back to
 * centre when the cursor leaves the section. Updates are batched with
 * requestAnimationFrame and only `transform` changes, so it stays smooth.
 * Off for reduced motion and for touch screens (no hover).
 */
export default function CursorShift({ children, range = 24, className = '' }) {
  const wrap = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    const target = inner.current;
    const el = wrap.current && (wrap.current.closest('section') || wrap.current);
    if (!el || !target) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !canHover) return undefined;

    let frame = 0;
    let x = 0;
    const apply = () => {
      frame = 0;
      target.style.transform = `translate3d(${(x * range).toFixed(1)}px, 0, 0) rotateY(${(x * 3).toFixed(2)}deg)`;
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      // -1 at the left edge, 0 in the middle, +1 at the right edge
      x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      x = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
      target.style.transform = '';
    };
  }, [range]);

  return (
    <div ref={wrap} className={`cursor-shift ${className}`.trim()}>
      <div ref={inner} className="cursor-shift-inner">
        {children}
      </div>
    </div>
  );
}
