import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

// Width of the wordmark artwork, and the pixel columns in the gaps around each
// letter of ARCHITECTS. Measure these again if the artwork is regenerated.
const ART_WIDTH = 2865
const LETTER_EDGES = [877, 1100, 1303, 1552, 1771, 1830, 2043, 2228, 2459, 2656, 2847]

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

    const dabi = el.querySelector<HTMLElement>('.preloader__word')!
    const letters = Array.from(el.querySelectorAll<HTMLElement>('.preloader__letter'))
    const name = [dabi, ...letters]

    const finish = () => {
      el.style.display = 'none'
      exitCompleteRef.current?.()
    }

    if (prefersReducedMotion()) {
      // no blur or lift: show the name briefly, then reveal the page
      name.forEach((part) => (part.style.opacity = '1'))
      const t = window.setTimeout(() => {
        doneRef.current()
        finish()
      }, 800)
      return () => window.clearTimeout(t)
    }

    const tl = gsap.timeline({ delay: 0.1, onComplete: finish })
    const hidden = { opacity: 0, filter: 'blur(18px)' }
    const shown = { opacity: 1, filter: 'blur(0px)', ease: 'power2.out' }
    // DABI fades into focus first, then ARCHITECTS follows letter by letter
    tl.fromTo(dabi, hidden, { ...shown, duration: 1.2 })
      .fromTo(letters, hidden, { ...shown, duration: 0.6, stagger: 0.09 }, '-=0.3')
      // hold the sharp name for a moment, then clear it
      .to(name, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '+=0.6')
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
        <div className="preloader__wordmark">
          <img
            className="preloader__word"
            src="/images/brand/dabi-architects-wordmark-dabi.webp"
            alt="Dabi"
            width={ART_WIDTH}
            height={356}
          />
          {/* ARCHITECTS: one window per letter onto the same image */}
          {LETTER_EDGES.slice(0, -1).map((left, i) => {
            const width = LETTER_EDGES[i + 1] - left
            return (
              <span
                key={left}
                className="preloader__letter"
                style={{ left: `${(left / ART_WIDTH) * 100}%`, width: `${(width / ART_WIDTH) * 100}%` }}
              >
                <img
                  src="/images/brand/dabi-architects-wordmark-architects.webp"
                  alt=""
                  style={{ left: `${(-left / width) * 100}%`, width: `${(ART_WIDTH / width) * 100}%` }}
                />
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
