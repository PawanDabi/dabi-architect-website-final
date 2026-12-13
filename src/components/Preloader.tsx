import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { lockupParts, revealLockup } from '../lib/lockup'
import BrandLockup from './BrandLockup'

interface PreloaderProps {
  onDone: () => void
  onExitComplete?: () => void
}

/**
 * Entry sequence: five shutter strips cover the page, the studio name and
 * slogan come into focus on them, then the round-ended strips lift one after
 * another.
 */
export default function Preloader({ onDone, onExitComplete }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null)
  const doneRef = useRef(onDone)
  const exitCompleteRef = useRef(onExitComplete)
  // on phones the name is small enough to need the heavier small-size artwork
  const [phone] = useState(() => window.matchMedia('(max-width: 600px)').matches)

  useEffect(() => {
    doneRef.current = onDone
    exitCompleteRef.current = onExitComplete
  })

  useEffect(() => {
    const el = root.current
    if (!el) return

    const parts = lockupParts(el)

    const finish = () => {
      el.style.display = 'none'
      exitCompleteRef.current?.()
    }

    if (prefersReducedMotion()) {
      // no blur or lift: show the name briefly, then reveal the page
      parts.forEach((part) => (part.style.opacity = '1'))
      const t = window.setTimeout(() => {
        doneRef.current()
        finish()
      }, 800)
      return () => window.clearTimeout(t)
    }

    const tl = gsap.timeline({ delay: 0.1, onComplete: finish })
    revealLockup(tl, el)
      // hold the sharp name for a moment, then clear it
      .to(parts, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '+=0.6')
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
        <BrandLockup small={phone} />
      </div>
    </div>
  )
}
