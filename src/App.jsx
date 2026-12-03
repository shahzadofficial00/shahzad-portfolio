import Navbar from './components/layout/Navbar/Navbar.jsx'
import Footer from './components/layout/Footer/Footer.jsx'
import Hero from './components/sections/Hero/Hero.jsx'
import Highlights from './components/sections/Highlights/Highlights.jsx'
import About from './components/sections/About/About.jsx'
import Experience from './components/sections/Experience/Experience.jsx'
import Work from './components/sections/Work/Work.jsx'
import Skills from './components/sections/Skills/Skills.jsx'
import Contact from './components/sections/Contact/Contact.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
