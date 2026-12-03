export default function ExperienceItem({ job }) {
  return (
    <article className="job">
      <div className="job-period">{job.period}</div>
      <div>
        <h3>{job.role}</h3>
        <p className="job-company">{job.company} · {job.place}</p>
        <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </article>
  )
}
