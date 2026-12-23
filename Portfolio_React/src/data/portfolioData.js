export const PERSONAL = {
  fullName: 'UDAY SINGH',
  shortName: 'Uday Singh',
  brandMark: 'UDAY SINGH.',
  role: 'Full Stack Developer (MERN) · Software Engineer',
  headlineTop: 'FULL STACK DEVELOPER (MERN)',
  headlineSub: 'SOFTWARE ENGINEER',
  availability: 'Available from January 2027',
  availabilityShort: 'Available Jan 2027',
  phone: '+91 8868081000',
  phoneHref: 'tel:+918868081000',
  email: 'udccnt@gmail.com',
  emailHref: 'mailto:udccnt@gmail.com',
  location: 'Moradabad, Uttar Pradesh, India',
  relocateNote: 'Open to Relocate & Remote',
  portfolioUrl: 'https://ud-portfolio-sigma.vercel.app',
  portfolioLabel: 'ud-portfolio-sigma.vercel.app',
  linkedinUrl: 'https://www.linkedin.com/in/uday-singh-dev/',
  linkedinLabel: 'linkedin.com/in/uday-singh-dev',
  githubUrl: 'https://github.com/udsingh2024',
  githubLabel: 'github.com/udsingh2024',
  leetcodeUrl: 'https://leetcode.com/u/udsingh/',
  leetcodeLabel: 'leetcode.com/u/udsingh',
  summary:
    'Final-year B.Tech Computer Science student (graduating 2027) and MERN full-stack developer with two live, deployed products: a multi-role service marketplace with Razorpay escrow and real-time chat, and a TypeScript e-commerce platform with automated tests, Docker and CI/CD. 1st place at Ideathon 2026, 3 national-level hackathons and an IBM SkillsBuild virtual internship. Seeking Software Engineer / Full Stack Developer internships and full-time roles; available from January 2027.',
};

export const HERO_STATS = [
  { value: '2', label: 'Live Products' },
  { value: '6', label: 'Projects Built' },
  { value: '1st', label: 'Ideathon 2026' },
  { value: '3', label: 'Hackathons' },
];

export const CORE_STRENGTHS = [
  { name: 'Full-Stack Architecture', desc: 'MERN, TypeScript & REST APIs', icon: 'ri-stack-line', color: 'from-blue-500/20 to-indigo-500/20' },
  { name: 'Payments & Real-Time', desc: 'Razorpay Escrow, Socket.IO & Redis', icon: 'ri-flashlight-line', color: 'from-purple-500/20 to-pink-500/20' },
  { name: 'Testing & DevOps', desc: 'Vitest, Playwright, Docker & CI/CD', icon: 'ri-shield-check-line', color: 'from-emerald-500/20 to-teal-500/20' },
  { name: 'Problem Solving & DSA', desc: 'Active LeetCode Practice in Java', icon: 'ri-code-box-line', color: 'from-amber-500/20 to-orange-500/20' },
  { name: 'Leadership & Delivery', desc: 'Tech Event Coordinator, Hi-Tech 2026', icon: 'ri-team-line', color: 'from-red-500/20 to-rose-500/20' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: 'ri-code-s-slash-line',
    desc: 'Core programming languages used for full-stack development, DSA, and scripting.',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'Python', 'C', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: 'ri-layout-masonry-line',
    desc: 'Modern, responsive, and high-performance user interfaces with smooth motion.',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'shadcn/ui', 'GSAP', 'Responsive Design'],
  },
  {
    title: 'Backend',
    icon: 'ri-server-line',
    desc: 'Secure, scalable server-side architectures, real-time systems, and payment flows.',
    skills: ['Node.js', 'Express.js', 'REST API Design', 'Socket.IO', 'JWT Auth', 'Role-Based Access Control', 'Razorpay Payments'],
  },
  {
    title: 'Database',
    icon: 'ri-database-2-line',
    desc: 'Relational and NoSQL data modeling, caching, and schema design.',
    skills: ['MongoDB', 'Mongoose ODM', 'Redis', 'MySQL', 'NoSQL Schema Design'],
  },
  {
    title: 'Testing, DevOps & Tools',
    icon: 'ri-tools-line',
    desc: 'Automated testing, containerization, CI/CD pipelines, and developer tooling.',
    skills: ['Git', 'GitHub', 'GitHub Actions (CI/CD)', 'Docker', 'Vercel', 'Vitest', 'Supertest', 'Playwright', 'Postman', 'VS Code'],
  },
  {
    title: 'CS Fundamentals',
    icon: 'ri-cpu-line',
    desc: 'Strong computer science foundations required for scalable software engineering.',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'MVC', 'Agile'],
  },
];

export const PROJECTS = [
  {
    title: 'XpertAdviceHub',
    subtitle: 'Role-Based Service Marketplace',
    type: 'Final Year Project',
    year: '2025 – Present',
    badge: 'Live Deployed',
    isLive: true,
    category: ['All', 'Live Deployed', 'Full Stack'],
    stack: ['MERN Stack', 'JWT Auth', 'Razorpay Escrow', 'Socket.IO', 'Redis', 'REST APIs'],
    highlights: [
      'Architected a multi-role MERN app (Customer, Expert, Admin, Super Admin dashboards) with JWT role authentication and protected API routes.',
      'Built lead bidding with Lead Coins, Razorpay escrow with milestone-based release and a reconciled transaction ledger.',
      'Added real-time chat between customers and experts with Socket.IO and Redis.',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    accent: 'from-blue-600/20 via-indigo-600/5 to-transparent',
    borderHover: 'hover:border-blue-500/40',
  },
  {
    title: 'ShopSphere',
    subtitle: 'Real-Time E-Commerce Platform',
    type: 'IBM Internship Project',
    year: '2026',
    badge: 'Live Deployed',
    isLive: true,
    category: ['All', 'Live Deployed', 'Full Stack'],
    stack: ['React 19', 'TypeScript', 'Express', 'MongoDB', 'Socket.IO', 'Razorpay', 'Docker', 'GitHub Actions', 'Vitest', 'Playwright'],
    highlights: [
      'Built a React 19 + TypeScript, Express and MongoDB store with Socket.IO real-time cart sync and live stock updates.',
      'Integrated Razorpay checkout with HMAC signature validation, product search and an admin analytics dashboard.',
      'Tested with Vitest, Supertest and Playwright; containerized with Docker and automated CI with GitHub Actions.',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    accent: 'from-purple-600/20 via-violet-600/5 to-transparent',
    borderHover: 'hover:border-purple-500/40',
  },
  {
    title: 'EcoIntellect',
    subtitle: 'Smart Waste Management System',
    type: 'Team Project · Hackathon 4.0 (SRMS)',
    year: '2026',
    badge: 'Hackathon Build',
    isLive: false,
    category: ['All', 'Full Stack'],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Python', 'REST API'],
    highlights: [
      'Built a React.js image-upload interface and a Node.js REST API that returns waste categories and disposal recommendations.',
      'Developed during the 36-hour Hackathon 4.0 at SRMS CET (Apr 2026).',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    accent: 'from-emerald-600/20 via-teal-600/5 to-transparent',
    borderHover: 'hover:border-emerald-500/40',
  },
  {
    title: 'Virtual Assistant Web App',
    subtitle: 'Voice & Text AI Assistant',
    type: 'Personal Project',
    year: '2026',
    badge: 'AI Integration',
    isLive: false,
    category: ['All', 'Full Stack'],
    stack: ['MERN Stack', 'Gemini API', 'Web Speech API', 'JWT Auth', 'Cloudinary'],
    highlights: [
      'Built a voice-and-text assistant web app with the Web Speech API for voice input and the Gemini API for replies.',
      'Implemented JWT authentication, MongoDB persistence and Cloudinary media handling.',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    accent: 'from-amber-600/20 via-orange-600/5 to-transparent',
    borderHover: 'hover:border-amber-500/40',
  },
  {
    title: 'Animated Portfolio Website',
    subtitle: 'Personal Engineering Portfolio',
    type: 'Personal Project',
    year: '2026',
    badge: 'Lighthouse 90+',
    isLive: true,
    category: ['All', 'Live Deployed', 'Frontend'],
    stack: ['React.js', 'GSAP', 'Tailwind CSS', 'Vite'],
    highlights: [
      'Built an animation-rich portfolio with GSAP scroll-triggered animations and Tailwind CSS.',
      'Achieved Lighthouse performance 90+ via lazy loading, code splitting and optimized assets.',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    liveUrl: 'https://ud-portfolio-sigma.vercel.app',
    accent: 'from-cyan-600/20 via-blue-600/5 to-transparent',
    borderHover: 'hover:border-cyan-500/40',
  },
  {
    title: 'YouTube Clone',
    subtitle: 'Video Platform Frontend',
    type: 'Personal Project',
    year: '2026',
    badge: 'Frontend UI',
    isLive: false,
    category: ['All', 'Frontend'],
    stack: ['Next.js', 'TypeScript', 'shadcn/ui', 'Tailwind CSS'],
    highlights: [
      'Built a YouTube-style video platform frontend with Next.js, TypeScript and shadcn/ui.',
      'Structured reusable components using mock data for videos and channels.',
    ],
    githubUrl: 'https://github.com/udsingh2024',
    accent: 'from-rose-600/20 via-red-600/5 to-transparent',
    borderHover: 'hover:border-rose-500/40',
  },
];

export const EXPERIENCE = [
  {
    role: 'Virtual Intern — Web, Mobile Development & Marketing',
    org: 'IBM SkillsBuild (via IBMMOOC / FSP)',
    period: 'Jun – Aug 2026',
    mode: 'Remote',
    icon: 'ri-briefcase-4-line',
    color: 'from-blue-500 to-indigo-500',
    bullets: [
      'Built ShopSphere (MERN + TypeScript e-commerce platform) as the internship project, covering full-cycle web development from design to deployment.',
      'Completed the IBM-certified program (PBELWMM321IN) in web and mobile development and digital marketing; validated on IBM SkillsNetwork.',
    ],
  },
  {
    role: 'Tech Event Coordinator — Hi-Tech 2026',
    org: 'MIT Moradabad',
    period: '2026',
    mode: 'Leadership',
    icon: 'ri-group-line',
    color: 'from-purple-500 to-pink-500',
    bullets: [
      'Coordinated logistics and technical operations for the college tech fest, managing cross-functional teams and vendor relationships.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Computer Science Engineering',
    institution: 'MIT Moradabad — Dr. APJ Abdul Kalam Technical University',
    period: '2023 – 2027',
    scores: [
      '1st Year: 74.44%',
      '2nd Year: 76.35%',
      '3rd Year: 78.41%',
    ],
  },
  {
    degree: 'Higher Secondary (CBSE)',
    institution: 'SVM Sambhal',
    period: '2022',
    scores: ['Percentage: 84%'],
  },
  {
    degree: 'Secondary (CBSE)',
    institution: 'SVM Sambhal',
    period: '2020',
    scores: ['Percentage: 82%'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: '1st Place — Ideathon 2026',
    org: 'MIT Moradabad',
    detail: 'Smart Traffic Innovation.',
    icon: 'ri-trophy-line',
    badge: 'WINNER',
    accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    title: '3 National-Level Hackathons',
    org: 'SRMS CET · Shivalik Univ. · IPEC',
    detail: 'Hackathon 4.0 (Apr 2026, 36-hr; built EcoIntellect) · HackNation 2.0 (Oct 2026, 30-hr, national) · Hyperspace Innovation Hackathon (Feb 2026).',
    icon: 'ri-code-s-slash-line',
    badge: 'HACKATHONS',
    accent: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    title: 'NPTEL Machine Learning & NASSCOM EDA',
    org: 'IIT Madras · FutureSkills Prime',
    detail: 'NPTEL Machine Learning (IIT Madras): 80% (Elite) · NASSCOM FutureSkills Prime — Exploratory Data Analysis: Gold, 87%.',
    icon: 'ri-award-line',
    badge: 'CERTIFIED',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    title: 'Cisco Networking Academy',
    org: 'JavaScript Essentials 2 (2024)',
    detail: 'OOP, async programming, and algorithmic thinking.',
    icon: 'ri-shield-star-line',
    badge: 'CERTIFICATE',
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    title: 'DSA — Active LeetCode Profile',
    org: 'leetcode.com/u/udsingh',
    detail: 'Java problems across arrays, strings, hashmaps and linked lists.',
    icon: 'ri-terminal-box-line',
    badge: 'DSA / JAVA',
    accent: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    title: '2nd Place (Silver) — Basketball (Men)',
    org: 'AKTU Sports Fest 2026–27',
    detail: 'Zonal Level, Dr. A.P.J. Abdul Kalam Sports Fest (SRMS CET, Bareilly).',
    icon: 'ri-medal-line',
    badge: 'SPORTS',
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  },
];

export const RAW_ATS_RESUME = `UDAY SINGH
Full Stack Developer (MERN) · Software Engineer
${PERSONAL.phone} · ${PERSONAL.email} · ${PERSONAL.location} · ${PERSONAL.availability}
${PERSONAL.linkedinLabel} · ${PERSONAL.githubLabel} · ${PERSONAL.leetcodeLabel} · ${PERSONAL.portfolioLabel}

PROFESSIONAL SUMMARY
${PERSONAL.summary}

TECHNICAL SKILLS
- Languages: JavaScript (ES6+), TypeScript, Java, Python, C, SQL
- Frontend: React.js, Next.js, HTML5, CSS3, Tailwind CSS, shadcn/ui, GSAP, Responsive Design
- Backend: Node.js, Express.js, REST API Design, Socket.IO, JWT Auth, Role-Based Access Control, Razorpay Payments
- Database: MongoDB, Mongoose ODM, Redis, MySQL, NoSQL Schema Design
- Testing, DevOps & Tools: Git, GitHub, GitHub Actions (CI/CD), Docker, Vercel, Vitest, Supertest, Playwright, Postman, VS Code
- CS Fundamentals: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, MVC, Agile

PROJECTS
1. XpertAdviceHub — Role-Based Service Marketplace (Final Year Project, 2025 – Present | MERN Stack)
   - Architected a multi-role MERN app (Customer, Expert, Admin, Super Admin dashboards) with JWT role authentication and protected API routes.
   - Built lead bidding with Lead Coins, Razorpay escrow with milestone-based release and a reconciled transaction ledger.
   - Added real-time chat between customers and experts with Socket.IO and Redis.

2. ShopSphere — Real-Time E-Commerce Platform (IBM Internship Project, 2026 | MERN + TypeScript)
   - Built a React 19 + TypeScript, Express and MongoDB store with Socket.IO real-time cart sync and live stock updates.
   - Integrated Razorpay checkout with HMAC signature validation, product search and an admin analytics dashboard.
   - Tested with Vitest, Supertest and Playwright; containerized with Docker and automated CI with GitHub Actions.

3. EcoIntellect — Smart Waste Management System (Team Project, Hackathon 4.0 (SRMS), 2026 | MERN + Python)
   - Built a React.js image-upload interface and a Node.js REST API that returns waste categories and disposal recommendations.

4. Virtual Assistant Web App (Personal Project, 2026 | MERN + Gemini API)
   - Built a voice-and-text assistant web app with the Web Speech API for voice input and the Gemini API for replies, plus JWT auth, MongoDB and Cloudinary.

5. Animated Portfolio Website (Personal Project, 2026 | React.js + GSAP + Tailwind)
   - Built an animation-rich portfolio with GSAP scroll-triggered animations and Tailwind CSS; Lighthouse performance 90+ via lazy loading, code splitting and optimized assets.

6. YouTube Clone (Personal Project, 2026 | Next.js + TypeScript)
   - Built a YouTube-style video platform frontend with Next.js, TypeScript and shadcn/ui, using mock data for videos and channels.

EXPERIENCE
- Virtual Intern — Web, Mobile Development & Marketing | IBM SkillsBuild (via IBMMOOC / FSP) | Jun – Aug 2026 | Remote
  * Built ShopSphere (MERN + TypeScript e-commerce platform) as the internship project, covering full-cycle web development from design to deployment.
  * Completed the IBM-certified program (PBELWMM321IN) in web and mobile development and digital marketing; validated on IBM SkillsNetwork.
- Tech Event Coordinator — Hi-Tech 2026 | MIT Moradabad | 2026 | Leadership
  * Coordinated logistics and technical operations for the college tech fest, managing cross-functional teams and vendor relationships.

EDUCATION
- B.Tech, Computer Science Engineering | MIT Moradabad — Dr. APJ Abdul Kalam Technical University (2023 – 2027)
  Percentage: 74.44% (1st Year) · 76.35% (2nd Year) · 78.41% (3rd Year)
- Higher Secondary (CBSE) | SVM Sambhal · 84% (2022)
- Secondary (CBSE) | SVM Sambhal · 82% (2020)

ACHIEVEMENTS & CERTIFICATIONS
- 1st Place — Ideathon 2026 (MIT Moradabad): Smart Traffic Innovation.
- Hackathons: Hackathon 4.0 (SRMS CET, Apr 2026, 36-hour; built EcoIntellect) · HackNation 2.0 (Shivalik University, Oct 2026, 30-hour, national) · Hyperspace Innovation Hackathon (IPEC, Feb 2026).
- NPTEL Machine Learning (IIT Madras): 80% (Elite) · NASSCOM FutureSkills Prime — Exploratory Data Analysis: Gold, 87%.
- Cisco Networking Academy — JavaScript Essentials 2 (2024): OOP, async programming, algorithmic thinking.
- DSA: active LeetCode profile — Java problems across arrays, strings, hashmaps and linked lists.
- 2nd Place (Silver) — Basketball (Men), Dr. A.P.J. Abdul Kalam Sports Fest 2026–27, Zonal Level (SRMS CET, Bareilly).`;

