export const PERSONAL_INFO = {
  name: 'Sadamani S',
  title: 'Full Stack Developer',
  tagline:
    'Building scalable full-stack web applications, RESTful APIs, and cloud-deployed systems.',
  summary:
    'Full Stack Developer transitioning into software engineering with hands-on industry internship experience at Remitbee building production-grade web applications, RESTful APIs, and relational/NoSQL databases. Combines full-stack problem-solving with disciplined technical operations and system support experience.',
  email: 'sadamanism97@gmail.com',
  phone: '+91 8760154772',
  github: 'https://github.com/sadamani97',
  linkedin: 'https://www.linkedin.com/in/sadamani-s-8b3067364',
  portfolio: 'https://portfolio-sadamanis-projects.vercel.app/',
  profileImage: '/profile.jpg',
  avatarSourceImage: '/avatar-source.jpg',
};

export const EXPERIENCE = [
  {
    id: 'remitbee',
    role: 'Full Stack Developer Intern',
    company: 'Remitbee',
    period: 'Feb 2026 – Sep 2026',
    location: 'Chennai, India',
    highlights: [
      'Built Rate Monitor & Stock Flow Inventory Management apps with React.js, Next.js, Node.js, Express.js, TypeScript, MySQL, Sequelize ORM, MongoDB, Docker, Kubernetes, and Jenkins.',
      'Engineered scalable RESTful APIs validated with Postman and deployed containerized CI/CD workflows.',
    ],
  },
  {
    id: 'arasan',
    role: 'System Assistant',
    company: 'Arasan Chip Technology Pvt Ltd',
    period: '2019 – 2021',
    location: 'India',
    highlights: [
      'Hardware and software troubleshooting, OS configuration, and preventive maintenance for uninterrupted workstation operations.',
    ],
  },
  {
    id: 'ttpp',
    role: 'Technical Assistant',
    company: 'Thoothukudi Thermal Power Station',
    period: '2016 – 2019',
    location: 'Thoothukudi, India',
    highlights: [
      'Precision meter and protective relay calibration, testing, and industrial electrical maintenance in the boiler division.',
    ],
  },
  {
    id: 'nokia',
    role: 'Operator',
    company: 'Nokia Solutions and Networks',
    period: '2015 – 2016',
    location: 'India',
    highlights: [
      'Precision telecommunications assembly equipment operation and strict quality compliance.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Diploma in Electrical and Electronics Engineering',
  institution: 'Government Polytechnic College, Thoothukudi',
  period: '2012 – 2015',
};

export const CERTIFICATIONS = [
  'Full Stack JavaScript Certification – LinkedIn',
  'React.js Certification – Scaler',
  'Node.js Certification – Scaler',
  'TCS iON Career Edge',
  'ChatGPT for Everyone (GUVI)',
];

export const TECH_STACK = [
  {
    id: 'frontend',
    category: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'RESTful APIs',
      'MVC Architecture',
      'JWT Authentication',
      'RBAC',
    ],
  },
  {
    id: 'databases',
    category: 'Databases & ORM',
    items: [
      'MySQL',
      'SQL',
      'MongoDB',
      'Sequelize ORM',
      'Relational Schema Design',
    ],
  },
  {
    id: 'devops',
    category: 'DevOps & Deployment',
    items: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'CI/CD Pipelines',
      'TiDB Cloud',
      'Vercel',
    ],
  },
  {
    id: 'ai',
    category: 'AI Tools',
    items: [
      'ChatGPT',
      'Claude Code',
      'Prompt Engineering',
      'Gemini AI',
      'Cursor',
      'Antigravity',
      'Codex',
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Additional',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Python',
      'Power BI',
      'Microsoft Excel',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'stock-flow',
    number: '01',
    title: 'Stock Flow — Inventory Management System',
    badge: 'Remitbee • Production',
    sceneType: 'warehouse',
    description:
      'End-to-end procurement, inventory storage, sales orders, invoices, and low-stock alerts deployed on TiDB Cloud. Built modular Next.js & TypeScript pages backed by type-safe Express.js services and relational MySQL.',
    stack: [
      'Next.js',
      'TypeScript',
      'Express.js',
      'Node.js',
      'MySQL',
      'RESTful APIs',
      'TiDB Cloud',
    ],
    liveUrl:
      'https://inventory-management-frontend-git-fedpb-008-sadamanis-projects.vercel.app/',
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'rate-monitor',
    number: '02',
    title: 'Rate Monitor Application',
    badge: 'Remitbee • Real-Time',
    sceneType: 'currencyWave',
    description:
      'Real-time exchange and rate fluctuation tracker with backend aggregation APIs in Node.js, Express.js, and TypeScript with MySQL persistence, thoroughly validated via Postman.',
    stack: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'RESTful APIs',
      'Postman',
    ],
    liveUrl: 'https://ratemonitor-main-2026.netlify.app/',
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'hostel-management',
    number: '03',
    title: 'Hostel Management Application',
    badge: 'Full Stack Project',
    sceneType: 'hostelBuilding',
    description:
      'Automated PG hostel platform for student admissions, room allocation, daily food confirmations, rent tracking, and attendance with JWT Authentication and RBAC for Admin, Warden, and Student roles.',
    stack: [
      'Node.js',
      'Express.js',
      'MySQL',
      'Sequelize ORM',
      'RESTful APIs',
      'JWT Authentication',
      'RBAC',
    ],
    liveUrl: 'https://npd-app-bice.vercel.app/',
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'ecommerce',
    number: '04',
    title: 'Product & Order Management System (Mini E-Commerce)',
    badge: 'Full Stack Project',
    sceneType: 'ecommerceOrbit',
    description:
      'Full-stack MVC e-commerce platform managing product catalogs, stock availability, and customer orders using Model-View-Controller architecture in Node.js and Express.js with MongoDB models.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'RESTful APIs',
      'CSS3',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'employee-tracker',
    number: '05',
    title: 'Employee Tracker Management System',
    badge: 'Full Stack Project',
    sceneType: 'relationalNetwork',
    description:
      'Relational MySQL CRUD application managing employees, projects, and task assignments linked via normalized foreign key constraints and an interactive React.js frontend.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'HTML5', 'CSS3'],
    liveUrl:
      'https://employees-tracker-gold.vercel.app?_vercel_share=PFxFI5VAigfqHKV71Ju3pOzAOIICxO04',
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'user-management',
    number: '06',
    title: 'User Management System',
    badge: 'Full Stack Project',
    sceneType: 'userVault',
    description:
      'Full-stack User Management application supporting Create, Read, Update, and Delete (CRUD) operations with MySQL storage, Express.js RESTful APIs, and Axios client-server integration.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'Axios',
      'RESTful APIs',
      'HTML5',
      'CSS3',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'instagram-clone',
    number: '07',
    title: 'Social Media Feed Application (Instagram Clone)',
    badge: 'Frontend Project',
    sceneType: 'socialArc',
    description:
      'Responsive single-page application built with React.js, React Router, and Hooks featuring Stories, Posts Feed, User Profile, Follow/Unfollow, and Suggestions modules integrated with asynchronous REST APIs.',
    stack: [
      'React.js (Hooks, React Router)',
      'JavaScript (ES6+)',
      'RESTful APIs',
      'HTML5',
      'CSS3',
    ],
    liveUrl: 'https://instagram-cloning-beta.vercel.app/',
    githubUrl: 'https://github.com/sadamani97',
  },
];
