/**
 * SINGLE SOURCE OF TRUTH — All portfolio copy, links, metrics, and media paths live here.
 * TODO: Replace placeholder details marked with TODO comments with your own real info.
 */

export interface SocialLinks {
  linkedin: string;
  github: string;
  instagram: string;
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
  images: string[];
}

export interface AchievementPhoto {
  src: string;
  caption: string;
  alt: string;
}

export interface Achievement {
  id: string;
  rank: string;
  date: string;
  title: string;
  venue: string;
  shortLine: string;
  photos: AchievementPhoto[];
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

export interface CommunityItem {
  index: string;
  title: string;
  detail: string;
}

export interface JourneyItem {
  index: string;
  category: 'EDUCATION' | 'LEADERSHIP' | 'EXPERIENCE' | 'HACKATHONS' | 'CREATOR';
  years: string;
  title: string;
  place: string;
  detail: string;
}

export const content = {
  profile: {
    // TODO: Replace with your real name, initials, role, city, and email
    firstName: 'PRAVEEN',
    lastName: 'J SU',
    fullName: 'PRAVEEN J SU',
    initials: 'PJ.',
    aiName: 'PJ.AI',
    heroWord: 'DEVELOPER',
    cornerRoleLine1: 'AI/ML BUILDER',
    cornerRoleLine2: 'DATA SCIENCE STUDENT',
    role: 'AI/ML Builder & Data Science Student',
    city: 'Chennai, India',
    timezone: 'Asia/Kolkata',
    timezoneShort: 'IST',
    year: '2027',
    tagline:
      'I build AI products that solve real problems — from fine-tuned models and fast APIs to clean, shippable interfaces.',
    rightColumnLead: 'Turning ideas into intelligent, useful products.',
    availability: 'HACKATHON TEAMS · AI/ML PROJECTS · COLLABORATIONS',
    email: 'praveenjsuresh@gmail.com', // TODO: Replace with your email
    photoPath: '/images/me-cutout.webp', // TODO: Replace public/images/me-cutout.webp with your cutout photo
    socials: {
      linkedin: 'https://www.linkedin.com/in/praveen-j-su-a87371315/', // TODO: Replace
      github: 'https://github.com/PRAVEEN-STACKS', // TODO: Replace
      instagram: 'https://instagram.com/pr4vnn_', // TODO: Replace
      email: 'mailto:praveenjsuresh@gmail.com', // TODO: Replace
    } as SocialLinks,
  },

  heroStats: [
    { value: 'TOP 10', label: 'Agentic AI\nHackathon\nFinalist' },
    { value: '2ND', label: 'Runner-up\nIASF Innovation\nSummit 2026' },
    { value: '1K+', label: 'LinkedIn\nCommunity\nFollowers' },
  ] as HeroStat[],

  marqueeItems: [
    'AI/ML BUILDER',
    'TOP 10 · AGENTIC AI HACKATHON',
    'RUNNER-UP · IASF 2026',
    'TOP 100 · GLOBAL AI CHALLENGE',
    'CODE & COMMUNITY',
  ],

  about: {
    // Wrap words in *asterisks* to render them in italic Instrument Serif + fire red
    sentence:
      'I design and engineer *intelligent* products that bridge *applied ML*, reliable backends, and *thoughtful* human interfaces.',
    paragraph:
      'I am a computer science and data science builder focused on taking messy, high-stakes problems from raw research to live demos. Whether fine-tuning a transformer for scam detection, shipping a real-time analytics API, or mentoring students through tough coding concepts, I care most about software that actually works in people’s hands.',
    infoGrid: [
      { label: 'BASED IN', value: 'Chennai, India' }, // TODO: Update
      { label: 'STUDYING', value: 'B.Tech · Computer Science and Business Systems' }, // TODO: Update
      { label: 'LANGUAGES', value: 'English, Tamil' }, // TODO: Update
      { label: 'CGPA', value: '8.25 / 10' }, // TODO: Update
    ] as AboutInfoItem[],
  },

  numbers: [
    {
      index: '01',
      value: 'TOP 10',
      description: 'National Agentic AI Hackathon finalist out of hundreds of teams',
    },
    {
      index: '02',
      value: 'RUNNER-UP',
      description: 'Second place overall at IASF 2026 for applied safety AI',
    },
    {
      index: '03',
      value: 'TOP 100',
      description: 'Shortlisted globally at the 2026 AI Builder Challenge',
    },
    {
      index: '04',
      value: '7K+',
      numericTarget: 7,
      suffix: 'K+',
      description: 'Builders and students learning coding & AI through my content',
    },
    {
      index: '05',
      value: '8.25',
      numericTarget: 8.25,
      decimals: 2,
      description: 'Cumulative academic score across CS, ML, and data systems',
    },
  ] as NumberStat[],

  storySteps: [
    {
      id: 'think',
      index: '01',
      word: 'THINK',
      label: '01 / START WITH THE PROBLEM',
      line: 'Manual IT tracking, phishing emails, and user workflows that deserve automation. Real problems first.',
      images: [
        '/images/ach-3.webp',
        '/images/ach-1.webp',
        '/images/ach-2.webp',
        '/images/ach-3.webp',
      ],
    },
    {
      id: 'build',
      index: '02',
      word: 'BUILD',
      label: '02 / MODEL, API, INTERFACE',
      line: 'Architect the backend, design the database, ship the interface: Python, Flask, MySQL, spaCy, React, TypeScript.',
      images: [
        '/images/ach-1.webp',
        '/images/ach-3.webp',
        '/images/ach-2.webp',
        '/images/ach-1.webp',
      ],
    },
    {
      id: 'ship',
      index: '03',
      word: 'SHIP',
      label: '03 / DEMO, TEST, PRESENT',
      line: 'Document it clearly, publish to GitHub, and keep iterating on real feedback.',
      images: [
        '/images/ach-1.webp',
        '/images/ach-2.webp',
        '/images/ach-3.webp',
        '/images/ach-1.webp',
      ],
    },
  ] as StoryStep[],

  achievementsSubtitle: 'Three hackathons, three standout results — built under tight clocks and judged live.',

  achievements: [
    {
      id: 'agentic-ai-2026',
      rank: 'TOP 10',
      date: 'MAR 2026',
      title: 'Agentic AI National Hackathon',
      venue: 'Bengaluru, India',
      shortLine: 'Built a multi-agent workflow assistant that triages and verifies suspicious messages in real time.',
      photos: [
        {
          src: '/images/ach-1.webp',
          caption: 'Final pitch on the main auditorium stage — demonstrating live multi-agent triage.',
          alt: 'Team presenting AI demo on stage at a dark auditorium',
        },
        {
          src: '/images/ach-3.webp',
          caption: 'Midnight sprint wiring FastAPI agent tools and streaming UI states.',
          alt: 'Developers collaborating with laptops late at night during hackathon',
        },
        {
          src: '/images/ach-2.webp',
          caption: 'Finalist recognition awarded among the top 10 national teams.',
          alt: 'Award trophy and certificate under warm crimson spotlight',
        },
      ],
    },
    {
      id: 'iasf-2026',
      rank: 'RUNNER-UP',
      date: 'FEB 2026',
      title: 'IASF Innovation Summit 2026',
      venue: 'Mumbai, India',
      shortLine: 'Awarded 2nd place for an AI-assisted online exam integrity and analytics platform.',
      photos: [
        {
          src: '/images/ach-2.webp',
          caption: 'Runner-up trophy from the IASF 2026 jury panel.',
          alt: 'Sleek winner trophy on matte dark table',
        },
        {
          src: '/images/ach-1.webp',
          caption: 'Walkthrough of false-positive reduction metrics during the final demo.',
          alt: 'Presenting AI solution to audience on dark stage',
        },
      ],
    },
    {
      id: 'global-ai-challenge',
      rank: 'TOP 100',
      date: 'JAN 2026',
      title: 'Global AI Builder Challenge',
      venue: 'Remote · International',
      shortLine: 'Ranked in the top 100 submissions globally for a citation-backed study copilot.',
      photos: [
        {
          src: '/images/ach-3.webp',
          caption: 'Collaborating across timezones to ship evaluation benchmarks before deadline.',
          alt: 'Developers working together at laptops in dark lit room',
        },
      ],
    },
  ] as Achievement[],

  projectsSubtitle:
    'Selected open-source builds directly from my GitHub repositories — documented with real architecture and features.',
  projectsMeta: '3 PROJECTS · GITHUB',

  projects: [
    {
      id: 'automated-it-helpdesk',
      index: '01',
      badge: 'FULL-STACK · PYTHON',
      name: 'AUTOMATED IT HELPDESK',
      subtitle: 'IT Helpdesk Ticket Management System',
      description:
        'A full-stack web-based IT support ticketing system built for small organizations to manage IT complaints efficiently — replacing manual email and spreadsheet tracking with an automated, role-based workflow.',
      tech: ['Python', 'Flask 3.0', 'MySQL / MariaDB', 'HTML / CSS', 'Jinja2', 'Werkzeug'],
      github: 'https://github.com/PRAVEEN-STACKS/Automated-IT-Helpdesk',
      demoTitle: 'automated-it-helpdesk · repo',
      highlights: [
        'User authentication with Werkzeug password hashing and Flask session management',
        'Keyword-based auto-responses for network, password, hardware, software, and email tickets',
        'Real-time status workflow (Open → In Progress → Resolved → Closed) with comments thread',
        'Role-based User & Admin dashboards with priority, status, and category filters plus staff assignment',
      ],
      caseStudy: {
        pathLabel: '01 / IT SUPPORT TICKETING SYSTEM',
        problem:
          'Small IT teams often struggle to track and manage employee complaints manually through emails or spreadsheets, leading to missed follow-ups and slow turnaround.',
        whatIBuilt:
          'A structured Flask and MySQL/MariaDB ticketing platform where employees submit and track tickets, receive instant keyword-matched auto-responses, and communicate in per-ticket comment threads while IT admins filter, assign, and resolve issues from a central dashboard.',
        architecture: [
          'app.py — Flask backend handling authentication, routes, ticket lifecycle, and keyword auto-responses',
          'schema.sql — MySQL/MariaDB database schema with seed data',
          'templates/ — Jinja2 views (login, register, dashboard, submit, ticket detail, admin panel)',
          'static/ — Dark-theme stylesheet and client-side flash message handling',
        ],
        role: 'Built and published the full-stack repository including Flask backend, database schema, role-based templates, and documentation.',
        results: [
          'Instant automated replies mapped to common issue keywords (network, password, hardware, software, email) with a 4-hour default SLA message.',
          'Role-separated User and Admin dashboards with ticket assignment and multi-criteria filtering.',
          'Hashed passwords via Werkzeug and session-managed authentication.',
        ],
      },
    },
    {
      id: 'numo-ai',
      index: '02',
      badge: 'TYPESCRIPT · REACT',
      name: 'NUMO.AI',
      subtitle: 'Talent, Job Board & Skill Assessment Platform',
      description:
        'A TypeScript and React web application structured around feature modules for authentication, dashboards, job listings, job posting, user profiles, and skill assessments — backed by Supabase and React Query.',
      tech: ['TypeScript', 'React 18', 'Vite', 'Tailwind CSS', 'Supabase', 'React Query', 'Radix UI'],
      github: 'https://github.com/PRAVEEN-STACKS/numo.ai',
      demoTitle: 'numo.ai · repo',
      highlights: [
        'Feature-based architecture: auth, dashboard, jobs, landing, and profile modules',
        'Dedicated views for Job Board, Post Job, Skill Assessment, Profile, and Client Login',
        'Built with Supabase client integration, React Router, TanStack Query, and Zod validation',
        'Styled with Tailwind CSS, Radix UI primitives, Framer Motion transitions, and Recharts visualizations',
      ],
      caseStudy: {
        pathLabel: '02 / WEB APPLICATION',
        problem:
          'This repository implements a unified front-end platform bringing together user onboarding, client access, skill assessments, and job board workflows in a single structured codebase.',
        whatIBuilt:
          'A modular Vite + React + TypeScript application organized into feature directories (auth, dashboard, jobs, landing, profile) with Supabase integration, client-side routing, form validation (react-hook-form + Zod), splash screen experience, and Vitest test configuration.',
        architecture: [
          'src/features/auth/ — Authentication page and flows (/auth)',
          'src/features/dashboard/ — Main dashboard view (/dashboard)',
          'src/features/jobs/ — Job Board (/jobs) and Post Job (/post-job) views',
          'src/features/profile/ — User Profile (/profile) and Skill Assessment (/skill-assessment)',
          'src/pages/ClientLogin.tsx — Dedicated client login route (/client-login)',
        ],
        role: 'Repository owner and contributor managing the TypeScript React codebase and deployment config (Netlify/Vite).',
        results: [
          'Clean route structure covering Landing, Auth, Client Login, Dashboard, Jobs, Post Job, Profile, and Skill Assessment.',
          'Includes Vitest, ESLint, and TypeScript configuration for maintainable development.',
          'Note: The GitHub README for numo.ai is currently empty — details above are drawn directly from its repository source, package.json, and routing.',
        ],
      },
    },
    {
      id: 'phishing-email-analyzer',
      index: '03',
      badge: 'SECURITY · PYTHON',
      name: 'PHISHING EMAIL DETECTION',
      subtitle: 'Multi-Layer Email Analyzer & PDF Risk Reporter',
      description:
        'A Python analysis tool that inspects raw .eml or .txt files across three independent stages — content, URLs, and sender identity — combining weighted signals into a 0–100 risk score and a structured PDF report.',
      tech: ['Python', 'spaCy', 'Regex', 'Pandas', 'ReportLab', 'Tkinter', 'chardet'],
      github: 'https://github.com/PRAVEEN-STACKS/Phishing-Email-Analyzer',
      demoTitle: 'phishing-email-analyzer · repo',
      highlights: [
        'Three stateless analyzers running independently: content, URL, and sender identity',
        'Weighted risk scorer bucketed into LOW, MEDIUM, or HIGH (0–100) — strong signals outweigh weak ones',
        'spaCy NER entity extraction plus detection for typosquatting, IP URLs, obfuscation, and brand mismatch',
        'Both CLI (main.py) and native Tkinter desktop GUI (gui.py) generating structured ReportLab PDF reports',
      ],
      caseStudy: {
        pathLabel: '03 / CYBERSECURITY ANALYZER',
        problem:
          'Single-heuristic spam filters either miss sophisticated impersonation or flag legitimate urgent emails without explaining why a message looks suspicious.',
        whatIBuilt:
          'A modular, explainable Python pipeline that parses raw email headers and bodies, executes independent content, URL, and sender analyzers, aggregates categorized flags in a decoupled risk scorer, and compiles every finding into a readable phishing_report.pdf.',
        architecture: [
          'loader.py — Parses MIME headers/body and detects character encoding via chardet',
          'content_analyzer.py — Urgency patterns, sensitive data requests, brand impersonation & spaCy NER',
          'url_analyzer.py — Raw IP links, excessive subdomains, encoded obfuscation & suspicious TLDs',
          'sender_analyzer.py — Typosquatted domains, free-email spoofing & brand-domain mismatch checks',
          'risk_scorer.py → report_generator.py — Weighted flag scoring and styled ReportLab PDF export',
        ],
        role: 'Designed and implemented the modular analyzer pipeline, risk scoring weights, CLI, Tkinter GUI, and PDF reporting.',
        results: [
          'Decoupled scorer evaluates only structured flags — never raw email text — keeping risk weights transparent and tunable in one place.',
          'Produces structured PDF reports (summary, score, per-URL findings, and reasoning) from either CLI or desktop GUI.',
          'Licensed under MIT with planned next steps documented for ML classification, batch mode, and SPF/DKIM/DMARC header checks.',
        ],
      },
    },
  ] as Project[],

  education: [
    {
      degree: 'B.Tech in Computer Science and Business Systems', // TODO: Update
      years: '2024 — 2028',
      college: 'Sri Sai Ram Engineering College, Chennai', // TODO: Update
      score: 'CGPA: 8.25 / 10',
    },
    {
      degree: 'Higher Secondary (Science · CS)', // TODO: Update
      years: '2022 — 2024',
      college: 'Holy Prince Matriculation Higher Secondary School, Chennai', // TODO: Update
      score: 'Score: 89.17%',
    },
  ] as EducationItem[],

  skillCloud: [
    'Python',
    'Java',
    'SQL',
    'PyTorch',
    'Gemini API',
    'Scikit-Learn',
    'OpenCV',
    'Pandas',
    'React',
    'Tailwind CSS',
    'PostgreSQL',
    'Docker',
    'Git',
    'DSA',
    'System Design',
  ],

  skillGroups: [
    {
      index: '01',
      name: 'Programming',
      description: 'Clean, strongly-typed code across scripting, systems, and algorithmic problem solving.',
      tools: ['Python', 'Java', 'C', 'SQL'],
    },
    {
      index: '02',
      name: 'AI / ML',
      description: 'From classical modeling and fine-tuned transformers to production RAG and agent workflows.',
      tools: ['PyTorch', 'Hugging Face', 'RAG'],
    },
    {
      index: '03',
      name: 'Data',
      description: 'Exploratory analysis, feature engineering, evaluation pipelines, and clean visualizations.',
      tools: ['Pandas'],
    },
    {
      index: '04',
      name: 'Web / Backend',
      description: 'Fast APIs and responsive, motion-rich frontends engineered to feel crisp on every device.',
      tools: ['React', 'Tailwind CSS', 'REST APIs'],
    },
    {
      index: '05',
      name: 'Tools',
      description: 'Modern shipping workflow from notebooks and containers to automated CI/CD deploys.',
      tools: ['Git & GitHub', 'Docker', 'Vercel', 'PostgreSQL', 'Postman', 'Linux CLI', 'Figma'],
    },
    {
      index: '06',
      name: 'CS Core',
      description: 'Foundational theory that keeps models, APIs, and databases fast and reliable.',
      tools: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'OOP', 'Probability & Stats'],
    },
  ] as SkillGroup[],

  ribbonSkills: [
    'PYTHON',
    'MACHINE LEARNING',
    'NLP',
    'REACT',
    'GENERATIVE AI',
    'DOCKER',
    'SYSTEM DESIGN',
  ],

  processSteps: [
    {
      index: '01',
      title: 'UNDERSTAND',
      description: 'Define the real user pain and measurable success metric before writing code.',
    },
    {
      index: '02',
      title: 'DATA',
      description: 'Curate, clean, and audit datasets to remove leakage and real-world noise.',
    },
    {
      index: '03',
      title: 'MODEL',
      description: 'Establish fast baselines, iterate thoughtfully, and evaluate beyond raw accuracy.',
    },
    {
      index: '04',
      title: 'BUILD',
      description: 'Wrap inference in typed APIs and craft responsive interfaces people enjoy using.',
    },
    {
      index: '05',
      title: 'SHIP',
      description: 'Deploy, instrument, demo live, and tighten edges from real user feedback.',
    },
  ] as ProcessStep[],

  quote: {
    text: "Good AI isn't just accurate. It's useful to the people it's built for.",
    signature: 'Praveen',
  },



  journeyItems: [
    {
      index: '01',
      category: 'EDUCATION',
      years: '2024 — 2028',
      title: 'B.TECH IN CS & BUSINESS SYSTEMS',
      place: 'Sri Sai Ram Engineering College, Chennai',
      detail: 'Focused on computer science, business systems, AI/ML, and software architecture. Current CGPA: 8.25.',
    },
    {
      index: '02',
      category: 'CREATOR',
      years: '2024 — PRESENT',
      title: 'CONTENT CREATOR & MENTOR',
      place: '@your.handle',
      detail: 'Grew a 7K+ developer community sharing concise reels on Python, Java, DSA, and applied AI.',
    },
    {
      index: '03',
      category: 'LEADERSHIP',
      years: '2025 — 2026',
      title: 'TECHNICAL LEAD · AI CLUB',
      place: 'Campus Developer Society',
      detail: 'Organized hands-on workshops, internal hackathons, and project reviews for 200+ students.',
    },
    {
      index: '04',
      category: 'HACKATHONS',
      years: '2026',
      title: '3× NATIONAL & GLOBAL FINALIST',
      place: 'IASF · Agentic AI · Global Challenge',
      detail: 'Shipped full-stack AI products under 24–48 hour sprints, earning Runner-up, Top 10, and Top 100 finishes.',
    },
    {
      index: '05',
      category: 'EXPERIENCE',
      years: '2025 — 2026',
      title: 'FREELANCE AI & WEB BUILDER',
      place: 'Independent',
      detail: 'Designed and deployed custom automation tools, dashboards, and MVP prototypes for early-stage teams.',
    },
  ] as JourneyItem[],

  certifications: [
    'Deep Learning Specialization — Coursera',
    'AWS Certified Cloud Practitioner (Foundational)',
    'SQL & Data Modeling — HackerRank Gold',
    'Generative AI & LLM App Engineering Workshop',
    'Full-Stack Web Development with React & FastAPI',
  ],

  chatbot: {
    welcome:
      "Hi! I'm PJ.AI, a small guide to Praveen J Su's work. Ask me anything about this portfolio — no API calls needed.",
    quickReplies: [
      'Hackathon wins',
      'Projects',
      'Skills',
      'Education',
      'How to contact',
    ],
    fallback:
      "I only know what's on this page. Try asking about projects, hackathon wins, skills, education or how to get in touch.",
  },
};

export type PortfolioContent = typeof content;
