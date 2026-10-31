import { experience } from '../data/portfolio'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

export function Experience() {
  return (
    <section id="experience" className="section-padding mx-auto max-w-5xl relative">
      <div className="text-center mb-16" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="text-neon">Experience</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cyan-neon/50 before:to-transparent">
        {experience.map((job, idx) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group" data-aos="fade-up" data-aos-delay={idx * 100}>
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-cyan-neon bg-navy text-cyan-neon shadow-[0_0_10px_rgba(0,229,255,0.5)] shrink-0 ml-0 md:ml-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <FaBriefcase size={16} />
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl hover:border-cyan-neon hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
              <div className="text-neon font-medium mb-4">{job.company}</div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-text-gray mb-4">
                <span className="flex items-center gap-1.5"><FaCalendarAlt /> {job.period}</span>
                <span className="hidden sm:block text-white/20">•</span>
                <span className="flex items-center gap-1.5"><FaMapMarkerAlt /> {job.location}</span>
              </div>
              
              <ul className="space-y-2 text-sm text-text-gray">
                {job.highlights.map((item, i) => (
                  <li key={i} className="flex gap-2 text-left">
                    <span className="text-neon mt-1">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
