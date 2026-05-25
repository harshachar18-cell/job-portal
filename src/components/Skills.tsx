import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub 
} from 'react-icons/fa'
import { SiMongodb, SiExpress } from 'react-icons/si'

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26", level: 90 },
      { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6", level: 85 },
      { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E", level: 85 },
      { name: "React.js", icon: <FaReact />, color: "#61DAFB", level: 80 },
    ]
  },
  {
    title: "Backend Development & Tools",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#339933", level: 80 },
      { name: "Express.js", icon: <SiExpress />, color: "#ffffff", level: 85 },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", level: 75 },
      { name: "GitHub", icon: <FaGithub />, color: "#ffffff", level: 90 },
    ]
  }
]

export function Skills() {
  return (
    <section id="skills" className="section-padding mx-auto max-w-7xl relative">
      <div className="text-center mb-20" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          My <span className="text-neon">Skills</span>
        </h2>
        <div className="mt-4 h-1 w-24 bg-cyan-neon mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
        <p className="mt-6 text-text-gray max-w-2xl mx-auto">
          A comprehensive overview of my technical expertise, focusing on the modern web stack.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {skillCategories.map((category, idx) => (
          <div key={category.title} data-aos={idx === 0 ? "fade-right" : "fade-left"} data-aos-delay={idx * 200}>
            <h3 className="text-2xl font-bold text-white mb-8 border-l-4 border-cyan-neon pl-4">
              {category.title}
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {category.skills.map((skill) => (
                <div 
                  key={skill.name} 
                  className="glass flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-neon hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] group cursor-default"
                >
                  <div 
                    className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110" 
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </div>
                  <span className="text-sm font-semibold text-text-gray group-hover:text-white transition-colors">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Progress Bars */}
            <div className="space-y-6">
              {category.skills.slice(0, 4).map((skill, i) => (
                <div key={`${skill.name}-progress`}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-white">{skill.name}</span>
                    <span className="text-sm font-bold text-cyan-neon">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-navy/50 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-cyan-neon shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                      style={{ width: '0%' }}
                      data-aos="fade-right"
                      data-aos-delay={i * 100}
                      data-aos-duration="1000"
                      ref={(el) => {
                        if (el && !el.style.width || el?.style.width === '0%') {
                          setTimeout(() => {
                            if (el) el.style.width = `${skill.level}%`;
                          }, 500);
                        }
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
