import { useState } from 'react'
import { profile } from '../data/portfolio'
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaLinkedinIn, FaGithub } from 'react-icons/fa'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, subject, message } = formData
    
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${body}`
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }))
  }

  return (
    <section id="contact" className="section-padding mx-auto max-w-7xl relative">
      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-neon/5 blur-[120px]" />

      <div className="text-center mb-16" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          Get In <span className="text-neon">Touch</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
        <p className="mt-6 text-text-gray max-w-2xl mx-auto">
          Have a project in mind or want to discuss opportunities? I'm currently open to new roles and freelance projects.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 items-start relative z-10">
        <div className="lg:col-span-2 space-y-8" data-aos="fade-right">
          <div className="glass p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group mb-6">
              <div className="h-12 w-12 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon group-hover:text-navy transition-all duration-300 shadow-[0_0_10px_rgba(0,229,255,0.1)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-sm text-text-gray mb-1">Email</p>
                <p className="text-white font-medium group-hover:text-cyan-neon transition-colors">{profile.email}</p>
              </div>
            </a>

            <a href={`tel:+91${profile.phone}`} className="flex items-center gap-4 group mb-6">
              <div className="h-12 w-12 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon group-hover:text-navy transition-all duration-300 shadow-[0_0_10px_rgba(0,229,255,0.1)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="text-sm text-text-gray mb-1">Phone</p>
                <p className="text-white font-medium group-hover:text-cyan-neon transition-colors">{profile.phoneDisplay}</p>
              </div>
            </a>

            <a href={profile.social?.linkedin?.url || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group mb-6">
              <div className="h-12 w-12 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon group-hover:text-navy transition-all duration-300 shadow-[0_0_10px_rgba(0,229,255,0.1)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                <FaLinkedinIn />
              </div>
              <div>
                <p className="text-sm text-text-gray mb-1">LinkedIn</p>
                <p className="text-white font-medium group-hover:text-cyan-neon transition-colors">{profile.name}</p>
              </div>
            </a>

            <a href={profile.social?.github?.url || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon group-hover:text-navy transition-all duration-300 shadow-[0_0_10px_rgba(0,229,255,0.1)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                <FaGithub />
              </div>
              <div>
                <p className="text-sm text-text-gray mb-1">GitHub</p>
                <p className="text-white font-medium group-hover:text-cyan-neon transition-colors">harshachar18-cell</p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-3" data-aos="fade-left">
          <form className="glass p-8 rounded-2xl flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-text-gray">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-gray/50 focus:outline-none focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-text-gray">Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full bg-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-gray/50 focus:outline-none focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon transition-all"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm font-semibold text-text-gray">Subject</label>
              <input 
                type="text" 
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
                className="w-full bg-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-gray/50 focus:outline-none focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-semibold text-text-gray">Message</label>
              <textarea 
                id="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Hello, I'd like to talk about..."
                className="w-full bg-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-gray/50 focus:outline-none focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="mt-4 flex items-center justify-center gap-2 w-full rounded-lg bg-cyan-neon px-8 py-4 font-bold text-navy shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,229,255,0.8)]"
            >
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
