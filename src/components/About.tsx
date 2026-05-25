import { about } from '../data/portfolio'
import { FaGraduationCap, FaBriefcase, FaCode } from 'react-icons/fa'

export function About() {
  return (
    <section id="about" className="section-padding mx-auto max-w-7xl relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-neon/5 blur-[120px]" />

      <div className="text-center mb-16" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          About <span className="text-neon">Me</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center relative z-10">
        <div data-aos="fade-right" data-aos-delay="200">
          <div className="glass rounded-2xl p-8 border-l-4 border-l-cyan-neon relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <FaCode className="text-8xl text-cyan-neon" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-6">Who am I?</h3>
            <p className="text-lg leading-relaxed text-text-gray mb-6">
              {about.bio || "I am a passionate MERN Stack Developer with a strong focus on creating interactive, responsive, and user-friendly web applications. With a solid foundation in both front-end and back-end technologies, I strive to build scalable solutions that solve real-world problems."}
            </p>
            <p className="text-lg leading-relaxed text-text-gray">
              My journey in tech is driven by a constant curiosity and a desire to learn new tools and frameworks. When I'm not coding, I'm exploring modern design trends and performance optimization techniques.
            </p>
          </div>
        </div>

        <div className="space-y-6" data-aos="fade-left" data-aos-delay="400">
          <div className="glass p-6 rounded-2xl flex items-start gap-6 hover:-translate-y-2 transition-transform duration-300">
            <div className="h-14 w-14 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon text-2xl shadow-[0_0_15px_rgba(0,229,255,0.2)] shrink-0">
              <FaBriefcase />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Experience</h4>
              <p className="text-text-gray">Building full-stack applications with React, Node.js, and MongoDB. Focusing on clean code and robust architecture.</p>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl flex items-start gap-6 hover:-translate-y-2 transition-transform duration-300">
            <div className="h-14 w-14 rounded-full bg-navy border border-cyan-neon/30 flex items-center justify-center text-cyan-neon text-2xl shadow-[0_0_15px_rgba(0,229,255,0.2)] shrink-0">
              <FaGraduationCap />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Education</h4>
              <p className="text-text-gray">Continuous learner, always staying updated with the latest web technologies and best practices in software engineering.</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4">
            {about.highlights?.map((item, i) => (
              <div key={i} className="text-center p-4 border border-cyan-neon/20 rounded-xl bg-navy/50 backdrop-blur-sm">
                <p className="text-3xl font-bold text-cyan-neon drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]">{item.value}</p>
                <p className="text-xs uppercase tracking-wider text-text-gray mt-2">{item.label}</p>
              </div>
            )) || (
              <>
                <div className="text-center p-4 border border-cyan-neon/20 rounded-xl bg-navy/50 backdrop-blur-sm">
                  <p className="text-3xl font-bold text-cyan-neon drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]">10+</p>
                  <p className="text-xs uppercase tracking-wider text-text-gray mt-2">Projects</p>
                </div>
                <div className="text-center p-4 border border-cyan-neon/20 rounded-xl bg-navy/50 backdrop-blur-sm">
                  <p className="text-3xl font-bold text-cyan-neon drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]">4+</p>
                  <p className="text-xs uppercase tracking-wider text-text-gray mt-2">Tech Stacks</p>
                </div>
                <div className="text-center p-4 border border-cyan-neon/20 rounded-xl bg-navy/50 backdrop-blur-sm">
                  <p className="text-3xl font-bold text-cyan-neon drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]">100%</p>
                  <p className="text-xs uppercase tracking-wider text-text-gray mt-2">Commitment</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
