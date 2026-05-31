export const profile = {
  name: 'Hareesh S B',
  title: 'Frontend & MERN Full Stack Developer',
  headline: 'Frontend & MERN Full Stack Developer · Python & ML',
  tagline:
    'I deliver production-ready web applications and intelligent systems — combining MERN stack, Python, machine learning, and SQL to solve real business problems.',
  email: 'harshachar18@gmail.com',
  phone: '7760132421',
  phoneDisplay: '+91 77601 32421',
  location: 'India',
  availability: 'Open to Hire — Full-Time · Internship · Remote',
  resumeSubject: 'Job Opportunity — Hareesh S B',
  social: {
    github: { label: 'GitHub', url: 'https://github.com/harshachar18-cell' },
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/hareesh-s-b-5a5b52308' },
  },
}

export const stats = [
  { value: '2+', label: 'Major Projects' },
  { value: 'MERN', label: 'Primary Stack' },
  { value: 'ML', label: 'AI / ML Experience' },
  { value: '100%', label: 'Dedicated' },
]

export const valueProps = [
  {
    title: 'Full-Stack Ready',
    description:
      'Comfortable across frontend (HTML, CSS, JavaScript, React), backend (Node.js, Python), and databases (SQL) — ready to contribute from day one.',
    icon: 'stack',
  },
  {
    title: 'Problem Solver',
    description:
      'Turns requirements into working software with clean code, logical structure, and user-focused design.',
    icon: 'solve',
  },
  {
    title: 'Team Player',
    description:
      'Clear communicator, quick learner, and motivated to grow with your engineering team.',
    icon: 'team',
  },
]

export const about = {
  bio: `Frontend & MERN Full Stack Developer with strong foundations in Core Java, Python, and SQL. I build end-to-end applications — from responsive web interfaces to ML-backed backends — and have delivered two complete projects spanning social impact (charity donations) and health technology (food edibility detection).`,
  strengths: [
    'MERN stack development (MongoDB, Express, React, Node.js)',
    'Python & Machine Learning integration',
    'Responsive UI with HTML5, CSS3, and JavaScript',
    'SQL database design and queries',
    'Git, GitHub, and collaborative workflows',
  ],
  highlights: [
    { label: 'Stack', value: 'MERN' },
    { label: 'Projects', value: '2+' },
    { label: 'Domain', value: 'Web + ML' },
  ],
}

export const education = {
  degree: 'B.E. in Computer Science and Engineering',
  institution: 'Government Engineering College, Mosalehosahalli, Hassan',
  period: '2022 - 2026',
  note: 'Solid foundation in computer science principles and software engineering.',
}

export const skills = [
  {
    category: 'Languages',
    subtitle: 'Core programming',
    items: ['Core Java', 'Python'],
    accent: 'from-indigo-500/20 to-cyan-500/5',
    icon: 'languages' as const,
  },
  {
    category: 'Web Technologies',
    subtitle: 'Frontend & backend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js'],
    accent: 'from-cyan-500/20 to-teal-500/5',
    icon: 'web' as const,
  },
  {
    category: 'Databases',
    subtitle: 'Data management',
    items: ['SQL'],
    accent: 'from-emerald-500/15 to-cyan-500/5',
    icon: 'database' as const,
  },
]

export const softSkills = [
  'Communication',
  'Problem Solving',
  'Quick Learner',
  'Attention to Detail',
  'Time Management',
  'Adaptability',
]

export const mernStack = ['MongoDB', 'Express.js', 'React.js', 'Node.js']

export const projects = [
  {
    id: 'charity-donation',
    title: 'Charity Donation System',
    shortTitle: 'Charity',
    category: 'Social Impact · FinTech',
    description:
      'End-to-end donation platform connecting donors with charitable causes, designed for clarity, trust, and ease of use.',
    outcomes: [
      'ML-powered backend for smarter donation insights and data-driven decisions',
      'Responsive frontend built with HTML, CSS, and JavaScript for broad accessibility',
      'Python integration for scalable server-side logic',
    ],
    tags: ['Python', 'Machine Learning', 'HTML5', 'CSS3', 'JavaScript'],
    link: '#',
    github: 'https://github.com/harshachar18-cell',
    featured: true,
    icon: 'charity' as const,
    accent: 'from-indigo-500/15 via-cyan-500/8 to-blue-600/5',
  },
  {
    id: 'edibility-detection',
    title: 'Smart Identification & Edibility Detection',
    shortTitle: 'Edibility',
    category: 'Health Tech · Computer Vision',
    description:
      'AI-driven system that identifies fruits and vegetables, assesses edibility, and recommends safe consumption — supporting healthier lifestyle choices.',
    outcomes: [
      'Computer vision for accurate fruit and vegetable identification',
      'Edibility detection to flag unsafe or spoiled produce',
      'Personalized consumption advice for healthier dietary decisions',
    ],
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'Health Tech'],
    link: '#',
    github: 'https://github.com/harshachar18-cell',
    featured: true,
    icon: 'health' as const,
    accent: 'from-emerald-500/15 via-cyan-500/8 to-teal-600/5',
  },
  {
    id: 'snappy-chat',
    title: 'Snappy - Chat Application',
    shortTitle: 'Snappy',
    category: 'Communication · Full Stack',
    description:
      'A real-time chat application built using the MERN stack. Features instant messaging, user authentication, and seamless real-time updates.',
    outcomes: [
      'Real-time bi-directional communication using WebSockets (Socket.io)',
      'Secure user authentication and authorization',
      'Responsive and modern chat interface using React',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    link: '#',
    github: 'https://github.com/harshachar18-cell',
    featured: true,
    icon: 'chat' as const,
    accent: 'from-cyan-500/15 via-blue-500/8 to-indigo-600/5',
  },
  {
    id: 'job-portal',
    title: 'Job Portal Application',
    shortTitle: 'Job Portal',
    category: 'Employment · Full Stack',
    description:
      'A comprehensive job portal platform connecting job seekers with employers, featuring advanced job search, application tracking, and user profiles.',
    outcomes: [
      'Built a robust RESTful API using Node.js and Express for scalable job data management',
      'Implemented secure user authentication with role-based access for recruiters and candidates',
      'Created a responsive, interactive frontend using React and modern CSS frameworks',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    link: '#',
    github: 'https://github.com/harshachar18-cell',
    featured: true,
    icon: 'briefcase' as const,
    accent: 'from-blue-500/15 via-cyan-500/8 to-purple-600/5',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
