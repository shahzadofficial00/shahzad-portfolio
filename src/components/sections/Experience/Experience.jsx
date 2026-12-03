import { experience } from '../../../data/experience.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import TimelineItem from './TimelineItem.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="container">
        <SectionHeader eyebrow="Experience" title="Where I’ve been building." />
        <div className="timeline">
          {experience.map((job) => <TimelineItem key={job.company} job={job} />)}
        </div>
      </div>
    </section>
  )
}
