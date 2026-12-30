/**
 * SINGLE SOURCE OF TRUTH — Populated strictly from Praveen Suresh's resume.
 */

export interface SocialLinks {
  linkedin: string;
  github: string;
  email: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface AboutInfoItem {
  label: string;
  value: string;
}

export interface NumberStat {
  index: string;
  value: string;
  numericTarget?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  description: string;
}

export interface StoryStep {
  id: string;
  index: string;
  word: string;
  label: string;
  line: string;
}

export interface ActivityItem {
  index: string;
  badge: string;
  title: string;
  organization: string;
}

export interface VolunteerItem {
  index: string;
  role: string;
  period: string;
  detail: string;
}

export interface ProjectCaseStudy {
  pathLabel: string;
  problem: string;
  whatIBuilt: string;
  architecture?: string[];
  role: string;
  results: string[];
}

export interface Project {
  id: string;
  index: string;
  badge: string;
  name: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string | 'private';
  liveUrl?: string;
  demoTitle: string;
  highlights: string[];
  caseStudy: ProjectCaseStudy;
}

export interface EducationItem {
  degree: string;
  years: string;
  college: string;
  score: string;
}

export interface SkillGroup {
  index: string;
  name: string;
  description: string;
  tools: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface JourneyItem {
  index: string;
  category: 'EDUCATION' | 'EXPERIENCE' | 'VOLUNTEER' | 'PROJECT' | 'ACTIVITY';
  years: string;
  title: string;
  place: string;
  detail: string;
}

export const content = {
  profile: {
    firstName: 'PRAVEEN',
    lastName: 'SURESH',
    fullName: 'PRAVEEN SURESH',
    initials: 'PS.',
    aiName: 'PS.AI',
    heroWord: 'DEVELOPER',
    cornerRoleLine1: 'B.TECH CSBS STUDENT',
    cornerRoleLine2: 'CYBERSECURITY · ANALYTICS',
    role: 'Pre-Final-Year B.Tech Computer Science & Business Systems Student',
    city: 'Chennai, India',
    timezone: 'Asia/Kolkata',
    timezoneShort: 'IST',
    year: '2026',
    tagline:
      'Experience developing applications in cybersecurity and freight analytics. Skilled in Python, Java, and SQL, from design through testing.',
    rightColumnLead:
      'Debugging, problem-solving, and software development from design through testing.',
    availability: 'OPEN TO INTERNSHIPS · SOFTWARE & CYBERSECURITY ROLES',
    email: 'pr4veenjsuresh@gmail.com',
    phone: '+91 9840356526',
    photoPath: '/images/me-cutout.webp',
    socials: {
      linkedin: 'https://www.linkedin.com/in/praveen-j-su-a87371315/',
      github: 'https://github.com/PRAVEEN-STACKS',
      email: 'mailto:pr4veenjsuresh@gmail.com',
    } as SocialLinks,
  },

  heroStats: [
    { value: 'TOP 40', label: 'SIH Internal\nHackathon\nFinalist' },
    { value: '8.25', label: 'CGPA\nB.Tech CSBS\n2024 – 2028' },
    { value: '2026', label: 'Cyber Security\nIntern · Softrate\nTechnologies' },
  ] as HeroStat[],

  marqueeItems: [
    'PRAVEEN SURESH',
    'B.TECH CSBS · CGPA 8.25',
    'CYBER SECURITY INTERN · SOFTRATE TECHNOLOGIES',
    'TOP 40 · SIH INTERNAL HACKATHON',
    'PYTHON · JAVA · SQL · FASTAPI · REACT.JS',
  ],

  about: {
    sentence:
      'Pre-final-year B.Tech Computer Science and Business Systems student building applications in *cybersecurity* and *freight* *analytics*.',
    paragraph:
      'Skilled in Python, Java, and SQL, with a foundation in debugging, problem-solving, and software development from design through testing.',
    infoGrid: [
      { label: 'BASED IN', value: 'Chennai, India' },
      { label: 'STUDYING', value: 'B.Tech · CSBS (2024–2028)' },
      { label: 'COLLEGE', value: 'Sri Sai Ram Engineering College' },
      { label: 'CGPA', value: '8.25' },
    ] as AboutInfoItem[],
  },

  numbers: [
    {
      index: '01',
      value: 'TOP 40',
      description: 'Finalist at the SIH Internal Hackathon (Sri Sai Ram Engineering College)',
    },
    {
      index: '02',
      value: '8.25',
      numericTarget: 8.25,
      decimals: 2,
      description: 'CGPA in B.Tech Computer Science and Business Systems (2024 – 2028)',
    },
    {
      index: '03',
      value: '5',
      numericTarget: 5,
      description: 'Hackathons, ideathons, and technical events participated in',
    },
    {
      index: '04',
      value: '2',
      numericTarget: 2,
      description: 'Volunteer roles across Quizaria and IEEE TEMS Technical Symposium',
    },
    {
      index: '05',
      value: '2026',
      description: 'Cyber Security Intern at Softrate Technologies Private Limited',
    },
  ] as NumberStat[],

  storySteps: [
    {
      id: 'think',
      index: '01',
      word: 'THINK',
      label: '01 / PROBLEM-SOLVING',
      line: 'Examining real threats and procurement challenges — phishing emails, sender spoofing, and bulk freight volatility.',
    },
    {
      id: 'build',
      index: '02',
      word: 'BUILD',
      label: '02 / DESIGN & DEVELOP',
      line: 'Python, Java, SQL, FastAPI, React.js, Tailwind CSS, Pandas, and NLP-based entity recognition.',
    },
    {
      id: 'ship',
      index: '03',
      word: 'SHIP',
      label: '03 / TEST & DELIVER',
      line: 'Debugging, weighted risk scoring, PDF reporting, and decision-support prototypes built through testing.',
    },
  ] as StoryStep[],

  activitiesSubtitle:
    'Hackathons, ideathons, and volunteer roles listed on my resume.',

  activities: [
    {
      index: '01',
      badge: 'FINALIST',
      title: 'Top 40 Finalist — SIH Internal Hackathon',
      organization: 'Sri Sai Ram Engineering College',
    },
    {
      index: '02',
      badge: 'HACKATHON',
      title: 'VMedithon 3.0 Hackathon',
      organization: 'Vellore Institute of Technology, Chennai',
    },
    {
      index: '03',
      badge: 'HACKATHON',
      title: 'Build2gether AI – SDG Hackathon',
      organization: 'Sri Sai Ram Engineering College',
    },
    {
      index: '04',
      badge: 'IDEATHON',
      title: "Resonance '25 – Ideathon",
      organization: 'Rajalakshmi Engineering College',
    },
    {
      index: '05',
      badge: 'EVENT',
      title: "Zorphix '25 – Thesis Precized Event",
      organization: 'Chennai Institute of Technology',
    },
  ] as ActivityItem[],

  volunteerExperience: [
    {
      index: '01',
      role: 'Event Co-ordinator, Quizaria',
      period: 'Sep 2025',
      detail: 'Managed the Online Technical Quiz event.',
    },
    {
      index: '02',
      role: 'Volunteer, Intemstellar — IEEE TEMS Technical Symposium',
      period: '2026',
      detail: 'Volunteered in Intemstellar, IEEE TEMS Technical Symposium.',
    },
  ] as VolunteerItem[],

  projectsSubtitle:
    'Projects featured on my resume — documented strictly with verified details.',
  projectsMeta: '2 PROJECTS · GITHUB',

  projects: [
    {
      id: 'freight-forecasting',
      index: '01',
      badge: 'SEP 2026 · ANALYTICS',
      name: 'FREIGHT FORECASTING & VESSEL CHARTERING',
      subtitle: 'Decision-Support Prototype for Bulk Freight Procurement',
      description:
        'Developed a decision-support prototype using Python, FastAPI, React, and synthetic market data for bulk freight procurement.',
      tech: ['Python', 'FastAPI', 'React', 'GARCH', "Holt's Smoothing"],
      github: 'https://github.com/PRAVEEN-STACKS',
      demoTitle: 'freight-forecasting · sep 2026',
      highlights: [
        'Decision-support prototype built for bulk freight procurement using synthetic market data',
        'Applied GARCH to estimate freight volatility',
        "Applied Holt's exponential smoothing to estimate freight trends",
        'Supports vessel and contract recommendations through Python, FastAPI, and React',
      ],
      caseStudy: {
        pathLabel: '01 / FREIGHT ANALYTICS PROTOTYPE',
        problem:
          'Bulk freight procurement decisions depend on tracking both market volatility and freight rate trends.',
        whatIBuilt:
          "Developed a decision-support prototype using Python, FastAPI, React, and synthetic market data, applying GARCH and Holt's exponential smoothing to estimate freight volatility and trends for vessel and contract recommendations.",
        role: 'Developed the prototype using Python, FastAPI, React, and statistical forecasting models.',
        results: [
          'Estimated freight volatility using GARCH modeling on synthetic market data.',
          "Captured freight trends using Holt's exponential smoothing.",
          'Delivered vessel and contract recommendations via a FastAPI and React decision-support interface.',
        ],
      },
    },
    {
      id: 'phishing-email-detection',
      index: '02',
      badge: 'JUN 2026 · CYBERSECURITY',
      name: 'PHISHING EMAIL DETECTION TOOL',
      subtitle: 'Python Desktop Analyzer with Weighted Risk Reports',
      description:
        'Built a Python desktop application to analyze email content, sender domains, and URLs for indicators such as brand impersonation and IP-based links.',
      tech: ['Python', 'NLP / NER', 'Pattern Matching', 'PDF Reports'],
      github: 'https://github.com/PRAVEEN-STACKS/Phishing-Email-Analyzer',
      demoTitle: 'phishing-email-detection · jun 2026',
      highlights: [
        'Analyzes email content, sender domains, and URLs for potential phishing indicators',
        'Detects indicators such as brand impersonation and IP-based links',
        'Implements weighted risk classifications and generates PDF reports',
        'Includes phishing and ordinary email examples in the GitHub repository',
      ],
      caseStudy: {
        pathLabel: '02 / CYBERSECURITY DESKTOP APP',
        problem:
          'Evaluating suspicious emails requires checking content, sender identity/domains, and embedded URLs together for potential threats.',
        whatIBuilt:
          'Built a Python desktop application that examines email content, sender domains, and URLs for indicators like brand impersonation and IP-based links, assigns weighted risk classifications, and exports structured PDF reports.',
        role: 'Developed during the Cyber Security Internship period (Jun 2026) and published with phishing and ordinary email examples on GitHub.',
        results: [
          'Examines email content, sender identity/domains, and URLs for threat indicators.',
          'Implemented weighted risk classification to support threat assessment.',
          'Generates PDF reports and includes phishing and ordinary email sample files in the GitHub repository.',
        ],
      },
    },
  ] as Project[],

  education: [
    {
      degree: 'B.Tech – Computer Science and Business Systems',
      years: '2024 — 2028 · Chennai',
      college: 'Sri Sai Ram Engineering College',
      score: 'CGPA: 8.25',
    },
  ] as EducationItem[],

  skillCloud: [
    'Python',
    'Java',
    'SQL',
    'React.js',
    'Tailwind CSS',
    'Pandas',
    'FastAPI',
    'DML',
    'Triggers',
    'Grants',
    'Views',
    'Git',
    'GitHub',
    'Linux',
  ],

  skillGroups: [
    {
      index: '01',
      name: 'Languages',
      description: 'Core programming and query languages listed on my resume.',
      tools: ['Python', 'Java', 'SQL'],
    },
    {
      index: '02',
      name: 'Frameworks & Libraries',
      description: 'Web, API, and data libraries used across my projects.',
      tools: ['React.js', 'Tailwind CSS', 'Pandas', 'FastAPI'],
    },
    {
      index: '03',
      name: 'Database Concepts',
      description: 'Relational database operations and access control fundamentals.',
      tools: ['DML', 'Triggers', 'Grants', 'Views'],
    },
    {
      index: '04',
      name: 'Tools & Platforms',
      description: 'Version control and operating system environment.',
      tools: ['Git', 'GitHub', 'Linux'],
    },
  ] as SkillGroup[],

  ribbonSkills: [
    'PYTHON',
    'JAVA',
    'SQL',
    'REACT.JS',
    'TAILWIND CSS',
    'PANDAS',
    'FASTAPI',
    'GIT',
    'GITHUB',
    'LINUX',
  ],

  processSteps: [
    {
      index: '01',
      title: 'DESIGN',
      description: 'Structure requirements across application logic, data, and UI.',
    },
    {
      index: '02',
      title: 'DATA',
      description: 'Work with email samples, SQL schemas, and synthetic market data.',
    },
    {
      index: '03',
      title: 'ANALYZE',
      description: 'Apply NLP entity recognition, pattern matching, GARCH, and smoothing.',
    },
    {
      index: '04',
      title: 'BUILD',
      description: 'Develop applications with Python, FastAPI, React.js, and Tailwind CSS.',
    },
    {
      index: '05',
      title: 'TEST',
      description: 'Debug, validate against edge cases, and refine through testing.',
    },
  ] as ProcessStep[],

  quote: {
    text: 'Foundation in debugging, problem-solving, and software development from design through testing.',
    signature: 'Praveen Suresh',
  },

  journeyItems: [
    {
      index: '01',
      category: 'EDUCATION',
      years: '2024 — 2028',
      title: 'B.TECH – CS & BUSINESS SYSTEMS',
      place: 'Sri Sai Ram Engineering College, Chennai',
      detail: 'Pre-final-year student with a CGPA of 8.25.',
    },
    {
      index: '02',
      category: 'VOLUNTEER',
      years: 'SEP 2025',
      title: 'EVENT CO-ORDINATOR, QUIZARIA',
      place: 'Online Technical Quiz',
      detail: 'Managed the Online Technical Quiz event.',
    },
    {
      index: '03',
      category: 'VOLUNTEER',
      years: '2026',
      title: 'VOLUNTEER, INTEMSTELLAR',
      place: 'IEEE TEMS Technical Symposium',
      detail: 'Volunteered in Intemstellar, IEEE TEMS Technical Symposium (2026).',
    },
    {
      index: '04',
      category: 'EXPERIENCE',
      years: 'JUN 2026',
      title: 'CYBER SECURITY INTERN',
      place: 'Softrate Technologies Private Limited · Chennai',
      detail:
        'Developed a phishing email analysis application examining email content, sender identity, and URLs with NLP-based entity recognition, pattern matching, and weighted risk scoring.',
    },
    {
      index: '05',
      category: 'PROJECT',
      years: 'JUN 2026',
      title: 'PHISHING EMAIL DETECTION TOOL',
      place: 'Python Desktop App · GitHub',
      detail:
        'Analyzes email content, sender domains, and URLs for brand impersonation and IP-based links, producing weighted risk classifications and PDF reports.',
    },
    {
      index: '06',
      category: 'PROJECT',
      years: 'SEP 2026',
      title: 'FREIGHT FORECASTING SYSTEM',
      place: 'Python · FastAPI · React',
      detail:
        "Decision-support prototype for bulk freight procurement using synthetic market data, GARCH, and Holt's exponential smoothing.",
    },
  ] as JourneyItem[],

  chatbot: {
    welcome:
      "Hi! I'm PS.AI, a guide to Praveen Suresh's resume portfolio. Ask about experience, projects, skills, activities, or contact details.",
    quickReplies: [
      'Experience',
      'Projects',
      'Skills',
      'Activities',
      'Education',
      'How to contact',
    ],
    fallback:
      "I only know what's on Praveen's resume. Try asking about experience, projects, skills, activities, education, or contact details.",
  },
};

export type PortfolioContent = typeof content;
