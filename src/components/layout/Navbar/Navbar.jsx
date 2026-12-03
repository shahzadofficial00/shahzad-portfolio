import { useState } from 'react'
import { profile } from '../../../data/profile.js'
import { useScrolled } from '../../../hooks/useScrolled.js'
import { useActiveSection } from '../../../hooks/useReveal.js'
import ThemeToggle from '../../ui/ThemeToggle.jsx'
import './Navbar.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
const sectionIds = links.map((l) => l.href.slice(1))

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  useActiveSection(sectionIds)

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="container nav-inner">
        <a href="#top" className="logo">{profile.name}</a>
        <nav className={'nav-links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
          {links.map((l, i) => <a key={l.href} href={l.href} style={{ '--i': i }}>{l.label}</a>)}
          <a href={profile.cvAI} download className="nav-cv" style={{ '--i': links.length }}>Résumé</a>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
