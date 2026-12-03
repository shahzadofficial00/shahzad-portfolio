import { useEffect, useRef, useState } from 'react'
import { highlights } from '../../../data/profile.js'
import './Highlights.css'

// Counts from `from` (default 0) to `to` once the number scrolls into view.
function CountUp({ from = 0, to, decimals = 0 }) {
  const ref = useRef(null)
  const [n, setN] = useState(to)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(from)
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / 1600, 1)
        const eased = 1 - Math.pow(1 - t, 4)
        setN(from + (to - from) * eased)
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [from, to])

  return <span ref={ref}>{n.toFixed(decimals)}</span>
}

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      <dl className="container highlights-grid" data-reveal-group>
        {highlights.map((h) => (
          <div key={h.label} data-reveal>
            <dt>{h.label}</dt>
            <dd>
              <CountUp from={h.from} to={h.value} decimals={h.decimals} />
              {h.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
