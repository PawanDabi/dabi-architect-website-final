import { useEffect } from 'react'

export default function useHeroReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.hero .reveal')
    let delay = 400
    reveals.forEach((el) => {
      setTimeout(() => el.classList.add('visible'), delay)
      delay += 160
    })
  }, [])
}
