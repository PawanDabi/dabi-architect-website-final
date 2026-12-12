import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let mx = -100, my = -100
    let rx = -100, ry = -100
    let animId: number

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      cursor.style.left = mx + 'px'
      cursor.style.top = my + 'px'
    }

    const animateRing = () => {
      rx += (mx - rx) * 0.10
      ry += (my - ry) * 0.10
      ring.style.left = rx + 'px'
      ring.style.top = ry + 'px'
      animId = requestAnimationFrame(animateRing)
    }

    document.addEventListener('mousemove', onMouseMove)
    animId = requestAnimationFrame(animateRing)

    // Scale on interactive elements — use event delegation
    const onOver = (e: MouseEvent) => {
      const interactive = (e.target as Element).closest('a, button, .filter-btn, .project-card__link, .featured__link, .cta__btn')
      if (interactive) {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)'
        cursor.style.opacity = '0.5'
        ring.classList.add('hover')
      }
    }
    const onOut = (e: MouseEvent) => {
      const interactive = (e.target as Element).closest('a, button, .filter-btn, .project-card__link, .featured__link, .cta__btn')
      if (interactive) {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)'
        cursor.style.opacity = '1'
        ring.classList.remove('hover')
      }
    }

    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
