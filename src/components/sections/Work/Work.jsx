import { useState } from 'react'
import { projects } from '../../../data/projects.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import FilterTabs from './FilterTabs.jsx'
import ProjectCard from './ProjectCard.jsx'
import './Work.css'

export default function Work() {
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader
          title="Selected work"
          lead="Projects I’ve built at work and on my own. The screens are illustrations with sample data, since client and internal data is private."
        />
        <FilterTabs active={filter} onChange={setFilter} />
        {/* keyed by filter so the cards animate in again whenever the filter changes */}
        <div className="projects" key={filter}>
          {shown.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
