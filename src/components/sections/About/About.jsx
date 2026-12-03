import { facts } from '../../../data/profile.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div>
          <SectionHeader title="About" />
          <div className="about-text" data-reveal>
            <p>
              I started out as an app developer, building React Native apps for Android and iOS and taking them through
              Play Store and App Store review. In July 2025 I moved into AI engineering at Jaeno AI, where I build the AI
              agents that businesses use to talk to their customers, along with the app, the admin tools and the servers
              around them.
            </p>
            <p>
              I like owning a feature from start to finish: the agent logic, the screen the customer sees, the database
              rules and the deployment. I write tests for the parts that matter, and I pay attention to response times
              and running costs, because both decide whether an AI product is usable.
            </p>
          </div>
        </div>
        <dl className="facts" data-reveal-group>
          {facts.map((f) => (
            <div key={f.label} data-reveal="left">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
