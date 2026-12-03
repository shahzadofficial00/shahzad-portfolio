import { profile } from '../../../data/profile.js'
import Button from '../../ui/Button.jsx'
import SectionHeader from '../../ui/SectionHeader.jsx'
import './Contact.css'

const channels = [
  { label: 'Email', value: profile.email, href: 'mailto:' + profile.email },
  { label: 'Phone', value: profile.phone, href: 'tel:' + profile.phone.replace(/\s/g, '') },
  { label: 'CV', value: 'AI Engineer ↓', href: profile.cvAI, download: true },
  { label: 'CV', value: 'React Native ↓', href: profile.cvRN, download: true },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact reveal">
          <div className="glow g3" />
          <SectionHeader eyebrow="Contact" title="Let’s build something that works in the real world." />
          <p className="muted-p">
            Open to full-time roles and freelance projects in AI engineering, mobile and full-stack development.
          </p>
          <div className="contact-cta">
            <Button href={'mailto:' + profile.email}>Email me</Button>
            <Button href={profile.linkedin} variant="ghost" external>LinkedIn</Button>
          </div>
          <div className="contact-grid">
            {channels.map((c) => (
              <a key={c.value} href={c.href} download={c.download}>
                <small>{c.label}</small><b>{c.value}</b>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
