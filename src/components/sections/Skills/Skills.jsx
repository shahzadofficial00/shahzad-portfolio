import { skills, education } from '../../../data/skills.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import TechTags from '../../ui/TechTags.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHeader eyebrow="Skills" title="My toolkit." />
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skill-group card reveal">
              <b>{g.group}</b>
              <TechTags items={g.items} />
            </div>
          ))}
        </div>
        <div className="edu">
          {education.map((e) => (
            <div key={e.title} className="edu-item card reveal">
              <span className="edu-icon">🎓</span>
              <div><b>{e.title}</b><span>{e.place}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
