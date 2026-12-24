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
  previewImage: string;
  previewVideo?: string;
  previewAlt: string;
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
      line: 'Scam messages, cheating in online exams, students who need real support. Real problems first.',
      images: [
        '/images/ach-3.webp',
        '/images/proj-1.webp',
        '/images/ach-1.webp',
        '/images/proj-5.webp',
      ],
    },
    {
      id: 'build',
      index: '02',
      word: 'BUILD',
      label: '02 / MODEL, API, INTERFACE',
      line: 'Fine-tune the model, wire the backend, design the screen: DistilBERT, Gemini, FastAPI, Django, React.',
      images: [
        '/images/proj-2.webp',
        '/images/proj-4.webp',
        '/images/proj-3.webp',
        '/images/proj-1.webp',
      ],
    },
    {
      id: 'ship',
      index: '03',
      word: 'SHIP',
      label: '03 / DEMO, TEST, PRESENT',
      line: 'Demo it, stress-test it, pitch it clearly. Three hackathon podiums and finalists in 2026.',
      images: [
        '/images/ach-1.webp',
        '/images/ach-2.webp',
        '/images/proj-3.webp',
        '/images/ach-3.webp',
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
          src: '/images/proj-1.webp',
          caption: 'The shipped risk-scoring interface reviewed by judges during the Q&A round.',
          alt: 'Dark mode AI risk detector dashboard interface',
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
          src: '/images/proj-2.webp',
          caption: 'Live gaze and anomaly timeline built for zero-lag proctor review.',
          alt: 'Online exam proctoring AI dashboard with analytics',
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
        {
          src: '/images/proj-5.webp',
          caption: 'Knowledge graph retrieval layer tracing every answer back to its source paragraph.',
          alt: 'Knowledge graph RAG search interface with glowing red nodes',
        },
        {
          src: '/images/proj-3.webp',
          caption: 'Voice-first study session workspace built with React and Web Audio.',
          alt: 'Minimalist AI voice assistant interface',
        },
      ],
    },
  ] as Achievement[],

  projectsSubtitle: 'AI products built at national and international hackathons — focused on real utility and clean execution.',
  projectsMeta: '5 PROJECTS · 3 AWARDS',

  projects: [
    {
      id: 'shieldguard',
      index: '01',
      badge: 'TOP 10 · AGENTIC AI',
      name: 'SHIELDGUARD',
      subtitle: 'AI Cyber-Safety & Scam Detection Platform',
      description:
        'A real-time analyzer that classifies phishing SMS, malicious links, and social-engineering scripts using a fine-tuned DistilBERT model paired with explainable risk signals.',
      tech: ['Python', 'DistilBERT', 'FastAPI', 'React', 'Tailwind'],
      github: 'https://github.com/yourhandle/shieldguard', // TODO: Replace or set to 'private'
      liveUrl: 'https://yourname.vercel.app', // TODO: Replace
      demoTitle: 'shieldguard · demo',
      previewImage: '/images/proj-1.webp',
      previewAlt: 'ShieldGuard dark mode scam detection dashboard',
      caseStudy: {
        pathLabel: '01 / AI CYBER-SAFETY PLATFORM',
        problem:
          'Everyday users struggle to spot sophisticated phishing messages and fake payment alerts before clicking, especially on mobile messaging apps.',
        whatIBuilt:
          'Trained a lightweight DistilBERT classifier on curated scam/ham datasets, wrapped it in a sub-150ms FastAPI service with URL heuristics, and crafted a clean React triage dashboard that explains exactly why a message was flagged.',
        role: 'Led ML fine-tuning, API architecture, and the live frontend demo interface.',
        results: [
          'Finished Top 10 out of hundreds of teams at the Agentic AI National Hackathon.',
          'Achieved strong precision/recall balance on unseen Indian UPI & SMS scam templates.',
          'Delivered human-readable risk highlights with under 150ms median inference latency.',
        ],
      },
    },
    {
      id: 'proctoriq',
      index: '02',
      badge: 'RUNNER-UP · IASF',
      name: 'PROCTORIQ',
      subtitle: 'Privacy-First Online Exam Integrity System',
      description:
        'An intelligent monitoring suite that detects tab switches, anomalous gaze patterns, and multi-face events without storing raw student video streams.',
      tech: ['Python', 'OpenCV', 'Django', 'React', 'PostgreSQL'],
      github: 'private',
      demoTitle: 'proctoriq · live',
      previewImage: '/images/proj-2.webp',
      previewAlt: 'ProctorIQ exam integrity analytics dashboard',
      caseStudy: {
        pathLabel: '02 / EXAM INTEGRITY ANALYTICS',
        problem:
          'Remote exams suffer from cheating, yet traditional proctoring tools feel intrusive and generate noisy false-positive alerts that overwhelm faculty reviewers.',
        whatIBuilt:
          'Engineered an edge-computed vision pipeline that converts video signals into lightweight timestamped events only, surfaced in a sleek proctor review timeline with severity clustering.',
        role: 'Built the computer vision scoring engine, Django REST endpoints, and analytics UI.',
        results: [
          'Won 2nd Place (Runner-up) at IASF Innovation Summit 2026.',
          'Cut manual reviewer workload by grouping transient alerts into clear incident cards.',
          'Designed with zero raw-video retention to respect student privacy.',
        ],
      },
    },
    {
      id: 'studyvoice',
      index: '03',
      badge: 'TOP 100 · GLOBAL',
      name: 'STUDYVOICE',
      subtitle: 'Conversational AI Mentor & Revision Copilot',
      description:
        'A voice-friendly study companion that turns lecture notes into interactive quizzes, concise explanations, and spaced-repetition summaries.',
      tech: ['TypeScript', 'React', 'Gemini API', 'FastAPI', 'Web Audio'],
      github: 'https://github.com/yourhandle/studyvoice', // TODO: Replace
      demoTitle: 'studyvoice · studio',
      previewImage: '/images/proj-3.webp',
      previewAlt: 'StudyVoice minimalist waveform and chat workspace',
      caseStudy: {
        pathLabel: '03 / AI LEARNING COPILOT',
        problem:
          'Students drown in dense PDFs before exams and rarely get immediate, step-by-step explanations tailored to the specific syllabus they are studying.',
        whatIBuilt:
          'Created a grounded voice-and-text study studio with instant note chunking, adaptive follow-up questions, and clean visual waveforms so learners can revise hands-free.',
        role: 'Solo full-stack builder — UX, prompt orchestration, streaming responses, and deployment.',
        results: [
          'Shortlisted in the Top 100 submissions at the Global AI Builder Challenge.',
          'Tested by peer study groups for DSA and operating systems exam prep.',
          'Reduced revision lookup friction with source-anchored answers.',
        ],
      },
    },
    {
      id: 'pulseml',
      index: '04',
      badge: 'OPEN SOURCE',
      name: 'PULSEML',
      subtitle: 'Lightweight Model Drift & Latency Monitor',
      description:
        'A clean observability dashboard for small ML teams tracking prediction latency, token usage, and input distribution shifts in production.',
      tech: ['Python', 'FastAPI', 'React', 'Docker', 'SQLite'],
      github: 'https://github.com/yourhandle/pulseml', // TODO: Replace
      demoTitle: 'pulseml · monitor',
      previewImage: '/images/proj-4.webp',
      previewAlt: 'PulseML red-accented latency and data drift dashboard',
      caseStudy: {
        pathLabel: '04 / ML OBSERVABILITY',
        problem:
          'Student and hackathon ML projects break silently once deployed because setting up heavy enterprise observability stacks takes longer than building the model.',
        whatIBuilt:
          'A drop-in Python middleware and dark-mode React dashboard that captures latency percentiles, error spikes, and feature drift in a single Docker container.',
        role: 'Designed the SDK middleware, time-series aggregation API, and dashboard UI.',
        results: [
          'Zero-config setup under 2 minutes via a single Docker Compose command.',
          'Tracks p50/p95/p99 latency and rolling payload anomaly scores.',
          'Powers telemetry for my own deployed AI prototypes.',
        ],
      },
    },
    {
      id: 'nexus-rag',
      index: '05',
      badge: 'RESEARCH BUILD',
      name: 'NEXUS RAG',
      subtitle: 'Visual Knowledge Graph & Document Search',
      description:
        'Semantic search over research papers and engineering docs that visualizes entity relationships as an interactive dark-canvas knowledge graph.',
      tech: ['Python', 'Embeddings', 'React', 'Three.js', 'Vector DB'],
      github: 'https://github.com/yourhandle/nexus-rag', // TODO: Replace
      demoTitle: 'nexus-rag · graph',
      previewImage: '/images/proj-5.webp',
      previewAlt: 'Nexus RAG glowing crimson knowledge graph interface',
      caseStudy: {
        pathLabel: '05 / KNOWLEDGE GRAPH RAG',
        problem:
          'Flat chat interfaces hide how concepts connect across multiple research papers, making deep literature reviews slow and error-prone.',
        whatIBuilt:
          'Combined hybrid vector + keyword retrieval with automated entity extraction rendered as a navigable crimson-on-black node graph.',
        role: 'Built the ingestion pipeline, graph layout logic, and citation viewer.',
        results: [
          'Side-by-side citations verify every synthesized paragraph against source text.',
          'Smooth interactive exploration across hundreds of linked concepts.',
          'Built as a reusable research sandbox for technical documentation.',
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
