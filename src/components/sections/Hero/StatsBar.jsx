import { stats } from '../../../data/stats.js'

export default function StatsBar() {
  return (
    <div className="stats reveal">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <b>{s.value}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  )
}
