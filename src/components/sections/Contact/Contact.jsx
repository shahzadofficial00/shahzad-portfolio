import { profile } from '../../../data/profile.js'
import SectionHeader from '../../ui/SectionHeader.jsx'
import './Contact.css'

const channels = [
  { label: 'Phone', value: profile.phone, href: 'tel:' + profile.phone.replace(/\s/g, '') },
  { label: 'LinkedIn', value: 'shahzad-sarwar', href: profile.linkedin, external: true },
  { label: 'GitHub', value: 'shahzadofficial00', href: profile.github, external: true },
  { label: 'Résumé', value: 'AI Engineer (PDF)', href: profile.cvAI, download: true },
  { label: 'Résumé', value: 'React Native (PDF)', href: profile.cvRN, download: true },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          title="Contact"
          lead="I’m open to full-time roles and freelance work in AI engineering, mobile and web development, remote (worldwide) or on-site in Lahore. I can start immediately. Email is the quickest way to reach me."
        />
        <a className="contact-email" data-reveal href={'mailto:' + profile.email}>{profile.email}</a>
        <dl className="contact-list" data-reveal-group>
          {channels.map((c) => (
            <div key={c.value} data-reveal>
              <dt>{c.label}</dt>
              <dd>
                <a
                  className="text-link"
                  href={c.href}
                  download={c.download}
                  {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {c.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
