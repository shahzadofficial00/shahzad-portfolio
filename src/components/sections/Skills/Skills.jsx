import { skills, education } from '../../../data/skills.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader title="Skills" />
        <dl className="skill-rows" data-reveal-group>
          {skills.map((g) => (
            <div key={g.group} data-reveal="left">
              <dt>{g.group}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <h3 className="edu-title" data-reveal>Education</h3>
        <dl className="skill-rows" data-reveal-group>
          {education.map((e) => (
            <div key={e.title} data-reveal="left">
              <dt>{e.place}</dt>
              <dd>{e.title}{e.status && <span className="edu-status">{e.status}</span>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
