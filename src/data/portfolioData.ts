import type {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  TechCategory,
} from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  name: 'Sadamani',
  headline: 'Full Stack Developer | React.js, Next.js, Node.js, TypeScript & MySQL',
  location: 'Chennai, India (Open to Onsite, Hybrid, and Remote roles)',
  summary:
    'Full Stack Developer transitioning into software engineering with hands-on industry internship experience at Remitbee building production-grade web applications, RESTful APIs, and relational/NoSQL databases using React.js, Next.js, TypeScript, Node.js, Express.js, MySQL, MongoDB, and Sequelize ORM. Experienced in API testing with Postman, version control with Git/GitHub, and modern CI/CD deployment workflows using Docker, Kubernetes, Jenkins, and TiDB Cloud.',
  avatarAsset: '/assets/sada-suit-avatar.jpg',
  photoAsset: '/assets/sada-suit-photo.jpg',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/sadamani97',
      displayValue: 'github.com/sadamani97',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sadamani-s-8b3067364',
      displayValue: 'linkedin.com/in/sadamani-s-8b3067364',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:sadamanism97@gmail.com',
      displayValue: 'sadamanism97@gmail.com',
      external: false,
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      href: 'https://portfolio-sadamanis-projects.vercel.app/',
      displayValue: 'portfolio-sadamanis-projects.vercel.app',
      external: true,
    },
  ],
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'remitbee',
    role: 'Full Stack Developer Intern',
    company: 'Remitbee',
    period: 'Feb 2026 – Sep 2026',
    location: 'Chennai, India',
    description:
      'Developed and delivered the Rate Monitor Application and Stock Flow Inventory Management Application with React.js, Next.js, TypeScript, Node.js, Express.js, MySQL, Sequelize ORM, and MongoDB; validated RESTful APIs via Postman and executed containerized CI/CD deployments using Docker, Kubernetes, and Jenkins.',
    highlights: [
      'Next.js',
      'TypeScript',
      'Express.js',
      'MySQL & MongoDB',
      'Docker & Jenkins',
    ],
  },
  {
    id: 'arasan',
    role: 'System Assistant',
    company: 'Arasan Chip Technology Private Limited',
    period: '2019 – 2021',
    location: 'India',
    description:
      'Managed installation, configuration, and troubleshooting of computer hardware, software applications, and operating systems, executing preventive maintenance to ensure uninterrupted workstation operations.',
    highlights: ['OS Diagnostics', 'Hardware & Software', 'Preventive Maintenance'],
  },
  {
    id: 'ttpp',
    role: 'Technical Assistant',
    company: 'Thoothukudi Thermal Power Station',
    period: '2016 – 2019',
    location: 'Thoothukudi, India',
    description:
      'Executed precision meter and protective relay installation, calibration, and testing, while maintaining and servicing industrial electrical equipment in the boiler division under strict safety protocols.',
    highlights: ['Metering', 'Relay Calibration', 'Safety Compliance'],
  },
  {
    id: 'nokia',
    role: 'Operator',
    company: 'Nokia Solutions and Networks',
    period: '2015 – 2016',
    location: 'India',
    description:
      'Operated precision telecommunications assembly equipment and upheld strict quality, hygiene, and workspace compliance standards.',
    highlights: ['Precision Assembly', 'Quality Standards'],
  },
];

export const EDUCATION_DATA: EducationItem = {
  degree: 'Diploma in Electrical and Electronics Engineering',
  institution: 'Government Polytechnic College, Thoothukudi',
  location: 'Thoothukudi, India',
  period: '2012 – 2015',
};

export const CERTIFICATIONS_DATA: string[] = [
  'Full Stack JavaScript Certification – LinkedIn',
  'React.js Certification – Scaler',
  'Node.js Certification – Scaler',
  'TCS iON Career Edge',
  'ChatGPT for Everyone (GUVI)',
];

export const TECH_STACK_DATA: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive UI & Modern TypeScript',
    skills: [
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
    title: 'Backend Development',
    subtitle: 'Type-Safe APIs, MVC & Security',
    skills: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'RESTful APIs',
      'MVC Architecture',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & ORM',
    subtitle: 'Relational & NoSQL Persistence',
    skills: [
      'MySQL',
      'SQL',
      'MongoDB',
      'Sequelize ORM',
      'Relational Schema Design',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Deployment',
    subtitle: 'Containers, CI/CD & Cloud Hosting',
    skills: [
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
    title: 'AI Tools',
    subtitle: 'AI-Augmented Engineering Workflows',
    skills: [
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
    title: 'Tools & Additional',
    subtitle: 'Version Control, Testing & Analytics',
    skills: [
      'Git',
      'GitHub',
      'Postman (API Testing & Documentation)',
      'Python',
      'Power BI (Data Visualization)',
      'Microsoft Excel',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Enterprise Tools',
  'Frontend',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'stock-flow',
    slug: 'stock-flow',
    title: 'Stock Flow – Inventory Management System',
    category: 'Enterprise Tools',
    tags: ['All', 'Full-Stack', 'Enterprise Tools'],
    description:
      'End-to-end Inventory Management System streamlining store procurement from vendors, real-time inventory storage, and retail product sales workflows. Built modular Next.js & TypeScript pages backed by type-safe Express.js services, MySQL, and TiDB Cloud.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Express.js',
      'Node.js',
      'MySQL',
      'RESTful APIs',
      'TiDB Cloud',
    ],
    previewImage: '/assets/projects/stock-flow-preview.png',
    liveDemoUrl:
      'https://inventory-management-frontend-git-fedpb-008-sadamanis-projects.vercel.app/',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'rate-monitor',
    slug: 'rate-monitor',
    title: 'Rate Monitor Application',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack', 'Enterprise Tools'],
    description:
      'Real-time Rate Monitor Application to track, compare, and display live exchange and rate fluctuations through a responsive React.js / Next.js interface with Node.js, Express.js, and TypeScript aggregation APIs backed by MySQL and validated via Postman.',
    techStack: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'Postman',
    ],
    previewImage: '/assets/projects/rate-monitor-preview.png',
    liveDemoUrl: 'https://ratemonitor-main-2026.netlify.app/',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'hostel-management',
    slug: 'hostel-management',
    title: 'Hostel Management Application',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack', 'Enterprise Tools'],
    description:
      'Automated PG hostel platform solving manual administration across student admissions, room allocation, daily food confirmations, rent tracking, and attendance using Express.js, Sequelize ORM, MySQL, JWT Authentication, and RBAC for Admin, Warden, and Student roles.',
    techStack: [
      'Node.js',
      'Express.js',
      'MySQL',
      'Sequelize ORM',
      'RESTful APIs',
      'JWT Authentication',
    ],
    previewImage: '/assets/projects/hostel-management-preview.png',
    liveDemoUrl: 'https://npd-app-bice.vercel.app/',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'ecommerce-mvc',
    slug: 'ecommerce-mvc',
    title: 'Product & Order Management System (Mini E-Commerce)',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack'],
    description:
      'Full-stack mini e-commerce web application managing product catalogs, stock availability, and customer orders using Model-View-Controller (MVC) architecture in Node.js and Express.js with MongoDB models and a React.js frontend.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'RESTful APIs',
      'CSS3',
    ],
    previewImage: '/assets/projects/ecommerce-preview.png',
    liveDemoUrl:
      'https://mini-ecommerce-rho-rosy.vercel.app?_vercel_share=GkzBGigpzbp2GsoYzHr7SSrFi2641S0k',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'home-food-delivery',
    slug: 'home-food-delivery',
    title: 'Pramridhami Kitchen – Home Food Delivery',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack', 'Frontend'],
    description:
      'Home-cooked meal delivery web application built for Pramridhami Kitchen featuring daily tiffin menus, fresh meal ordering flows, and responsive storefront UI.',
    techStack: ['React.js', 'Next.js', 'TypeScript', 'CSS3', 'Vercel'],
    previewImage: '/assets/projects/home-food-preview.png',
    liveDemoUrl:
      'https://pmdmk.vercel.app?_vercel_share=F7luKn0cRrnaqjmr1x1ppD9VxyDNLkC7',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'employee-tracker',
    slug: 'employee-tracker',
    title: 'Employee Tracker Management System',
    category: 'Enterprise Tools',
    tags: ['All', 'Full-Stack', 'Enterprise Tools'],
    description:
      'Full-stack application managing employees, projects, and task assignments using a relational MySQL database linked via normalized foreign key constraints and an interactive React.js frontend for CRUD operations.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'HTML5', 'CSS3'],
    previewImage: '/assets/projects/employee-tracker-preview.png',
    liveDemoUrl:
      'https://employees-tracker-gold.vercel.app?_vercel_share=PFxFI5VAigfqHKV71Ju3pOzAOIICxO04',
    sourceUrl: 'https://github.com/sadamani97',
  },
  {
    id: 'instagram-clone',
    slug: 'instagram-clone',
    title: 'Social Media Feed Application (Instagram Clone)',
    category: 'Frontend',
    tags: ['All', 'Frontend'],
    description:
      'Responsive social media single-page UI built with React.js, React Router, and Hooks featuring Stories, Posts Feed, User Profile, Follow/Unfollow, and Suggestions modules integrated with asynchronous REST APIs.',
    techStack: [
      'React.js',
      'React Router',
      'JavaScript (ES6+)',
      'RESTful APIs',
      'HTML5',
      'CSS3',
    ],
    previewImage: '/assets/projects/instagram-clone-preview.png',
    liveDemoUrl: 'https://instagram-cloning-beta.vercel.app/',
    sourceUrl: 'https://github.com/sadamani97',
  },
];
