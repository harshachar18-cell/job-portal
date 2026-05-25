import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'
import { FaBars, FaTimes } from 'react-icons/fa'

const mailtoHire = `mailto:${profile.email}?subject=${encodeURIComponent(profile.resumeSubject)}`

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Determine active section
      const sections = navLinks.map(link => link.href.substring(1))
      let current = ''
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section
            break
          }
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-navy/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,229,255,0.1)] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-12">
        <a
          href="#"
          className="group text-2xl font-bold tracking-tight text-text-white transition-all hover:scale-105"
        >
          {profile.name.split(' ')[0]}
          <span className="text-cyan-neon drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]">.</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors ${isActive ? 'text-cyan-neon drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]' : 'text-text-gray hover:text-white'}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-2 left-0 h-0.5 w-full bg-cyan-neon shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={mailtoHire}
            className="rounded-lg border-neon px-6 py-2.5 text-sm font-semibold text-cyan-neon backdrop-blur-md bg-neon-hover"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="relative z-50 text-2xl text-text-white md:hidden hover:text-cyan-neon transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 top-full flex w-full flex-col items-center gap-6 bg-navy/95 backdrop-blur-xl py-10 shadow-[0_10px_30px_rgba(0,229,255,0.1)] md:hidden border-b border-cyan-neon/20"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                href={link.href}
                className="text-2xl font-semibold text-text-gray hover:text-cyan-neon transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: navLinks.length * 0.1 }}
              href={mailtoHire}
              className="mt-4 rounded-lg bg-cyan-neon px-10 py-3 font-bold text-navy shadow-[0_0_20px_rgba(0,229,255,0.6)]"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
