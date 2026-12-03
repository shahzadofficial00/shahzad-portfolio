import { categories, projects } from '../../../data/projects.js'

const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="filters reveal" role="tablist">
      {categories.map((c) => (
        <button key={c.id} role="tab" aria-selected={active === c.id} className={active === c.id ? 'on' : ''} onClick={() => onChange(c.id)}>
          {c.label}
          <span>{count(c.id)}</span>
        </button>
      ))}
    </div>
  )
}
