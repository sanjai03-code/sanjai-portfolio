import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Sanjai V',
  monogram: 'SV.',
  roleLine: 'Computer Science Student | Technology Enthusiast',
  heroKicker: "HELLO WORLD! I'M SANJAI.",
  heroHeadline: 'Turning curiosity into code, and ideas into reality.',
  heroDescription:
    "I'm a Computer Science Engineering student passionate about software development, data analytics and emerging technologies. I enjoy exploring ideas and building practical digital solutions.",
  availabilityText: 'Available for Internships & Software Development Roles',
  location: 'P. Pulliampatti · Tamil Nadu, India',
  college: 'KPR Institute of Engineering and Technology',
  collegeShort: 'KPRIET',
  degree: 'BE Computer Science and Engineering',
  academicYear: '3rd Year',
  cgpa: '7.5 / 10',
  email: 'sanjaivbs@gmail.com',
  github: 'https://github.com/sanjai03-code',
  linkedin: 'https://www.linkedin.com/in/sanjaivbs/',
  resumeUrl: '/Sanjai-V-Resume.pdf',
  resumeFilename: 'Sanjai-V-Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_CONTENT = {
  eyebrow: '01 / EDITORIAL PROFILE',
  heading: 'Beyond the code.',
  leadParagraph:
    'Currently pursuing a B.E. in Computer Science and Engineering (Lateral Entry) at KPR Institute of Engineering and Technology after completing my Diploma in Computer Engineering, I approach engineering with a blend of practical curiosity and structured problem-solving.',
  bodyParagraphs: [
    'My work sits at the intersection of full-stack software development, data analytics, and emerging technologies such as AI, machine learning, and computer vision. Across internships and academic builds, I enjoy taking an idea from an initial system sketch to a working digital tool—whether that means wiring REST APIs and MongoDB schemas, analyzing activity logs for productivity insights, or prototyping assistive hardware.',
    'Beyond syntax and frameworks, I value adaptability, collaborative teamwork, and continuous learning. Each project in this journal reflects an honest step in exploring how thoughtful software can simplify everyday workflows and solve grounded, real-world problems.',
  ],
  focusPillars: [
    {
      label: 'Software Development',
      detail: 'Full-stack web, mobile, and desktop applications built with clean data flow.',
    },
    {
      label: 'Data Analytics',
      detail: 'Interpreting metrics, activity logs, and structured data to uncover actionable insights.',
    },
    {
      label: 'AI & Machine Learning',
      detail: 'Exploring computer vision, AI/ML fundamentals, Generative AI, and Agentic AI.',
    },
    {
      label: 'Continuous Learning',
      detail: 'Strengthening foundations in DBMS, networking, operating systems, cloud, and DevOps.',
    },
  ],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'kpriet',
    institution: 'KPR Institute of Engineering and Technology',
    shortName: 'KPRIET',
    degree: 'B.E. Computer Science and Engineering (Lateral Entry)',
    timeline: 'Current · 3rd Year',
    metrics: ['CGPA: 7.5 / 10', 'Lateral Entry'],
    details:
      'Focused on core computer science, software engineering, database systems, networking, AI/ML fundamentals, and applied academic & internship projects.',
  },
  {
    id: 'polytechnic',
    institution: 'Nanjiah Lingammal Polytechnic College',
    shortName: 'NLPC',
    degree: 'Diploma in Computer Engineering',
    timeline: 'Completed',
    metrics: ['Foundation in Computer Engineering'],
    details:
      'Built strong fundamentals in programming, computer hardware, networking concepts, and structured problem-solving prior to lateral entry into B.E. CSE.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    name: 'Programming Languages',
    subtitle: 'Core languages for systems logic, scripting, backend code, and relational queries.',
    skills: ['C', 'Java', 'Python', 'SQL'],
    relatedProjectIds: ['barricade', 'task-tracker', 'fintrust'],
  },
  {
    id: 'frontend',
    index: '02',
    name: 'Frontend Development',
    subtitle: 'Component-driven interfaces and cross-platform mobile experiences.',
    skills: ['React.js', 'Flutter', 'Responsive UI Design'],
    relatedProjectIds: ['shareshelf', 'task-management', 'fintrust', 'reminder'],
  },
  {
    id: 'backend',
    index: '03',
    name: 'Backend Development',
    subtitle: 'API design, server-side application logic, and enterprise software exposure.',
    skills: ['Node.js', 'Express.js', 'REST APIs', '.NET'],
    relatedProjectIds: ['task-management', 'fintrust'],
  },
  {
    id: 'databases',
    index: '04',
    name: 'Databases',
    subtitle: 'Relational and NoSQL data modeling, real-time sync, and persistent storage.',
    skills: ['MongoDB', 'MySQL', 'Oracle Database', 'Cloud Firestore'],
    relatedProjectIds: ['shareshelf', 'task-management', 'task-tracker', 'fintrust'],
  },
  {
    id: 'frameworks',
    index: '05',
    name: 'Frameworks & Libraries',
    subtitle: 'Application stacks, authentication, computer vision, and AI concepts.',
    skills: [
      'MERN Stack',
      'Firebase Authentication',
      'Computer Vision',
      'AI/ML Fundamentals',
      'Generative AI',
      'Agentic AI Fundamentals',
    ],
    relatedProjectIds: ['shareshelf', 'task-management', 'barricade'],
  },
  {
    id: 'tools',
    index: '06',
    name: 'Tools & Technologies',
    subtitle: 'Developer tooling, cloud fundamentals, networking, and computer science core.',
    skills: [
      'GitHub',
      'Linux',
      'Visual Studio',
      'Cisco Packet Tracer',
      'AWS Fundamentals',
      'Cloud Computing Concepts',
      'TCP/IP · Routing & Switching',
      'DBMS & Operating Systems',
      'IoT',
      'DevOps Fundamentals',
      'ActivityWatch',
    ],
    relatedProjectIds: ['smart-stick', 'task-tracker', 'barricade'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fintrust',
    index: '01',
    title: 'FINTRUST',
    subtitle: 'Financial Transaction Monitoring and Risk Management System',
    category: 'fullstack',
    summary:
      'A financial transaction monitoring and risk management system designed to inspect transaction activity, surface risk indicators, and support structured oversight workflows.',
    editorialNote:
      'Designed around clear auditability and rapid anomaly triage—pairing risk classification states with clean transaction timelines.',
    technologies: ['Risk Monitoring', 'Analytics', 'Full-Stack Architecture', 'Database Modeling'],
    highlights: [
      'Structured transaction stream inspection with risk-tier classification',
      'Centralized monitoring view tailored for reviewing flagged activity',
      'Clean separation between transaction intake, scoring indicators, and review state',
    ],
    visualVariant: 'fintrust',
    sourceNote: 'Architecture & details available upon request via GitHub profile.',
  },
  {
    id: 'shareshelf',
    index: '02',
    title: 'SHARESHELF',
    subtitle: 'Campus Resource Sharing Application',
    year: '2026',
    category: 'fullstack',
    summary:
      'Developed a mobile application for campus resource sharing and borrowing using Flutter, Firebase Authentication, and Cloud Firestore.',
    editorialNote:
      'Built to make peer-to-peer campus lending effortless—connecting students who need textbooks, lab gear, or study essentials with peers nearby.',
    technologies: ['Flutter', 'Firebase Authentication', 'Cloud Firestore', 'Mobile UI'],
    highlights: [
      'Authenticated student onboarding via Firebase Authentication',
      'Real-time resource listings and borrow status synced with Cloud Firestore',
      'Streamlined borrowing and availability tracking tailored for campus communities',
    ],
    visualVariant: 'shareshelf',
    sourceNote: '2026 Academic & Mobile Project · GitHub profile linked.',
  },
  {
    id: 'barricade',
    index: '03',
    title: 'BARRICADE POSITION DETECTION SYSTEM',
    subtitle: 'Computer Vision Highway Guidance Prototype',
    year: '2026',
    category: 'systems',
    summary:
      'Co-developed a computer vision-based prototype to detect barricade positions and provide directional guidance for highway driving.',
    editorialNote:
      'Explores how real-time spatial detection can translate roadside obstacle geometry into clear, actionable lane-guidance cues.',
    technologies: ['Python', 'Computer Vision', 'Directional Guidance Logic', 'Prototyping'],
    highlights: [
      'Visual detection of highway barricade placement within the driving corridor',
      'Diversion logic translating obstacle position into directional steering guidance',
      'Co-developed prototype bridging vision pipelines and safety decision rules',
    ],
    visualVariant: 'barricade',
    sourceNote: '2026 Co-developed Computer Vision Prototype.',
  },
  {
    id: 'smart-stick',
    index: '04',
    title: 'IOT ASSISTIVE SMART STICK',
    subtitle: 'Assistive Mobility Project for Visually Impaired Users',
    category: 'systems',
    summary:
      'An IoT-based assistive project designed to help visually impaired users navigate surroundings with obstacle awareness and timely feedback.',
    editorialNote:
      'Applies embedded IoT sensing to everyday accessibility—turning distance measurements into intuitive physical alerts.',
    technologies: ['IoT', 'Sensors', 'Embedded Logic', 'Assistive Hardware'],
    highlights: [
      'Proximity sensing designed to detect obstacles in the user path',
      'Immediate alert feedback to support safer independent navigation',
      'Practical hardware-software integration focused on human-centered utility',
    ],
    visualVariant: 'smartstick',
    sourceNote: 'IoT Assistive Systems Project.',
  },
  {
    id: 'task-management',
    index: '05',
    title: 'TASK MANAGEMENT SYSTEM',
    subtitle: 'Full-Stack MERN Workflow Application',
    year: '2026',
    category: 'fullstack',
    summary:
      'Developed a full-stack task management application using React.js, Node.js, Express.js, and MongoDB, featuring task creation, updating, deletion, completion tracking, and real-time database integration.',
    editorialNote:
      'Built around clean RESTful conventions and responsive state updates so every CRUD operation reflects reliably in persistent storage.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    highlights: [
      'Complete CRUD workflow: task creation, editing, deletion, and completion tracking',
      'Express.js & Node.js REST API layer backed by MongoDB persistence',
      'Responsive React.js interface aligned with real-time database updates',
    ],
    visualVariant: 'taskmanager',
    sourceNote: '2026 Full-Stack MERN Build.',
  },
  {
    id: 'task-tracker',
    index: '06',
    title: 'TASK TRACKING APPLICATION',
    subtitle: 'PC Productivity Management Application',
    year: '2024',
    category: 'systems',
    summary:
      'Developed a PC-based task management application using Python and MongoDB, integrating ActivityWatch to track activities, organize tasks, monitor progress, and improve productivity through reports and analytics.',
    editorialNote:
      'Combines automated desktop activity capture with structured task lists to turn passive screen time into measurable productivity reports.',
    technologies: ['Python', 'MongoDB', 'ActivityWatch', 'Reports & Analytics'],
    highlights: [
      'Automated activity tracking through ActivityWatch integration',
      'Structured task organization and progress monitoring in Python & MongoDB',
      'Productivity analytics and reports highlighting focus patterns over time',
    ],
    visualVariant: 'tasktracker',
    sourceNote: '2024 Desktop Productivity Project.',
  },
  {
    id: 'reminder',
    index: '07',
    title: 'REMINDER APP',
    subtitle: 'Daily Task & Activity Organizer',
    category: 'fullstack',
    summary:
      'A reminder application built for organizing daily tasks, schedules, and recurring activities with a clean, distraction-free interface.',
    editorialNote:
      'Focused on clarity and low-friction daily planning—making upcoming routines scannable at a glance.',
    technologies: ['Task Scheduling', 'UI Design', 'State Management', 'Productivity'],
    highlights: [
      'Clean daily agenda layout for organizing tasks and scheduled activities',
      'Quick status toggling and clear separation of upcoming vs. completed items',
      'Designed around minimal friction for everyday personal workflows',
    ],
    visualVariant: 'reminder',
    sourceNote: 'Personal Productivity Application.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'appin',
    index: '01',
    role: 'MERN Stack Web Development Intern',
    organization: 'Appin Technology',
    period: '26 Dec 2025',
    type: 'Internship',
    description:
      'Gained hands-on experience in full-stack web development using MongoDB, Express.js, React.js, and Node.js, building task management applications with REST APIs, CRUD operations, and database integration.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    highlights: [
      'Built full-stack task management workflows across client, API, and database layers',
      'Implemented REST APIs and full CRUD operations with MongoDB integration',
      'Applied modular React.js components for interactive task tracking',
    ],
  },
  {
    id: 'encapsulate',
    index: '02',
    role: 'Data Analyst Intern',
    organization: 'Encapsulate IT',
    period: '2024',
    type: 'Internship · Corporate Data Analytics Exposure',
    description:
      'Gained exposure to data analytics in a corporate environment, learning how organizations use data analysis techniques to interpret information, identify insights, and support data-driven business decisions.',
    technologies: ['Data Analytics', 'Insight Interpretation', 'Business Decision Support'],
    highlights: [
      'Observed how corporate teams structure and interpret operational datasets',
      'Practiced translating raw analytical findings into business-relevant insights',
      'Built foundational awareness of data-driven decision workflows',
    ],
  },
  {
    id: 'textile-dotnet',
    index: '03',
    role: 'Textile Management Software Exposure',
    organization: '.NET Application Environment',
    period: 'Practical Exposure',
    type: 'Software Experience',
    description:
      'Gained practical exposure to .NET-based textile management software, observing how domain-specific desktop/business software supports operational tracking and structured record management.',
    technologies: ['.NET', 'Management Software', 'Structured Data Workflows'],
    highlights: [
      'Familiarity with .NET-based software structure for textile operations',
      'Observed how industry tools model inventory, workflows, and daily records',
    ],
  },
];

