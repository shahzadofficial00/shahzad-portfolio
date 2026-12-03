import { useLayoutEffect, useRef, useState } from 'react'
import { categories, projects } from '../../../data/projects.js'

const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)

export default function FilterTabs({ active, onChange }) {
  const ref = useRef(null)
  const [bar, setBar] = useState(null)

  // slide the underline to the active tab
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current?.querySelector('button.on')
      if (el) setBar({ left: el.offsetLeft, top: el.offsetTop + el.offsetHeight - 2, width: el.offsetWidth })
    }
    measure()
    addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => removeEventListener('resize', measure)
  }, [active])

  return (
    <div className="filters" role="tablist" ref={ref} data-reveal="fade">
      {categories.map((c) => (
        <button key={c.id} role="tab" aria-selected={active === c.id} className={active === c.id ? 'on' : ''} onClick={() => onChange(c.id)}>
          {c.label}
          <span>{count(c.id)}</span>
        </button>
      ))}
      {bar && <i className="filters-bar" style={{ transform: `translate(${bar.left}px, ${bar.top}px)`, width: bar.width }} />}
    </div>
  )
}
