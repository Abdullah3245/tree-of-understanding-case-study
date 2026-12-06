// Smooth scrolling with Lenis. Under reduced motion Lenis never starts and every scroll is an instant jump.
import Lenis from 'lenis'

let lenis: Lenis | null = null

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function startSmoothScroll(): void {
  if (lenis || prefersReducedMotion()) return
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, smoothWheel: true })
}

/**
 * Where a section lands: the page's scroll-padding-top (room for the sticky stage bar on narrow screens) plus the
 * section's own scroll-margin-top, both set in global.css. Lenis reads both itself; the instant path adds them here.
 */
function landingOffset(el: HTMLElement): number {
  const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  return margin + padding
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

/** Scrolls to a section and moves keyboard focus there without a second jump. */
export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const settle = () => el.focus({ preventScroll: true })
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.15, easing: easeOutQuart, onComplete: settle })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - landingOffset(el)
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    settle()
  }
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
}

/** Stops page scrolling while the image viewer is open. */
export function lockScroll(locked: boolean): void {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
