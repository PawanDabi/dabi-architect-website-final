import type { gsap } from './motion'

/** Every piece of a BrandLockup that fades in on its own */
export function lockupParts(root: Element) {
  return Array.from(root.querySelectorAll<HTMLElement>('.lockup__word, .lockup__letter'))
}

/**
 * Adds the entrance to a timeline: DABI fades into focus first, then
 * ARCHITECTS letter by letter, then the slogan letter by letter.
 */
export function revealLockup(tl: ReturnType<typeof gsap.timeline>, root: Element) {
  const letters = (row: string) => root.querySelectorAll(`.lockup__row--${row} .lockup__letter`)
  const hidden = { opacity: 0, filter: 'blur(18px)' }
  const shown = { opacity: 1, filter: 'blur(0px)', ease: 'power2.out' }

  return (
    tl
      .fromTo(root.querySelector('.lockup__word'), hidden, { ...shown, duration: 1.2 })
      .fromTo(letters('name'), hidden, { ...shown, duration: 0.6, stagger: 0.09 }, '-=0.3')
      // the slogan has more letters, so share out the same total time
      .fromTo(letters('slogan'), hidden, { ...shown, duration: 0.6, stagger: { amount: 0.81 } }, '-=0.3')
  )
}
