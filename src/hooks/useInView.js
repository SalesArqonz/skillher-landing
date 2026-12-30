import { useEffect, useState } from 'react'

/** Tracks whether an element is on screen. With `once`, stays true after the first sighting. */
export function useInView(ref, { once = false, threshold = 0.25 } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, once, threshold])

  return inView
}
