import { skills, education } from '../../../data/skills.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader title="Skills" />
        <dl className="skill-rows">
          {skills.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <h3 className="edu-title">Education</h3>
        <dl className="skill-rows">
          {education.map((e) => (
            <div key={e.title}>
              <dt>{e.place}</dt>
              <dd>{e.title}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
