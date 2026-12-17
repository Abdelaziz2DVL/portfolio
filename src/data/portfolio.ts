import { Project, SkillCategory, Experience, Education, NavItem, Stat, Certification } from '../types';

export const personalInfo = {
  name: 'Nasr Abdelaziz',
  title: 'Computer Engineering Graduate',
  email: 'aziznasr213@gmail.com',
  phone: '+212 621 409 439',
  github: 'https://github.com/Abdelaziz2DVL',
  linkedin: 'https://www.linkedin.com/in/abdelaziz-nasr-ab48b02a5',
  cvUrl: '/CV_Nasr_Abdelaziz.pdf',
  tagline: 'Computer engineering graduate specializing in software engineering and MIAGE, with a focus on backend and full-stack development.',
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const stats: Stat[] = [
  { value: '2', label: 'Internships' },
  { value: '7', label: 'Skill Areas' },
  { value: '3', label: 'Certifications' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'server',
    skills: ['Java', 'Spring Boot', 'ASP.NET', 'C#', 'REST APIs', 'Maven', 'JUnit'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'layout',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'database',
    title: 'Databases',
    icon: 'database',
    skills: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'SQL'],
  },
  {
    id: 'security',
    title: 'Security',
    icon: 'shield',
    skills: ['Spring Security', 'Keycloak', 'JWT', 'RBAC'],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    icon: 'wrench',
    skills: ['Docker', 'Git', 'GitHub', 'Postman', 'Oracle Cloud Infrastructure'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++'],
  },
  {
    id: 'methodologies',
    title: 'Methodologies',
    icon: 'workflow',
    skills: ['Agile', 'Scrum'],
  },
];

export const projects: Project[] = [
  {
    id: 'lifeos',
    title: 'LifeOS',
    description: 'Personal Life Management Application — a comprehensive platform for organizing daily tasks, goals, habits, and personal productivity with a clean and intuitive interface.',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    image: 'lifeos',
  },
  {
    id: 'hookpulse',
    title: 'HookPulse',
    description: 'Backend application built using Java and Spring Boot, designed for high-performance data processing and API management with robust architecture.',
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway'],
    image: 'hookpulse',
  },
  {
    id: 'datahealth',
    title: 'Data Health',
    description: 'Full-stack enterprise data management platform providing data quality monitoring, analytics dashboards, and automated health checks for business data.',
    technologies: ['Spring Boot', 'React', 'Keycloak', 'Docker'],
    image: 'datahealth',
    status: 'Under development',
  },
  {
    id: 'roadwatchai',
    title: 'RoadWatchAI',
    description: 'AI-based road monitoring project using computer vision and deep learning to detect road damage, classify severity, and generate maintenance reports.',
    technologies: ['Python', 'YOLO', 'Computer Vision', 'OpenCV'],
    image: 'roadwatchai',
  },
  {
    id: 'spendiq',
    title: 'SpendIQ',
    description: 'A full-stack platform for analyzing procurement data and identifying financial discrepancies. Includes Three-Way Matching workflows, Findings, and Recovery Opportunities.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    image: 'spendiq',
    status: 'Under development',
  },
];

export const experiences: Experience[] = [
  {
    id: 'dxc',
    company: 'DXC Technology',
    role: 'Full-Stack Software Engineering Intern',
    duration: 'March 2026 – July 2026',
    location: 'Salé, Morocco',
    project: 'Data Health — Data Governance and Data Quality Platform',
    responsibilities: [
      'Worked on a multi-module platform covering Data Quality, Data Profiling, Classification, Data Lineage, and Compliance.',
      'Developed React interfaces and Spring Boot services.',
      'Designed REST APIs connecting frontend components to data processing services.',
      'Contributed to integrating components through REST APIs and Docker containers.',
      'Worked on an orchestration layer that routes operations to the appropriate processing service.',
      'Contributed to database persistence, traceability, auditing, and processing history.',
      'Implemented authentication and access management using Keycloak.',
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Docker', 'Keycloak', 'PostgreSQL'],
  },
  {
    id: 'promamec',
    company: 'Promamec',
    role: 'Software Developer Intern',
    duration: 'July 2025 – September 2025',
    location: 'Casablanca, Morocco',
    responsibilities: [
      'Developed an internal web application for data registration management using ASP.NET.',
      'Participated in the complete development lifecycle, including requirements analysis, interface development, testing, and deployment.',
      'Reconstructed an existing application based on client requirements and workflow specifications.',
      'Participated in testing and production deployment.',
    ],
    technologies: ['ASP.NET', 'C#', 'SQL', 'Web Development'],
  },
];

export const education: Education[] = [
  {
    id: 'miage',
    degree: 'Engineering Informatics & Networks — MIAGE Option',
    school: 'EMSI Casablanca',
    duration: '2023 – 2026',
    description: '',
  },
  {
    id: 'preparatory',
    degree: 'Preparatory Classes',
    school: 'EMSI Casablanca',
    duration: '2022 – 2023',
    description: '',
  },
  {
    id: 'baccalaureate',
    degree: 'Baccalaureate',
    school: 'Oum El Koura School, Casablanca',
    duration: '2021',
    description: '',
  },
];

export const certifications: Certification[] = [
  { id: 'oci-devops', title: 'Oracle Cloud Infrastructure Certified DevOps Professional' },
  { id: 'java-oop', title: 'Introduction to Java and Object-Oriented Programming' },
  { id: 'python-everybody', title: 'Programming for Everybody (Getting Started with Python)' },
];

export const aboutText = {
  intro: 'I am a Computer Engineering graduate from EMSI Casablanca, specializing in software engineering and the MIAGE option.',
  focus: 'My professional focus is Java, Spring Boot, backend development, full-stack development, REST APIs, database management, and application integration.',
  mindset: 'I am interested in building maintainable applications and developing reliable integrations across services, databases, and user interfaces.',
};
