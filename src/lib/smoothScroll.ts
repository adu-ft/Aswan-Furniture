import Lenis from 'lenis';

type ScrollFrameListener = () => void;

const listeners = new Set<ScrollFrameListener>();
let activeLenis: Lenis | null = null;
let rafId: number | null = null;
let scheduledFallbackRaf: number | null = null;

export function subscribeScrollFrame(listener: ScrollFrameListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

export function smoothScrollToTop(immediate = false) {
  if (typeof window === 'undefined') return;
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function smoothScrollToElement(id: string) {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(id);
  if (!target) return;
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: -88, duration: 1.25 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    const onScroll = () => {
      if (scheduledFallbackRaf !== null) return;
      scheduledFallbackRaf = window.requestAnimationFrame(() => {
        scheduledFallbackRaf = null;
        notifyListeners();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scheduledFallbackRaf !== null) {
        window.cancelAnimationFrame(scheduledFallbackRaf);
        scheduledFallbackRaf = null;
      }
    };
  }

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.15,
    prevent: (node) => {
      if (!(node instanceof HTMLElement)) return false;
      return Boolean(node.closest('[data-lenis-prevent]'));
    },
  });

  activeLenis = lenis;
  lenis.on('scroll', notifyListeners);

  // Respect modal / drawer body scroll locks cleanly
  const syncScrollLock = () => {
    const locked = document.body.style.overflow === 'hidden';
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  };
  syncScrollLock();

  const bodyObserver = new MutationObserver(syncScrollLock);
  bodyObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ['style'],
  });

  const raf = (time: number) => {
    lenis.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    bodyObserver.disconnect();
    lenis.off('scroll', notifyListeners);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}
