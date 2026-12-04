import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

// True once the element has scrolled into view (and stays true). With "reduce motion"
// it is true straight away, so animated demo screens simply show their final state.
export function useInView(threshold = 0.4) {
  const ref = useRef(null)
  const [inView, setInView] = useState(prefersReducedMotion)

  useEffect(() => {
    if (inView || !ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [inView, threshold])

  return [ref, inView]
}
