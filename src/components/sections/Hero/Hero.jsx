import { profile } from '../../../data/profile.js'
import Avatar from '../../ui/Avatar.jsx'
import Button from '../../ui/Button.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-role">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="hero-intro">
            I build AI agents, mobile apps and web dashboards, and I run the cloud servers they depend on.
            I’m currently an AI Engineer at <strong>Jaeno AI</strong> in Lahore, where the agents I build take orders
            and handle sales enquiries for real businesses.
          </p>
          <div className="hero-cta">
            <Button href={profile.cvAI} download>Download résumé</Button>
            <Button href="#contact" variant="ghost">Get in touch</Button>
          </div>
          <div className="hero-links">
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-link" href={'mailto:' + profile.email}>{profile.email}</a>
          </div>
        </div>
        <div className="hero-photo">
          <Avatar />
        </div>
      </div>
    </section>
  )
}
