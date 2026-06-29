import { Project, Education, Experience, SkillGroup, Service, Certificate, Achievement } from './types';

export const PERSONAL_INFO = {
  name: 'Abishek Kumar P',
  title: 'Information Technology Student',
  titles: [
    'Software Developer',
    'Frontend Developer',
    'UI/UX Designer',
    'Python Developer',
    'Problem Solver',
    'Tech Enthusiast'
  ],
  email: 'abishekkumar.off@gmail.com',
  phone: '+91 7339380932',
  linkedin: 'http://www.linkedin.com/in/abishekofcl',
  github: 'https://github.com', // placeholder
  location: 'Coimbatore, Tamil Nadu, India',
  profilePhoto: '/src/assets/images/profile.png',
  summary: 'Motivated B.Tech Information Technology student at PPG Institute of Technology with hands-on experience in developing practical, real-world technology solutions. Possesses strong problem-solving skills, high adaptability, and a genuine passion for learning emerging technologies. Highly interested in software development, web development, software testing, and business analytics, with a deep commitment to building efficient, user-centric products while continuously refining technical and professional capabilities.'
};

export const EDUCATION_DATA: Education[] = [
  {
    id: 'edu-1',
    degree: 'B.Tech in Information Technology',
    institution: 'PPG Institute of Technology',
    period: '2024 - 2028',
    grade: '7.8 CGPA',
    iconName: 'GraduationCap'
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary Course (HSC)',
    institution: 'AVK International Residential Sr. Sec School',
    period: '2023 - 2024',
    grade: '69%',
    iconName: 'School'
  },
  {
    id: 'edu-3',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'AVK International Residential Sr. Sec School',
    period: '2021 - 2022',
    grade: '75%',
    iconName: 'BookOpen'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'ATTENDX',
    tagline: 'Smart Attendance System',
    description: 'Designed and developed a smart attendance solution leveraging geo-fencing and biometric recognition for real-time tracking, secure validation, and automated logs.',
    details: [
      'Engineered a smart attendance system featuring secure user validation and automatic location checking via geo-fencing to ensure zero manual interference.',
      'Implemented biometric verification interfaces to secure check-ins, significantly reducing human logging errors.',
      'Designed an intuitive, responsive user experience for student and administrative dashboards.'
    ],
    tech: ['Flutter', 'Dart', 'Geo-Fencing', 'Biometric API', 'UI/UX Design'],
    category: 'mobile',
    role: 'UI/UX Designer',
    date: 'Jan 2026',
    githubUrl: 'https://github.com',
    demoUrl: 'https://github.com'
  },
  {
    id: 'proj-2',
    title: 'SDL',
    tagline: 'RFID-Based Smart Door Lock System',
    description: 'A robust microcontroller-based security door access control system implementing RFID-authentication, hardware integration, and real-time verification.',
    details: [
      'Developed and tested hardware-software protocols interfacing Arduino Uno with an RFID reader for seamless verification of credentials.',
      'Integrated Firebase as a backend database to sync access logs, enabling real-time administrative oversight and entry reports.',
      'Enhanced physical security structures by eliminating traditional physical keys in favor of token-based authentication.'
    ],
    tech: ['Arduino Uno', 'Firebase', 'C++', 'RFID Module', 'Visual Studio Code', 'Hardware Testing'],
    category: 'hardware',
    role: 'Developer and Tester',
    date: 'Feb 2026',
    githubUrl: 'https://github.com',
    demoUrl: 'https://github.com'
  },
  {
    id: 'proj-3',
    title: 'OPTIDUST',
    tagline: 'Waste Collection Optimization Application',
    description: 'An eco-friendly mobile application focused on improving municipal waste collections via GPS tracking, routing optimization, and real-time scheduling.',
    details: [
      'Spearheaded the design and logic development for real-time truck routing, ensuring optimal collection paths and minimizing fuel expenditure.',
      'Integrated GPS tracking interfaces enabling users to check vehicle ETA in real-time, boosting collection transparency and municipal organization.',
      'Developed interactive scheduling and community request forms directly within the user app.'
    ],
    tech: ['Flutter', 'GPS system', 'Dart', 'Route Optimization', 'UI/UX Design'],
    category: 'mobile',
    role: 'Project Head & UI/UX Designer',
    date: 'Dec 2025',
    githubUrl: 'https://github.com',
    demoUrl: 'https://github.com'
  },
  {
    id: 'proj-4',
    title: 'STUDENT DB',
    tagline: 'Student Database Management System',
    description: 'An efficient database platform for secure storage, structured retrieval, and effortless maintenance of student directories, replacing manual register books.',
    details: [
      'Built a standalone data platform utilizing Python file management and MySQL to record student academic and personal profiles securely.',
      'Programmed query optimization routines allowing quick, structured search lookups and filtering parameters.',
      'Dramatically reduced administrative record-keeping labor by transitioning from traditional paper systems.'
    ],
    tech: ['Python', 'MySQL', 'File Handling (CSV)', 'Database Normalization'],
    category: 'db',
    role: 'Project Head and Developer',
    date: 'Jan 2024',
    githubUrl: 'https://github.com',
    demoUrl: 'https://github.com'
  }
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', level: 85, icon: 'FileCode2' },
      { name: 'C', level: 80, icon: 'Cpu' },
      { name: 'Java (Basic)', level: 65, icon: 'Binary' }
    ]
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'HTML5 & CSS3', level: 90, icon: 'Code' },
      { name: 'React', level: 75, icon: 'Atom' },
      { name: 'Tailwind CSS', level: 85, icon: 'Palette' }
    ]
  },
  {
    category: 'Backend & Databases',
    skills: [
      { name: 'NodeJS', level: 70, icon: 'Server' },
      { name: 'MySQL', level: 80, icon: 'Database' },
      { name: 'MongoDB', level: 70, icon: 'Flame' },
      { name: 'Firebase', level: 75, icon: 'FlameKindling' }
    ]
  },
  {
    category: 'Tools & Workflows',
    skills: [
      { name: 'Flutter & Mobile UI', level: 80, icon: 'Smartphone' },
      { name: 'UI/UX Prototyping', level: 85, icon: 'Framer' },
      { name: 'Software Testing', level: 80, icon: 'ShieldCheck' },
      { name: 'Git & GitHub', level: 75, icon: 'GitBranch' }
    ]
  }
];

export const SERVICES_DATA: Service[] = [
  {
    title: 'UI/UX Design',
    description: 'Crafting responsive, beautiful, high-fidelity web and mobile layouts that enhance user engagement and establish clear visual hierarchies.',
    icon: 'Framer',
    features: ['Wireframes & User Flows', 'Figma Prototyping', 'Custom Visual Systems', 'Recruiter-Friendly UX']
  },
  {
    title: 'Full-Stack Web Dev',
    description: 'Building modern, blazingly fast websites and apps using React, Tailwind CSS, Node.js, and durable relational/NoSQL storage structures.',
    icon: 'Globe',
    features: ['Responsive CSS Architectures', 'SPA State Management', 'Secure Server API Routing', 'Dynamic Database Schema']
  },
  {
    title: 'Cross-Platform Mobile Apps',
    description: 'Engineering smooth mobile applications with Flutter, integrating device capabilities like GPS, biometrics, and database synchronization.',
    icon: 'Smartphone',
    features: ['Geo-Fencing Logic', 'Biometric Integrations', 'Offline-First Database Sync', 'Smooth 60 FPS Micro-Interactions']
  },
  {
    title: 'Database & Systems Engineering',
    description: 'Designing normalized, secure relational database schemes, writing custom stored routines, and automating scripts via Python.',
    icon: 'Database',
    features: ['MySQL Schema Engineering', 'Python Automation & File Handling', 'Hardware Interfacing (RFID)', 'Query Performance Optimization']
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: 'College Ideathon Winner',
    description: 'Awarded 1st place for presenting and designing an innovative technical solution with a highly refined user-experience layout.',
    icon: 'Trophy',
    year: '2025'
  },
  {
    title: 'Smart India Hackathon',
    description: 'Selected and actively participated in SIH 2025, collaborating in building software prototypes under tight national guidelines.',
    icon: 'Lightbulb',
    year: '2025'
  },
  {
    title: 'Intercollegiate Technical Awards',
    description: 'Actively competed and secured multiple top finishes in technical presentation and coding competitions across regional colleges.',
    icon: 'Award',
    year: '2024'
  }
];
