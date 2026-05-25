import { profile } from '../data/portfolio'
import { FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-cyan-neon/20 bg-navy pt-16 pb-8 mt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-neon to-transparent shadow-[0_0_20px_rgba(0,229,255,0.8)]" />
      
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
            <a href="#" className="text-3xl font-bold text-white tracking-tight hover:text-cyan-neon transition-colors">
              {profile.name.split(' ')[0]}<span className="text-cyan-neon">.</span>
            </a>
            <p className="mt-4 text-text-gray max-w-md">
              Frontend Developer | MERN Stack Developer. Building the future of the web with futuristic designs and robust code.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href={profile.social?.linkedin?.url || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-neon hover:border-cyan-neon hover:text-navy hover:shadow-[0_0_20px_rgba(0,229,255,0.8)] hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={20} />
            </a>
            <a 
              href={profile.social?.github?.url || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-neon hover:border-cyan-neon hover:text-navy hover:shadow-[0_0_20px_rgba(0,229,255,0.8)] hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-neon hover:border-cyan-neon hover:text-navy hover:shadow-[0_0_20px_rgba(0,229,255,0.8)] hover:-translate-y-1 transition-all duration-300"
              aria-label="Twitter"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-gray">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-sm text-text-gray flex items-center gap-1">
            Designed with <span className="text-cyan-neon animate-pulse">❤</span> for the future
          </p>
        </div>
      </div>
    </footer>
  )
}
