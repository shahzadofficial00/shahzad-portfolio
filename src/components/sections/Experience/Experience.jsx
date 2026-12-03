import { experience } from '../../../data/experience.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import ExperienceItem from './ExperienceItem.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader title="Experience" />
        <div className="jobs" data-reveal-group>
          {experience.map((job) => <ExperienceItem key={job.company} job={job} />)}
        </div>
      </div>
    </section>
  )
}
