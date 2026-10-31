import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import { ParticleBackground } from './components/ParticleBackground'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    })
  }, [])

  return (
    <>
      <div className="relative min-h-screen">
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Services />
          <Projects />
          <Contact />
        </main>
        <Footer />
        
        {/* Back to top button */}
        <a 
          href="#home" 
          className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-neon/10 border border-cyan-neon/30 text-cyan-neon backdrop-blur-md transition-all hover:bg-cyan-neon hover:text-navy hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] hover:-translate-y-1"
          aria-label="Back to top"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </a>
      </div>
    </>
  )
}

export default App
