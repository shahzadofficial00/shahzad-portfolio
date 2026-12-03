import { useState } from 'react'
import { profile } from '../../../data/profile.js'
import { useScrolled } from '../../../hooks/useScrolled.js'
import ThemeToggle from '../../ui/ThemeToggle.jsx'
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
        <a href="#top" className="logo">{profile.name}</a>
        <nav className={'nav-links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href={profile.cvAI} download className="nav-cv">Résumé</a>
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
