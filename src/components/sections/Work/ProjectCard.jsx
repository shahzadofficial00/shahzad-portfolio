import { categories } from '../../../data/projects.js'
import { screens } from '../../mocks/index.js'
import TechTags from '../../ui/TechTags.jsx'

export default function ProjectCard({ project: p, index = 0 }) {
  const category = categories.find((c) => c.id === p.category)
  const Screen = screens[p.mock]

  return (
    // stagger only across a row (2 columns), so cards further down don't wait
    <article className="project" data-reveal="scale" style={{ '--i': index % 2 }}>
      <div className="project-visual">{Screen && <Screen />}</div>
      <div className="project-body">
        <p className="project-category">{category.label}</p>
        <h3>{p.title}</h3>
        <p className="project-tagline">{p.tagline}</p>
        <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        <TechTags items={p.tech} />
        {p.link && (
          <a className="text-link project-link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a>
        )}
      </div>
    </article>
  )
}
