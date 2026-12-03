import { useState } from 'react'
import { projects } from '../../../data/projects.js'
import { useReveal } from '../../../hooks/useReveal.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import FilterTabs from './FilterTabs.jsx'
import ProjectCard from './ProjectCard.jsx'
import './Work.css'

export default function Work() {
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((p) => filter === 'all' || p.category === filter)
  useReveal(filter) // newly shown cards need to fade in too

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader eyebrow="Selected work" title="Things I’ve built and shipped." />
        <FilterTabs active={filter} onChange={setFilter} />
        <div className="projects">
          {shown.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
        <p className="note">Screens are illustrations with sample data; client and internal data is kept private.</p>
      </div>
    </section>
  )
}
