export default function TimelineItem({ job }) {
  return (
    <div className="tl-item reveal">
      <div className="tl-dot" />
      <div className="tl-card card">
        <div className="tl-head">
          <div>
            <h3>{job.role}</h3>
            <span className="tl-company">{job.company} · {job.place}</span>
          </div>
          <span className="tl-period">{job.period}</span>
        </div>
        <ul className="ticks">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </div>
  )
}
