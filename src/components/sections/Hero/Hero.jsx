import { profile } from '../../../data/profile.js'
import Button from '../../ui/Button.jsx'
import HeroVisual from './HeroVisual.jsx'
import StatsBar from './StatsBar.jsx'
import './Hero.css'

export default function Hero() {
  const city = profile.location.split(',')[0]
  return (
    <section id="top" className="hero">
      <div className="glow g1" />
      <div className="glow g2" />
      <div className="grid-bg" />

      <div className="container hero-inner">
        <div>
          <div className="badge reveal"><span className="pulse" /> Available for new roles</div>
          <h1 className="reveal">
            I build <span className="grad">AI agents</span>, apps and the cloud they run on.
          </h1>
          <p className="lead reveal">
            I’m {profile.name}, an AI Engineer and full-stack developer in {city}. I ship production AI agents for
            real businesses, mobile apps on the stores, web dashboards, and the AWS servers behind them.
          </p>
          <div className="hero-cta reveal">
            <Button href="#work">View my work →</Button>
            <Button href={profile.cvAI} variant="ghost" download>Download CV</Button>
          </div>
          <div className="hero-social reveal">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            {/* Hidden until the GitHub profile has public repos. */}
            {/* <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a> */}
            <a href={'mailto:' + profile.email}>Email ↗</a>
          </div>
        </div>
        <HeroVisual />
      </div>

      <div className="container">
        <StatsBar />
      </div>
    </section>
  )
}
