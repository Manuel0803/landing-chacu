import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let initialized = false;
let lockCount = 0;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isTouchDevice(): boolean {
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const mobileViewport = window.matchMedia('(max-width: 767px)').matches;
  return coarsePointer || mobileViewport;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function pauseSmoothScroll(): void {
  lockCount += 1;
  document.documentElement.classList.add('is-scroll-locked');
  lenisInstance?.stop();
}

export function resumeSmoothScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.classList.remove('is-scroll-locked');
    lenisInstance?.start();
    ScrollTrigger.refresh();
  }
}

export function scrollToTarget(selectorOrEl: string | HTMLElement, offset = -96): void {
  const target =
    typeof selectorOrEl === 'string'
      ? document.querySelector<HTMLElement>(selectorOrEl)
      : selectorOrEl;

  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

function bindAnchorLinks(): void {
  document.addEventListener('click', (event) => {
    const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    event.preventDefault();
    scrollToTarget(target, -96);

    if (window.history.replaceState) {
      window.history.replaceState(null, '', hash);
    }
  });
}

export function initSmoothScroll(): Lenis | null {
  if (initialized) return lenisInstance;
  initialized = true;

  bindAnchorLinks();

  // Respetar preferencia de movimiento reducido y dejar scroll táctil nativo intacto en móvil
  if (prefersReducedMotion() || isTouchDevice()) {
    return null;
  }

  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 1,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  if (lockCount > 0 || document.documentElement.dataset.introState === 'active') {
    lenisInstance.stop();
  }

  return lenisInstance;
}
