import TechTags from '../../ui/TechTags.jsx'

export default function ExperienceItem({ job }) {
  return (
    <article className="job" data-reveal>
      <div className="job-period">{job.period}</div>
      <div>
        <h3>{job.role}</h3>
        <p className="job-company">{job.company} · {job.place}</p>
        {job.note && <p className="job-note">{job.note}</p>}
        <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
        {job.tech && <TechTags items={job.tech} />}
      </div>
    </article>
  )
}
