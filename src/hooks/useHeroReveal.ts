import { useEffect } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/**
 * Cinematic hero entrance — plays once the preloader lifts (`started`).
 * Background image zooms out from a clip-path crop, the title reveals
 * line by line through a mask, then subtitle/CTAs settle in.
 */
export default function useHeroReveal(started = true) {
  useEffect(() => {
    if (!started) return

    const hero = document.querySelector('.hero')
    if (!hero) return

    const image = hero.querySelector('.hero__image')
    const lines = hero.querySelectorAll('.hero__title-line > span')
    const reveals = hero.querySelectorAll('.reveal')

    if (prefersReducedMotion()) {
      gsap.set(image, { clearProps: 'clipPath,transform' })
      gsap.set(lines, { clearProps: 'transform' })
      reveals.forEach((el) => el.classList.add('visible'))
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      if (image) {
        tl.fromTo(
          image,
          { clipPath: 'inset(6% 5% 6% 5%)', scale: 1.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.9,
            ease: 'power3.inOut',
          },
          0
        )
      }

      if (lines.length) {
        tl.fromTo(
          lines,
          { y: (_i: number, target: Element) => target.getBoundingClientRect().height * 1.15 },
          { y: 0, duration: 1.15, stagger: 0.1 },
          0.35
        )
      }

      reveals.forEach((el, i) => {
        tl.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.75 + i * 0.15
        )
      })
    }, hero)

    return () => ctx.revert()
  }, [started])
}
