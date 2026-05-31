import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center pt-20" id="home">
      <div className="section-padding relative mx-auto w-full max-w-7xl">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
          
          {/* Text Content */}
          <div className="flex-1 w-full relative z-10 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Hi, I'm <span className="text-neon">{profile.name}</span>
              </h1>
              
              <div className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-text-gray h-[40px] md:h-[60px]">
                <TypeAnimation
                  sequence={[
                    'Frontend Developer',
                    2000,
                    'MERN Full Stack Developer',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-text-white"
                />
              </div>

              <p className="mt-6 max-w-2xl text-base md:text-lg text-text-gray/80 mx-auto lg:mx-0">
                {profile.tagline || "I build pixel-perfect, engaging, and accessible digital experiences. Passionate about bringing futuristic UI designs to life through clean code."}
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <a
                  href="#contact"
                  className="rounded-lg bg-cyan-neon px-8 py-3.5 font-bold text-navy shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,229,255,0.9)]"
                >
                  Hire Me
                </a>
                <a
                  href="./resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Hareesh_S_B_Resume.pdf"
                  className="rounded-lg border-neon bg-transparent px-8 py-3.5 font-bold text-cyan-neon backdrop-blur-md bg-neon-hover"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>
          </div>

          {/* Graphic/Profile Image Side */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <motion.div 
                className="hexagon-frame"
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <div className="hexagon-inner">
                  <img src="./profile.jpg" alt="Hareesh S B" className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
              </motion.div>
              
              {/* Decorative Floating Elements */}
              <motion.div 
                className="absolute -top-10 -right-10 w-20 h-20 border border-cyan-neon/30 rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
              <motion.div 
                className="absolute -bottom-8 -left-8 w-12 h-12 bg-cyan-neon/20 rounded-full blur-xl"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
