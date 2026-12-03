import { useState } from 'react'
import { profile } from '../../../data/profile.js'
import { useScrolled } from '../../../hooks/useScrolled.js'
import Button from '../../ui/Button.jsx'
import './Navbar.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">{profile.initials}</span>
          {profile.name.split(' ')[0]}<span className="accent">.</span>
        </a>
        <nav className={'nav-links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <Button href={profile.cvAI} size="sm" download>Download CV</Button>
        </nav>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
