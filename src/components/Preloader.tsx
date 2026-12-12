import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

interface PreloaderProps {
  onDone: () => void
  onExitComplete?: () => void
}

/**
 * Entry sequence: five shutter panels cover the page, the studio name comes
 * into focus on them, then the panels lift one after another onto the hero.
 */
export default function Preloader({ onDone, onExitComplete }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null)
  const doneRef = useRef(onDone)
  const exitCompleteRef = useRef(onExitComplete)

  useEffect(() => {
    doneRef.current = onDone
    exitCompleteRef.current = onExitComplete
  })

  useEffect(() => {
    const el = root.current
    if (!el) return

    const words = el.querySelectorAll<HTMLElement>('.preloader__word')
    const [dabi, architects] = words

    const finish = () => {
      el.style.display = 'none'
      exitCompleteRef.current?.()
    }

    if (prefersReducedMotion()) {
      // no blur or lift: show the name briefly, then reveal the page
      words.forEach((word) => (word.style.opacity = '1'))
      const t = window.setTimeout(() => {
        doneRef.current()
        finish()
      }, 800)
      return () => window.clearTimeout(t)
    }

    const tl = gsap.timeline({ delay: 0.1, onComplete: finish })
    const hidden = { opacity: 0, filter: 'blur(18px)' }
    const shown = { opacity: 1, filter: 'blur(0px)', ease: 'power2.out' }
    // DABI fades into focus first, then ARCHITECTS follows
    tl.fromTo(dabi, hidden, { ...shown, duration: 1.2 })
      .fromTo(architects, hidden, { ...shown, duration: 1.2 }, '-=0.3')
      // hold the sharp name for a moment, then clear it
      .to(words, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '+=0.6')
      // the hero starts its own entrance as the shutters begin to open
      .add(() => doneRef.current())
      .to(el.querySelectorAll('.preloader__panel'), {
        yPercent: -100,
        duration: 1.4,
        stagger: 0.1,
        ease: 'power3.inOut',
      })

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader__panels">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="preloader__panel" />
        ))}
      </div>
      <div className="preloader__name">
        {/* two same-sized layers, one word each, so they can arrive in turn */}
        <div className="preloader__wordmark">
          {['dabi', 'architects'].map((word) => (
            <img
              key={word}
              className="preloader__word"
              src={`/images/brand/dabi-architects-wordmark-${word}.webp`}
              alt={word}
              width={2865}
              height={356}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
