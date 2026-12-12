import { useEffect, useState } from 'react'

let done = false
const listeners = new Set<() => void>()

export function setPreloaderDone() {
  done = true
  listeners.forEach((fn) => fn())
}

export function usePreloaderDone() {
  const [value, setValue] = useState(() => done)
  useEffect(() => {
    if (done) return
    const on = () => setValue(true)
    listeners.add(on)
    return () => {
      listeners.delete(on)
    }
  }, [])
  return value
}
