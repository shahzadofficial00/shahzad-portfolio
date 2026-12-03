import { categories } from '../../../data/projects.js'
import { screens } from '../../mocks/index.js'
import TechTags from '../../ui/TechTags.jsx'

export default function ProjectCard({ project: p }) {
  const category = categories.find((c) => c.id === p.category)
  const Screen = screens[p.mock]

  return (
    <article className="project reveal">
      <div className={'project-visual v-' + p.category}>
        {Screen && <Screen />}
      </div>
      <div className="project-body">
        <span className={'tag t-' + p.category}>{category.label}</span>
        <h3>{p.title}</h3>
        <p className="tagline">{p.tagline}</p>
        <ul className="ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        <TechTags items={p.tech} />
        {p.link && (
          <a className="project-link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label} ↗</a>
        )}
      </div>
    </article>
  )
}
