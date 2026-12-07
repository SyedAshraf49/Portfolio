import { BookOpen, Cloud, Code2, Database, LayoutGrid, Monitor, Terminal, Wrench } from 'lucide-react';

export const CONTACT_EMAIL = 'galladeashraf@gmail.com';
export const PROFILE_HEADLINE = 'IT Support / Service Desk Analyst | B.Sc. Computer Science | Junior Software Developer';

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/SyedAshraf49',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/syedashraf49',
    icon: 'linkedin',
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/syedashraf49',
    icon: 'twitter',
  },
];

// Periodic Table Style Skills - Each skill with logo URL
export interface Skill {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'database' | 'cloud' | 'tool' | 'concept' | 'support';
  logo?: string; // Simple Icons slug or emoji
  color: string;
}

export const SKILLS_PERIODIC_TABLE: Skill[] = [
  // Languages
  { name: 'Python', category: 'language', logo: 'python', color: '#1d4ed8' },
  { name: 'JavaScript', category: 'language', logo: 'javascript', color: '#1d4ed8' },
  { name: 'TypeScript', category: 'language', logo: 'typescript', color: '#1d4ed8' },
  { name: 'Java', category: 'language', logo: 'openjdk', color: '#1d4ed8' },

  // Frontend
  { name: 'React 18', category: 'frontend', logo: 'react', color: '#2563eb' },
  { name: 'HTML5', category: 'frontend', logo: 'html5', color: '#2563eb' },
  { name: 'CSS3', category: 'frontend', logo: 'css3', color: '#2563eb' },

  // Backend
  { name: 'Flask', category: 'backend', logo: 'flask', color: '#3b82f6' },
  { name: 'Flask-CORS', category: 'backend', logo: 'flask', color: '#3b82f6' },
  { name: 'REST API Design', category: 'backend', color: '#3b82f6' },
  { name: 'Node.js', category: 'backend', logo: 'nodedotjs', color: '#3b82f6' },

  // Databases
  { name: 'MySQL', category: 'database', logo: 'mysql', color: '#1e40af' },
  { name: 'MongoDB', category: 'database', logo: 'mongodb', color: '#1e40af' },

  // Cloud
  { name: 'AWS', category: 'cloud', logo: '/logos/aws.svg', color: '#1e3a8a' },
  { name: 'EC2', category: 'cloud', logo: 'amazonec2', color: '#1e3a8a' },
  { name: 'S3', category: 'cloud', logo: 'amazons3', color: '#1e3a8a' },
  { name: 'IAM', category: 'cloud', logo: 'amazoniam', color: '#1e3a8a' },
  { name: 'Lambda', category: 'cloud', logo: 'awslambda', color: '#1e3a8a' },
  { name: 'RDS', category: 'cloud', logo: 'amazonrds', color: '#1e3a8a' },

  // Tools
  { name: 'Git', category: 'tool', logo: 'git', color: '#4d8dff' },
  { name: 'GitHub', category: 'tool', logo: 'github', color: '#4d8dff' },
  { name: 'Render', category: 'tool', logo: 'render', color: '#4d8dff' },
  { name: 'Vercel', category: 'tool', logo: 'vercel', color: '#4d8dff' },
  { name: 'VS Code', category: 'tool', logo: 'visualstudiocode', color: '#4d8dff' },
  { name: 'Linux', category: 'tool', logo: 'linux', color: '#4d8dff' },
  { name: 'MS Office', category: 'tool', logo: 'microsoftoffice', color: '#4d8dff' },
  { name: 'GitHub Copilot', category: 'tool', logo: 'githubcopilot', color: '#4d8dff' },
  { name: 'ChatGPT', category: 'tool', logo: 'openai', color: '#4d8dff' },
  { name: 'Claude Code', category: 'tool', logo: 'anthropic', color: '#4d8dff' },

  // Concepts
  { name: 'OOP', category: 'concept', logo: 'OP', color: '#60A5FA' },
  { name: 'Data Structures & Algorithms', category: 'concept', logo: 'DS', color: '#60A5FA' },
  { name: 'SDLC', category: 'concept', logo: 'SD', color: '#60A5FA' },

  // Support Skills
  { name: 'Windows troubleshooting', category: 'support', logo: 'windows', color: '#0e7490' },
  { name: 'OS installation', category: 'support', color: '#0e7490' },
  { name: 'Networking basics (TCP/IP, DNS, DHCP)', category: 'support', color: '#0e7490' },
  { name: 'Ticketing & SLA awareness', category: 'support', color: '#0e7490' },
  { name: 'Remote support', category: 'support', color: '#0e7490' },
  { name: 'Documentation / Knowledge base', category: 'support', color: '#0e7490' },
  { name: 'ITIL basics', category: 'support', color: '#0e7490' },
];

export const SKILL_GROUPS = [
  {
    icon: Code2,
    title: 'Languages',
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Java',
    ],
  },
  {
    icon: LayoutGrid,
    title: 'Frontend',
    items: [
      'React 18',
      'HTML5',
      'CSS3',
    ],
  },
  {
    icon: Terminal,
    title: 'Backend',
    items: [
      'Flask',
      'Flask-CORS',
      'REST API Design',
      'Node.js',
    ],
  },
  {
    icon: Database,
    title: 'Databases',
    items: [
      'MySQL',
      'MongoDB',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud',
    items: [
      'AWS',
      'EC2',
      'S3',
      'IAM',
      'Lambda',
      'RDS',
    ],
  },
  {
    icon: Wrench,
    title: 'Tools',
    items: [
      'Git',
      'GitHub',
      'Render',
      'Vercel',
      'VS Code',
      'Linux',
      'MS Office',
      'GitHub Copilot',
      'ChatGPT',
      'Claude Code',
    ],
  },
  {
    icon: BookOpen,
    title: 'Concepts',
    items: [
      'OOP',
      'Data Structures & Algorithms',
      'SDLC',
    ],
  },
  {
    icon: Monitor,
    title: 'Support Skills',
    items: [
      'Windows troubleshooting',
      'OS installation',
      'Networking basics (TCP/IP, DNS, DHCP)',
      'Ticketing & SLA awareness',
      'Remote support',
      'Documentation / Knowledge base',
      'ITIL basics',
    ],
  },
];

export const NAVIGATION_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '/resume/Syed Ashraf S N Resume.pdf', isResume: true },
  { label: 'Contact', href: '#contact' },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  logo: string; // Simple Icons slug
  year?: string;
  featured?: boolean;
}

export const CERTIFICATIONS: Certification[] = [
  // Featured Top 3
  {
    id: 'cert-1',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    logo: '/logos/aws.svg',
    featured: true,
  },
  {
    id: 'cert-2',
    title: 'AI Fluency Framework & Foundations',
    issuer: 'Anthropic',
    logo: 'anthropic',
    featured: true,
  },
  {
    id: 'cert-3',
    title: 'Data Science Essentials With Python',
    issuer: 'Cisco',
    logo: 'cisco',
    featured: true,
  },
  // Rest of certifications
  {
    id: 'cert-4',
    title: 'AWS Security Fundamentals',
    issuer: 'Amazon Web Services (AWS)',
    logo: '/logos/aws.svg',
  },
  {
    id: 'cert-5',
    title: 'Object Oriented Programming using Python',
    issuer: 'Infosys Springboard',
    logo: 'infosys',
  },
  {
    id: 'cert-6',
    title: 'Connecting to a MongoDB Database',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-7',
    title: 'MongoDB Transactions',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-8',
    title: 'MongoDB Data Modeling Intro',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-9',
    title: 'MongoDB CRUD Operations: Modifying Query Results',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-10',
    title: 'MongoDB CRUD Operations: Replace and Delete Documents',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-11',
    title: 'MongoDB CRUD Operations: Insert and Find Documents',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-12',
    title: 'MongoDB Atlas Search',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-13',
    title: 'MongoDB Indexes',
    issuer: 'MongoDB',
    logo: 'mongodb',
  },
  {
    id: 'cert-14',
    title: 'AI Fluency for Students',
    issuer: 'Anthropic',
    logo: 'anthropic',
  },
  {
    id: 'cert-15',
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM',
    logo: 'ibm',
  },
  {
    id: 'cert-16',
    title: 'Generative AI in Action',
    issuer: 'IBM',
    logo: 'ibm',
  },
  {
    id: 'cert-17',
    title: 'Code Generation and Optimization Using IBM Granite',
    issuer: 'IBM',
    logo: 'ibm',
  },
  {
    id: 'cert-18',
    title: 'Data Classification and Summarization Using IBM Granite',
    issuer: 'IBM',
    logo: 'ibm',
  },
];

// Skill Mapping to Projects and Certifications
export interface SkillMapping {
  skill: string;
  projects: string[]; // Project titles
  certifications: string[]; // Certification IDs
}

export const SKILL_MAPPINGS: SkillMapping[] = [
  // Languages
  { skill: 'Python', projects: ['HateShieldAI', 'Career Path Predictor'], certifications: ['cert-3', 'cert-5'] },
  { skill: 'JavaScript', projects: ['Local Vendor'], certifications: [] },
  { skill: 'TypeScript', projects: ['Local Vendor'], certifications: [] },
  
  // Frontend
  { skill: 'React 18', projects: ['Local Vendor'], certifications: [] },
  { skill: 'HTML5', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },
  { skill: 'CSS3', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },

  // Backend
  { skill: 'Flask', projects: ['HateShieldAI', 'Career Path Predictor'], certifications: [] },
  { skill: 'Flask-CORS', projects: ['HateShieldAI'], certifications: [] },
  { skill: 'REST API Design', projects: ['HateShieldAI', 'Career Path Predictor'], certifications: [] },

  // Databases
  { skill: 'MongoDB', projects: [], certifications: ['cert-6', 'cert-7', 'cert-8', 'cert-9', 'cert-10', 'cert-11', 'cert-12', 'cert-13'] },

  // Cloud
  { skill: 'AWS', projects: [], certifications: ['cert-1', 'cert-4'] },
  { skill: 'EC2', projects: [], certifications: ['cert-1'] },
  { skill: 'S3', projects: [], certifications: ['cert-1'] },
  { skill: 'Lambda', projects: [], certifications: ['cert-1'] },
  { skill: 'RDS', projects: [], certifications: ['cert-1'] },
  { skill: 'IAM', projects: [], certifications: ['cert-1', 'cert-4'] },

  // Tools
  { skill: 'Git', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },
  { skill: 'GitHub', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },
  { skill: 'VS Code', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },
  { skill: 'Render', projects: ['HateShieldAI', 'Career Path Predictor'], certifications: [] },
  { skill: 'Vercel', projects: ['Local Vendor'], certifications: [] },
  { skill: 'GitHub Copilot', projects: ['HateShieldAI', 'Local Vendor'], certifications: [] },
  { skill: 'ChatGPT', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: ['cert-2', 'cert-14'] },
  
  // Concepts
  { skill: 'OOP', projects: ['HateShieldAI', 'Career Path Predictor'], certifications: ['cert-5'] },
  { skill: 'Data Structures & Algorithms', projects: [], certifications: [] },
  { skill: 'SDLC', projects: ['HateShieldAI', 'Career Path Predictor', 'Local Vendor'], certifications: [] },
];

// Helper function to get skill mappings
export const getSkillMapping = (skillName: string): SkillMapping | undefined => {
  return SKILL_MAPPINGS.find(mapping => mapping.skill === skillName);
};

export const EXPERIENCE_DATA = [
  {
    id: 'exp-2',
    title: 'Software Development Intern – IT Wing',
    company: 'Chennai Metro Rail Limited',
    location: 'Nandanam, Chennai',
    period: 'Jan 2026 to Feb 2026',
    highlights: [
      'Built a web dashboard for managing contractor records, bill tracking, and Electronic Performance Bank Guarantee (EPBG) information using Flask, PostgreSQL, and vanilla JavaScript.',
      'Implemented role-based access controls with server-side checks: authenticated users can view records, while admin users can save data across the dashboard modules.',
      'Added document-attachment support, an email OTP password-reset flow, and light/dark theme options.',
      'Configured the application for Render deployment, with Gunicorn serving the Flask backend and PostgreSQL for persistent data.',
    ],
  },
  {
    id: 'exp-1',
    title: 'Project Lead - Machine Learning & Deep Learning Intern',
    company: 'G-TEC Computer Education',
    location: 'Anna Nagar, Chennai',
    period: 'June 2025 to july 2025',
    highlights: [
      'Led the complete development of a Career Path Prediction System using ML models to help and guide students and professionals in their career decisions.',
      'Managed four teams: Frontend, Data Collection & Preprocessing, Backend, and Testing & Debugging.',
      'Built a predictive model using RandomForest and advanced ML models, achieved optimal accuracy by fine-tuning the models iteratively.',
      'Applied machine learning algorithms such as regression and classification to solve real-world problems using Python.',
      'Arranged daily team meetings to ensure productivity and project advancement, communicating with team members to improve the project continuously.',
    ],
  },
];
