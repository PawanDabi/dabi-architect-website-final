import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    // hero's own .reveal elements are choreographed by useHeroReveal,
    // gated on the preloader finishing — exclude them here
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal')).filter(
      (el) => !el.closest('.hero')
    )
    if (!items.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const grouped: Record<string, HTMLElement[]> = {}
    items.forEach((el) => {
      const parent = el.closest('section') || document.body
      const key = parent.id || parent.className || Math.random()
      if (!grouped[key]) grouped[key] = []
      grouped[key].push(el)
    })

    Object.values(grouped).forEach((group) => {
      group.forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.07}s`
        observer.observe(el)
      })
    })

    return () => observer.disconnect()
  }, [])
}
