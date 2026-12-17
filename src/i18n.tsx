import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';

export const translations = {
  en: {
    meta: {
      title: 'Nasr Abdelaziz | Junior Software Engineer',
      description: 'Portfolio of Nasr Abdelaziz, Junior Software Engineer focused on backend and full-stack development.',
    },
    nav: {
      labels: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        education: 'Education',
        certifications: 'Certifications',
        contact: 'Contact',
      },
      talk: "Let's Talk",
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Choose language',
    },
    hero: {
      badge: 'Available for Opportunities',
      greeting: "Hi, I'm",
      role: 'Junior Software Engineer',
      description: 'Computer Engineering graduate passionate about backend development, full-stack applications, and building reliable software solutions.',
      viewProjects: 'View My Projects',
      downloadCv: 'Download CV',
      portraitAlt: 'Professional portrait of Nasr Abdelaziz',
      githubLabel: 'GitHub profile',
      linkedinLabel: 'LinkedIn profile',
      emailLabel: 'Send an email',
      scrollLabel: 'Scroll to About section',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Passionate about building',
      titleHighlight: ' great software',
      intro: 'I am a Computer Engineering graduate from EMSI Casablanca, specializing in software engineering and the MIAGE option.',
      focus: 'My professional focus is Java, Spring Boot, backend development, full-stack development, REST APIs, database management, and application integration.',
      mindset: 'I am interested in building maintainable applications and developing reliable integrations across services, databases, and user interfaces.',
      stats: ['Internships', 'Skill Areas', 'Certifications'],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical',
      titleHighlight: ' Expertise',
      description: 'Technologies and tools I work with to build robust and scalable applications.',
      categories: {
        backend: 'Backend Development',
        frontend: 'Frontend Development',
        database: 'Databases',
        security: 'Security',
        tools: 'Tools & DevOps',
        languages: 'Programming Languages',
        methodologies: 'Methodologies',
      },
      technologyLabels: {
        'REST APIs': 'REST APIs',
        'Computer Vision': 'Computer Vision',
        'Web Development': 'Web Development',
      },
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Featured',
      titleHighlight: ' Work',
      description: 'A selection of projects that showcase my skills and passion for building software.',
      status: 'Under development',
      code: 'Code',
      live: 'Live Demo',
      descriptions: {
        lifeos: 'Personal Life Management Application — a comprehensive platform for organizing daily tasks, goals, habits, and personal productivity with a clean and intuitive interface.',
        hookpulse: 'Backend application built using Java and Spring Boot, designed for high-performance data processing and API management with robust architecture.',
        datahealth: 'Full-stack enterprise data management platform providing data quality monitoring, analytics dashboards, and automated health checks for business data.',
        roadwatchai: 'AI-based road monitoring project using computer vision and deep learning to detect road damage, classify severity, and generate maintenance reports.',
        spendiq: 'A full-stack platform for analyzing procurement data and identifying financial discrepancies. Includes Three-Way Matching workflows, Findings, and Recovery Opportunities.',
      },
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional',
      titleHighlight: ' Journey',
      description: 'My work experience and internships that have shaped my professional growth.',
      projectLabel: 'Project:',
      responsibilities: {
        dxc: [
          'Worked on a multi-module platform covering Data Quality, Data Profiling, Classification, Data Lineage, and Compliance.',
          'Developed React interfaces and Spring Boot services.',
          'Designed REST APIs connecting frontend components to data processing services.',
          'Contributed to integrating components through REST APIs and Docker containers.',
          'Worked on an orchestration layer that routes operations to the appropriate processing service.',
          'Contributed to database persistence, traceability, auditing, and processing history.',
          'Implemented authentication and access management using Keycloak.',
        ],
        promamec: [
          'Developed an internal web application for data registration management using ASP.NET.',
          'Participated in the complete development lifecycle, including requirements analysis, interface development, testing, and deployment.',
          'Reconstructed an existing application based on client requirements and workflow specifications.',
          'Participated in testing and production deployment.',
        ],
      },
      roles: {
        dxc: 'Full-Stack Software Engineering Intern',
        promamec: 'Software Developer Intern',
      },
      durations: {
        dxc: 'March 2026 – July 2026',
        promamec: 'July 2025 – September 2025',
      },
      locations: {
        dxc: 'Salé, Morocco',
        promamec: 'Casablanca, Morocco',
      },
      project: 'Data Health — Data Governance and Data Quality Platform',
    },
    education: {
      eyebrow: 'Education',
      title: 'Academic',
      titleHighlight: ' Background',
      degrees: {
        miage: 'Engineering Informatics & Networks — MIAGE Option',
        preparatory: 'Preparatory Classes',
        baccalaureate: 'Baccalaureate',
      },
      durations: {
        miage: '2023 – 2026',
        preparatory: '2022 – 2023',
        baccalaureate: '2021',
      },
    },
    certifications: {
      eyebrow: 'Certifications',
      title: 'Professional',
      titleHighlight: ' Credentials',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's Work",
      titleHighlight: ' Together',
      description: 'Have a project in mind or want to discuss opportunities? Feel free to reach out.',
      getInTouch: 'Get in touch',
      intro: "I'm always open to discussing new projects, opportunities, or partnerships. Whether you have a question or just want to say hi, I will do my best to get back to you.",
      emailMe: 'Email Me',
      linkedin: 'LinkedIn',
      connect: 'Connect with me',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your@email.com',
      subjectPlaceholder: 'What would you like to discuss?',
      messagePlaceholder: 'Tell me about your project...',
      nameRequired: 'Name is required',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email',
      subjectRequired: 'Subject is required',
      messageRequired: 'Message is required',
      messageTooShort: 'Message must be at least 10 characters',
      waitBeforeSending: 'Please wait a moment before sending the form.',
      unavailable: 'The contact form is temporarily unavailable. Please email me directly instead.',
      honeypotError: 'The form could not be submitted. Please try again.',
      success: 'Your message was sent successfully.',
      sentTitle: 'Message sent',
      send: 'Send Message',
      sending: 'Sending...',
      emailFallback: 'Email Me',
    },
    footer: {
      allRights: 'All rights reserved.',
      designed: 'Designed & Developed with',
      passion: 'and passion',
      githubLabel: 'GitHub profile',
      linkedinLabel: 'LinkedIn profile',
      emailLabel: 'Send an email',
    },
  },
  fr: {
    meta: {
      title: 'Nasr Abdelaziz | Ingénieur logiciel junior',
      description: 'Portfolio de Nasr Abdelaziz, ingénieur logiciel junior spécialisé en développement backend et full-stack.',
    },
    nav: {
      labels: {
        home: 'Accueil',
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        experience: 'Expérience',
        education: 'Formation',
        certifications: 'Certifications',
        contact: 'Contact',
      },
      talk: 'Me contacter',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      badge: 'Disponible pour de nouvelles opportunités',
      greeting: 'Bonjour, je suis',
      role: 'Ingénieur Logiciel Junior',
      description: 'Diplômé en ingénierie informatique, passionné par le développement backend, les applications full-stack et la création de solutions logicielles fiables.',
      viewProjects: 'Voir mes projets',
      downloadCv: 'Télécharger mon CV',
      portraitAlt: 'Portrait professionnel de Nasr Abdelaziz',
      githubLabel: 'Profil GitHub',
      linkedinLabel: 'Profil LinkedIn',
      emailLabel: 'Envoyer un e-mail',
      scrollLabel: 'Défiler jusqu’à la section À propos',
    },
    about: {
      eyebrow: 'À propos de moi',
      title: 'Passionné par la création',
      titleHighlight: ' de logiciels de qualité',
      intro: 'Je suis diplômé en ingénierie informatique de l’EMSI Casablanca, avec une spécialisation en génie logiciel et l’option MIAGE.',
      focus: 'Mon domaine professionnel couvre Java, Spring Boot, le développement backend et full-stack, les API REST, la gestion de bases de données et l’intégration applicative.',
      mindset: 'Je m’intéresse à la conception d’applications faciles à maintenir et à l’intégration fiable des services, des bases de données et des interfaces utilisateur.',
      stats: ['Stages', 'Domaines de compétences', 'Certifications'],
    },
    skills: {
      eyebrow: 'Compétences',
      title: 'Expertise',
      titleHighlight: ' technique',
      description: 'Technologies et outils utilisés pour concevoir des applications robustes et évolutives.',
      categories: {
        backend: 'Développement backend',
        frontend: 'Développement frontend',
        database: 'Bases de données',
        security: 'Sécurité',
        tools: 'Outils et DevOps',
        languages: 'Langages de programmation',
        methodologies: 'Méthodologies',
      },
      technologyLabels: {
        'REST APIs': 'API REST',
        'Computer Vision': 'Vision par ordinateur',
        'Web Development': 'Développement web',
      },
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Projets',
      titleHighlight: ' sélectionnés',
      description: 'Quelques projets qui illustrent mes compétences et mon intérêt pour le développement logiciel.',
      status: 'En développement',
      code: 'Code source',
      live: 'Démo en ligne',
      descriptions: {
        lifeos: 'Application de gestion personnelle — une plateforme complète pour organiser les tâches quotidiennes, les objectifs, les habitudes et la productivité, avec une interface claire et intuitive.',
        hookpulse: 'Application backend développée avec Java et Spring Boot, conçue pour le traitement performant des données et la gestion d’API dans une architecture robuste.',
        datahealth: 'Plateforme de gestion des données d’entreprise full-stack, avec suivi de la qualité des données, tableaux de bord analytiques et contrôles automatisés.',
        roadwatchai: 'Projet de surveillance routière fondé sur l’IA, la vision par ordinateur et l’apprentissage profond pour détecter les dégradations, évaluer leur gravité et produire des rapports de maintenance.',
        spendiq: 'Plateforme full-stack d’analyse des achats destinée à repérer les écarts financiers. Elle comprend des workflows de rapprochement à trois pièces, des constats et des possibilités de recouvrement.',
      },
    },
    experience: {
      eyebrow: 'Expérience',
      title: 'Parcours',
      titleHighlight: ' professionnel',
      description: 'Mes expériences professionnelles et stages qui ont contribué à mon parcours.',
      projectLabel: 'Projet :',
      responsibilities: {
        dxc: [
          'Participation à une plateforme modulaire couvrant la qualité et le profilage des données, leur classification, leur traçabilité et la conformité.',
          'Développement d’interfaces React et de services Spring Boot.',
          'Conception d’API REST reliant les composants frontend aux services de traitement des données.',
          'Contribution à l’intégration des composants via des API REST et des conteneurs Docker.',
          'Contribution à une couche d’orchestration qui dirige les opérations vers le service de traitement approprié.',
          'Contribution à la persistance des données, à la traçabilité, à l’audit et à l’historique des traitements.',
          'Mise en place de l’authentification et de la gestion des accès avec Keycloak.',
        ],
        promamec: [
          'Développement d’une application web interne de gestion des enregistrements de données avec ASP.NET.',
          'Participation à l’ensemble du cycle de développement : analyse des besoins, création des interfaces, tests et déploiement.',
          'Reconstitution d’une application existante à partir des besoins du client et des spécifications de workflow.',
          'Participation aux tests et au déploiement en production.',
        ],
      },
      roles: {
        dxc: 'Stage en développement logiciel full-stack',
        promamec: 'Stage en développement logiciel',
      },
      durations: {
        dxc: 'Mars 2026 – Juillet 2026',
        promamec: 'Juillet 2025 – Septembre 2025',
      },
      locations: {
        dxc: 'Salé, Maroc',
        promamec: 'Casablanca, Maroc',
      },
      project: 'Data Health — Plateforme de gouvernance et de qualité des données',
    },
    education: {
      eyebrow: 'Formation',
      title: 'Parcours',
      titleHighlight: ' académique',
      degrees: {
        miage: 'Ingénierie Informatique et Réseaux — option MIAGE',
        preparatory: 'Classes préparatoires',
        baccalaureate: 'Baccalauréat',
      },
      durations: {
        miage: '2023 – 2026',
        preparatory: '2022 – 2023',
        baccalaureate: '2021',
      },
    },
    certifications: {
      eyebrow: 'Certifications',
      title: 'Certifications',
      titleHighlight: ' professionnelles',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Travaillons',
      titleHighlight: ' ensemble',
      description: 'Vous avez un projet ou souhaitez échanger au sujet d’une opportunité ? N’hésitez pas à me contacter.',
      getInTouch: 'Me contacter',
      intro: 'Je suis disponible pour échanger sur de nouveaux projets, des opportunités ou des collaborations. Pour toute question ou simplement pour dire bonjour, n’hésitez pas à m’écrire.',
      emailMe: 'M’écrire',
      linkedin: 'LinkedIn',
      connect: 'Voir mon profil',
      name: 'Nom',
      email: 'E-mail',
      subject: 'Objet',
      message: 'Message',
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'votre@email.com',
      subjectPlaceholder: 'Quel est le sujet de votre message ?',
      messagePlaceholder: 'Parlez-moi de votre projet…',
      nameRequired: 'Le nom est obligatoire',
      emailRequired: 'L’adresse e-mail est obligatoire',
      emailInvalid: 'Veuillez saisir une adresse e-mail valide',
      subjectRequired: 'L’objet est obligatoire',
      messageRequired: 'Le message est obligatoire',
      messageTooShort: 'Le message doit contenir au moins 10 caractères',
      waitBeforeSending: 'Veuillez patienter un instant avant d’envoyer le formulaire.',
      unavailable: 'Le formulaire est momentanément indisponible. Vous pouvez m’écrire directement par e-mail.',
      honeypotError: 'Le formulaire n’a pas pu être envoyé. Veuillez réessayer.',
      success: 'Votre message a bien été envoyé.',
      sentTitle: 'Message envoyé',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      emailFallback: 'M’écrire',
    },
    footer: {
      allRights: 'Tous droits réservés.',
      designed: 'Conçu et développé',
      passion: 'avec passion',
      githubLabel: 'Profil GitHub',
      linkedinLabel: 'Profil LinkedIn',
      emailLabel: 'Envoyer un e-mail',
    },
  },
};

export type Language = keyof typeof translations;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getSavedLanguage(): Language {
  try {
    return window.localStorage.getItem('portfolio-language') === 'fr' ? 'fr' : 'en';
  } catch (error) {
    if (import.meta.env.DEV) console.warn('Could not read the saved language preference.', error);
    return 'en';
  }
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguageState] = useState<Language>(getSavedLanguage);
  const scrollPositionRef = useRef<number | null>(null);
  const setLanguage = useCallback((nextLanguage: Language) => {
    if (nextLanguage === language) return;
    scrollPositionRef.current = window.scrollY;
    setLanguageState(nextLanguage);
  }, [language]);
  const t = translations[language];

  useLayoutEffect(() => {
    if (scrollPositionRef.current === null) return;
    const scrollPosition = scrollPositionRef.current;
    scrollPositionRef.current = null;
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollPosition);
    root.style.scrollBehavior = previousScrollBehavior;
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem('portfolio-language', language);
    } catch (error) {
      if (import.meta.env.DEV) console.warn('Could not save the language preference.', error);
    }

    document.documentElement.lang = language;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [language, t.meta.description, t.meta.title]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider.');
  return context;
}

export function lookup<T>(record: Record<string, T>, key: string, fallback: T): T {
  return record[key] ?? fallback;
}
