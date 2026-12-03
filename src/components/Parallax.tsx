import { type ReactNode, useEffect, useRef } from 'react';
import { subscribeScrollFrame } from '../lib/smoothScroll';

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** Signed multiplier: positive glides down, negative lifts upward against scroll */
  speed?: number;
  /** Maximum pixel translation clamp in either direction */
  maxOffset?: number;
  /** Slight scale factor (e.g. 1.06) to avoid edge reveal on full-bleed photos */
  scale?: number;
}

export function ParallaxLayer({
  children,
  className = '',
  speed = 0.14,
  maxOffset = 26,
  scale = 1,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const update = () => {
      const el = layerRef.current;
      const anchor = el?.parentElement;
      if (!el || !anchor) return;

      const rect = anchor.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const rawY = centerOffset * speed * 160;
      const clampedY = Math.max(-maxOffset, Math.min(maxOffset, rawY));

      el.style.transform =
        scale !== 1
          ? `translate3d(0, ${clampedY.toFixed(2)}px, 0) scale(${scale})`
          : `translate3d(0, ${clampedY.toFixed(2)}px, 0)`;
    };

    update();
    const unsub = subscribeScrollFrame(update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('resize', update);
    };
  }, [speed, maxOffset, scale]);

  return (
    <div
      ref={layerRef}
      style={scale !== 1 ? { transform: `translate3d(0, 0, 0) scale(${scale})` } : undefined}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    update();
    const unsub = subscribeScrollFrame(update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#244237] via-[#9A7B4F] to-[#244237] will-change-transform"
      />
    </div>
  );
}
