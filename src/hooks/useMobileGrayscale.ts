import { useEffect } from 'react'

export default function useMobileGrayscale() {
  useEffect(() => {
    const selectors = [
      '.hero',
      '.philosophy__img',
      '.project-card',
      '.svc-hero',
      '.svc-row__img',
    ]

    const els: Element[] = []
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => els.push(el))
    })
    if (!els.length) return

    const handlers: { el: Element; enter: () => void; leave: () => void }[] = []
    els.forEach((el) => {
      const enter = () => el.classList.add('touch-active')
      const leave = () => el.classList.remove('touch-active')
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      handlers.push({ el, enter, leave })
    })

    return () => {
      handlers.forEach(({ el, enter, leave }) => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
      })
    }
  }, [])
}
