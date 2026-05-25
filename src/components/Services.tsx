import { FaCode, FaServer, FaMobileAlt, FaDatabase } from 'react-icons/fa'

const services = [
  {
    title: "Frontend Development",
    description: "Building responsive, pixel-perfect, and highly interactive user interfaces using React, Tailwind CSS, and Framer Motion. Ensuring seamless experiences across all devices.",
    icon: <FaCode />,
    delay: 0
  },
  {
    title: "Backend Development",
    description: "Designing robust and scalable server-side architectures, RESTful APIs, and microservices using Node.js and Express.js to power modern web applications.",
    icon: <FaServer />,
    delay: 150
  },
  {
    title: "Database Design",
    description: "Structuring and optimizing NoSQL and SQL databases like MongoDB and PostgreSQL for high performance, data integrity, and complex queries.",
    icon: <FaDatabase />,
    delay: 300
  },
  {
    title: "Full-Stack Solutions",
    description: "Delivering end-to-end web solutions from concept to deployment. Integrating front-end aesthetics with powerful back-end functionality.",
    icon: <FaMobileAlt />,
    delay: 450
  }
]

export function Services() {
  return (
    <section id="services" className="section-padding mx-auto max-w-7xl relative">
      <div className="text-center mb-20" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          My <span className="text-neon">Services</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
        <p className="mt-6 text-text-gray max-w-2xl mx-auto">
          What I bring to the table. Specialized services designed to help your business grow and succeed in the digital world.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div 
            key={service.title} 
            className="glass rounded-2xl p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 hover:border-cyan-neon"
            data-aos="fade-up"
            data-aos-delay={service.delay}
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-neon/0 to-cyan-neon/0 group-hover:from-cyan-neon/10 group-hover:to-transparent transition-all duration-500"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon text-3xl shadow-[0_0_15px_rgba(0,229,255,0.2)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(0,229,255,0.6)] transition-all duration-300">
                {service.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-neon transition-colors">{service.title}</h3>
                <p className="text-text-gray leading-relaxed group-hover:text-white/90 transition-colors">
                  {service.description}
                </p>
              </div>
            </div>
            
            {/* Decorative Corner */}
            <div className="absolute -bottom-10 -right-10 text-cyan-neon/5 text-9xl group-hover:scale-110 group-hover:text-cyan-neon/10 transition-all duration-500 pointer-events-none">
              {service.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
