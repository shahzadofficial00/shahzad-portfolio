import './TechTags.css'

export default function TechTags({ items }) {
  return (
    <div className="tech">
      {items.map((t) => <span key={t}>{t}</span>)}
    </div>
  )
}
