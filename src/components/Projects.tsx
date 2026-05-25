import { projects } from '../data/portfolio'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

export function Projects() {
  return (
    <section id="projects" className="section-padding mx-auto max-w-7xl relative">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 translate-x-1/3 rounded-full bg-cyan-neon/5 blur-[120px]" />

      <div className="text-center mb-20" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          Featured <span className="text-neon">Projects</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
        <p className="mt-6 text-text-gray max-w-2xl mx-auto">
          A selection of my recent work showcasing full-stack capabilities, modern UI design, and complex integrations.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {projects.map((project, index) => (
          <article 
            key={project.id} 
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-navy/80 backdrop-blur-sm"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            {/* Project Image Placeholder (since we don't have actual images, we use a gradient placeholder that looks modern) */}
            <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-navy to-cyan-neon/20 border-b border-white/5">
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 backdrop-blur-sm">
                <a 
                  href={project.link !== '#' ? project.link : '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-12 w-12 rounded-full bg-cyan-neon flex items-center justify-center text-navy hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,229,255,0.6)]"
                  title="Live Demo"
                >
                  <FaExternalLinkAlt />
                </a>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-12 w-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all"
                  title="GitHub Source"
                >
                  <FaGithub size={20} />
                </a>
              </div>
              
              {/* Decorative Tech Icon in center of placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 group-hover:scale-125 transition-transform duration-500">
                💻
              </div>
            </div>

            <div className="p-6 relative">
              <span className="absolute top-0 right-6 -translate-y-1/2 rounded-full bg-navy border border-cyan-neon/30 px-3 py-1 text-xs font-bold text-cyan-neon shadow-[0_0_10px_rgba(0,229,255,0.2)]">
                {project.category}
              </span>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-neon transition-colors mt-2">
                {project.title}
              </h3>
              
              <p className="text-text-gray text-sm mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="text-[11px] font-semibold tracking-wider px-2 py-1 rounded bg-white/5 text-cyan-neon/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
