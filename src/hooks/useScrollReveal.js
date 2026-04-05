import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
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

    const grouped = {}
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
