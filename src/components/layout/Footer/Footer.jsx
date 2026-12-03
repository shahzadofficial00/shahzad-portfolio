import { profile } from '../../../data/profile.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <nav className="footer-links" aria-label="Footer">
          <a href={'mailto:' + profile.email}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.cvAI} download>Résumé</a>
          <a href="#top" className="footer-top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  )
}
