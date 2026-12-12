import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import PreloaderPlan from './PreloaderPlan'

const WORD_1 = 'DABI'
const WORD_2 = 'ARCHITECTS'

interface PreloaderProps {
  onDone: () => void
  onExitComplete?: () => void
}

/**
 * Entry sequence: the T-square beam sweeps down the sheet and "prints" the
 * drawing behind it (clip-reveal — the line-work is never fragmented).
 * "DABI" slides in from the left, "ARCHITECTS" from the right, a shiny
 * brass rule draws beneath with a travelling glint. Sheet + text fade
 * together, then the vellum panels lift — nothing carries into the hero.
 */
export default function Preloader({ onDone, onExitComplete }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const doneRef = useRef(onDone)
  const exitCompleteRef = useRef(onExitComplete)
  const coords = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    doneRef.current = onDone
    exitCompleteRef.current = onExitComplete
  })

  /* ---- coords report the pointer position in sheet units ---- */
  useEffect(() => {
    const el = root.current
    if (!el) return

    const setFromPointer = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      if (coords.current) {
        const sx = (x / rect.width) * 1600
        const sy = (y / rect.height) * 900
        coords.current.textContent = `X ${sx.toFixed(1)}   Y ${sy.toFixed(1)}`
      }
    }

    const rect = el.getBoundingClientRect()
    setFromPointer(rect.left + rect.width / 2, rect.top + rect.height / 2)

    if (prefersReducedMotion()) return

    let raf = 0
    const onMove = (e: MouseEvent) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setFromPointer(e.clientX, e.clientY)
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return

    const reduced = prefersReducedMotion()
    const revealRect = el.querySelector('#pl-reveal-rect')
    const fades = el.querySelectorAll<HTMLElement>('.pl-fade')
    gsap.set(fades, { opacity: 0 })

    const showFinalState = () => {
      revealRect?.setAttribute('height', '900')
      fades.forEach((f) => (f.style.opacity = f.getAttribute('data-o') ?? '1'))
    }

    if (reduced) {
      showFinalState()
      const t = window.setTimeout(() => {
        el.style.display = 'none'
        doneRef.current()
        exitCompleteRef.current?.()
      }, 700)
      return () => window.clearTimeout(t)
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power4.inOut' },
      onComplete: () => {
        el.style.display = 'none'
        exitCompleteRef.current?.()
      },
    })

    const fadeGroup = (sel: string, pos: number, dur = 0.55) => {
      el.querySelectorAll(sel).forEach((t) =>
        tl.to(
          t,
          {
            opacity: parseFloat(t.getAttribute('data-o') ?? '1'),
            duration: dur,
            ease: 'power2.out',
          },
          pos
        )
      )
    }

    /* ---- the beam prints the drawing ---- */
    fadeGroup('[data-g="grid"]', 0, 0.6)
    fadeGroup('[data-g="chrome"]', 0.2, 0.6)

    const SWEEP_START = 0.65
    const SWEEP_DUR = 2.6

    tl.fromTo(
      '.preloader__beam',
      { top: '13%', opacity: 0 },
      {
        top: '78%',
        opacity: 0.32,
        duration: SWEEP_DUR,
        ease: 'power1.inOut',
      },
      SWEEP_START
    )
    if (revealRect) {
      tl.to(
        revealRect,
        {
          attr: { height: 900 },
          duration: SWEEP_DUR,
          ease: 'power1.inOut',
        },
        SWEEP_START
      )
    }
    tl.to('.preloader__beam', { opacity: 0, duration: 0.3 }, SWEEP_START + SWEEP_DUR + 0.15)

    /* annotations land after the sweep passes them */
    fadeGroup('[data-g="annot"]', SWEEP_START + SWEEP_DUR - 0.35, 0.55)
    fadeGroup('[data-g="scalebar"]', SWEEP_START + SWEEP_DUR - 0.2, 0.55)
    fadeGroup('[data-g="tblock"]', SWEEP_START + SWEEP_DUR - 0.05, 0.55)

    /* ghost tracing-paper drifts on its own loop (outside the timeline) */
    const ghostTween = gsap.to('.pl-ghost', {
      x: 10,
      y: -7,
      duration: 8,
      delay: 1.4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    })

    /* ---- name: DABI from the left, ARCHITECTS from the right ---- */
    tl.fromTo(
      '.preloader__word.w1 > span',
      { xPercent: -160, autoAlpha: 0 },
      {
        xPercent: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.05,
        ease: 'power3.out',
      },
      1.35
    )
      .fromTo(
        '.preloader__word.w2 > span',
        { xPercent: 160, autoAlpha: 0 },
        {
          xPercent: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.035,
          ease: 'power3.out',
        },
        1.35
      )
      .fromTo(
        '.preloader__rule',
        { scaleX: 0, autoAlpha: 0 },
        { scaleX: 1, autoAlpha: 1, duration: 0.8, ease: 'power2.inOut' },
        1.95
      )
      .fromTo(
        '.preloader__foot',
        { opacity: 0 },
        { opacity: 1, duration: 0.55 },
        1.6
      )

    /* counter runs under the sweep */
    const count = { v: 0 }
    tl.to(
      count,
      {
        v: 100,
        duration: 2.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counter.current)
            counter.current.textContent = String(Math.round(count.v)).padStart(
              3,
              '0'
            )
        },
      },
      0.65
    )
      .add(() => doneRef.current(), '+=0.15')
      /* everything fades together — nothing survives into the hero */
      .to(
        [
          '.preloader__content',
          '.preloader__plan',
          '.preloader__beam',
          '.preloader__vignette',
          '.preloader__chrome',
        ],
        { autoAlpha: 0, duration: 0.45, ease: 'power2.in' }
      )
      .to(
        '.preloader__panel',
        { yPercent: -100, duration: 1.0, stagger: 0.06 },
        '<0.1'
      )

    return () => {
      tl.kill()
      ghostTween.kill()
    }
  }, [])

  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading">
      <div className="preloader__panels" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="preloader__panel" />
        ))}
      </div>

      <div className="preloader__plan" aria-hidden="true">
        <PreloaderPlan />
      </div>

      {/* gentle dark pool behind the name */}
      <div className="preloader__vignette" aria-hidden="true" />

      <div className="preloader__beam" aria-hidden="true">
        <span />
      </div>

      {/* ---- CAD-viewport chrome: live coords, UCS, ViewCube ---- */}
      <div className="preloader__chrome pl-fade" data-g="chrome" data-o="1" aria-hidden="true">
        <div className="preloader__statusbar">
          <svg className="preloader__ucs" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="8" cy="40" r="2.4" fill="none" stroke="#B08D57" strokeOpacity="0.9" strokeWidth="1" />
            <path d="M8 40H38" fill="none" stroke="#B08D57" strokeOpacity="0.9" strokeWidth="1" />
            <path d="M33 35.5L38 40L33 44.5" fill="none" stroke="#B08D57" strokeOpacity="0.9" strokeWidth="1" />
            <path d="M8 40V10" fill="none" stroke="#B08D57" strokeOpacity="0.9" strokeWidth="1" />
            <path d="M3.5 15L8 10L12.5 15" fill="none" stroke="#B08D57" strokeOpacity="0.9" strokeWidth="1" />
            <text x="41" y="43" fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#ECE8E1" fillOpacity="0.7">X</text>
            <text x="3" y="9" fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#ECE8E1" fillOpacity="0.7">Y</text>
          </svg>

          <span className="preloader__coords mono-label" ref={coords}>X 0.0   Y 0.0</span>
        </div>

        <svg className="preloader__viewcube" viewBox="0 0 56 56" aria-hidden="true">
          <polygon points="28,4 47,15 28,26 9,15" fill="#ECE8E1" fillOpacity="0.22" stroke="#ECE8E1" strokeOpacity="0.5" strokeWidth="1" />
          <polygon points="9,15 28,26 28,48 9,37" fill="#ECE8E1" fillOpacity="0.1" stroke="#ECE8E1" strokeOpacity="0.5" strokeWidth="1" />
          <polygon points="47,15 28,26 28,48 47,37" fill="#ECE8E1" fillOpacity="0.16" stroke="#ECE8E1" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      </div>

      <div className="preloader__content">
        <p className="preloader__foot mono-label">
          <span>Architecture — Interior — Design</span>
          <span>Indore — 2026</span>
        </p>

        <div className="preloader__name" aria-hidden="true">
          <span className="preloader__word w1">
            {WORD_1.split('').map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </span>
          <span className="preloader__word w2">
            {WORD_2.split('').map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </span>
        </div>
        <div className="preloader__rule" aria-hidden="true">
          <i />
        </div>

        <div className="preloader__foot preloader__foot--bottom">
          <span className="mono-label">Drafting sheet 01 — 1:100</span>
          <span className="preloader__counter mono-label">
            <span ref={counter}>000</span>
          </span>
        </div>
      </div>
    </div>
  )
}
