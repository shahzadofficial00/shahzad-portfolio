import { profile } from '../../../data/profile.js'
import { services } from '../../../data/services.js'
import Avatar from '../../ui/Avatar.jsx'
import SectionHeader from '../../ui/SectionHeader.jsx'
import ServiceCard from './ServiceCard.jsx'
import './About.css'

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Focus', value: 'AI agents · Full-stack' },
  { label: 'Languages', value: 'English · Urdu' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div className="about-left reveal">
          <Avatar />
          <div className="about-facts card">
            {facts.map((f) => <div key={f.label}><small>{f.label}</small><b>{f.value}</b></div>)}
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="About me" title="An engineer who takes ideas all the way to production." />
          <p className="muted-p reveal">
            I don’t stop at the demo. My AI agents take real orders and real leads every day, my apps have passed
            Play Store and App Store review, and I run the servers they depend on. I care about the parts that make
            software trustworthy: automated tests, fast responses, low running costs and zero data loss.
          </p>
          <div className="services">
            {services.map((s) => <ServiceCard key={s.title} {...s} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
