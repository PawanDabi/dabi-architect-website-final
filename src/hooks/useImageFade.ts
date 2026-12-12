import { useEffect } from 'react'

export default function useImageFade() {
  useEffect(() => {
    const images = document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
    images.forEach((img) => {
      // Skip images managed by slideshow/cycling systems
      if (img.closest('.abt-stack__img') || img.closest('.proj-detail-intro__img')) return

      img.style.opacity = '0'
      img.style.transition = 'opacity 0.6s ease'
      const show = () => { img.style.opacity = '1' }
      if (img.complete) {
        show()
      } else {
        img.addEventListener('load', show)
      }
    })
  }, [])
}
