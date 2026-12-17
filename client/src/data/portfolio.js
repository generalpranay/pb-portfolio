// Single source of truth for everything shown on the PranayOS desktop.
// api/projects.js and server/routes/projects.js serve the same PROJECTS list.

export const PROFILE = {
  name: 'Pranay Bhalsod',
  role: 'Software Developer',
  location: 'Calgary, AB',
  email: 'bhalsodph@gmail.com',
  phone: '(825) 523-8377',
  phoneHref: 'tel:+18255238377',
  linkedin: 'https://www.linkedin.com/in/pranaybhalsod',
  github: 'https://github.com/generalpranay',
  githubUser: 'generalpranay',
  site: 'https://pranaybhalsod.com',
  resume: '/Pranay-Bhalsod-Resume.pdf',
  status: 'Open to work: Calgary, remote, or relocation (Canada & abroad)',
  summary:
    'Full-stack and mobile developer who builds systems end to end, from Kafka pipelines and Spring Boot APIs to Flutter and Expo apps. I use AI-assisted development as a deliberate part of how I ship, and I back it with tests, load checks and clean handoffs.',
  facts: [
    ['Status', 'Open to work: Calgary, remote, or relocation (Canada & abroad)'],
    ['Currently', 'Freelance WordPress Engineer at Sathu United Inc., and building SteadyView'],
    ['Education', 'SAIT Software Development diploma, graduated Nov 2025 (GPA 3.4)'],
    ['Certifications', 'AZ-900 and IBM Java Developer in progress; HackerRank Spring Boot REST API and SQL'],
    ['Background', '~2 years of IT support: service desk in India and IT support in Canada'],
  ],
};

export const NEWS = `WHAT'S NEW — December 2026
==========================

[+] Graduated SAIT Software Development (Nov 2025, GPA 3.4)
[+] Freelance WordPress Engineer @ Sathu United (Jun 2026 – now)
[+] Building SteadyView: a book reader with an opt-in screen gimbal for reading on the move
[+] Shipped Log-to-Insight (May 2026) plus its own test suite (Jun 2026)
[+] AI Life Planner rebuilt: React/TS + deterministic Python engines + Flutter
[+] New portfolio: you're looking at it
[+] Résumé now downloadable as a PDF (Résumé.doc → Download)
[~] In progress: AZ-900, IBM Java Developer
[✓] HackerRank: Spring Boot REST API, SQL

Open to: Calgary · remote · relocation_`;

export const PROJECTS = [
  {
    id: 'steadyview',
    title: 'SteadyView',
    org: 'Personal Project',
    type: 'Mobile Developer',
    period: '2026 – Present',
    status: 'In progress',
    isNew: true,
    description:
      'A complete book reader for Android and iOS (import your own EPUB and PDF files) with an opt-in screen gimbal: turn it on and the page holds steady while you read on a moving bus. When the phone is still, the page does not move at all.',
    impact: [
      'Started after trying to read on a shaky bus ride on vacation',
      'Familiar reader UI with progress bar and menus',
      'Stabilization is a feature you switch on, never always-on',
      'Launching on the App Store and Google Play soon',
    ],
    tags: ['Expo / React Native', 'JavaScript', 'AI-assisted development'],
    link: null,
  },
  {
    id: 'log-to-insight',
    title: 'Log-to-Insight Observability Platform',
    org: 'Personal Project',
    type: 'Backend Engineer',
    period: 'Oct 2025 – May 2026',
    status: 'Completed',
    isNew: false,
    description:
      'A distributed observability platform: logs stream through Kafka with exactly-once semantics into an Elasticsearch hot tier and an AWS S3/Glacier cold archive, with a sliding-window anomaly detector, OpenTelemetry tracing and live Grafana dashboards.',
    impact: [
      'Kafka exactly-once pipeline with a dead-letter queue for failed messages',
      'Real-time React dashboard over WebSockets (STOMP/SockJS) instead of polling',
      'JWT authentication with Spring Security and BCrypt',
      'Infrastructure as code with Terraform, deployed with Helm on Kubernetes',
    ],
    tags: [
      'Java', 'Spring Boot', 'Kafka', 'Elasticsearch', 'InfluxDB', 'AWS (S3 / Glacier)',
      'OpenTelemetry', 'Prometheus', 'Grafana', 'Terraform', 'Kubernetes / Helm', 'Docker',
      'WebSockets', 'JWT / Spring Security', 'React', 'REST APIs',
    ],
    link: null,
  },
  {
    id: 'log-to-insight-tests',
    title: 'Log-to-Insight Test Suite',
    org: 'Personal Project',
    type: 'Test Engineer',
    period: 'May – Jun 2026',
    status: 'Completed',
    isNew: true,
    description:
      'A standalone repo that proves the platform holds up under load: load, API, unit and end-to-end checks.',
    impact: [
      'k6 load tests across four scenarios, tracking p50/p95/p99 latency',
      'Postman API test collections',
      'JUnit unit and integration tests',
      'End-to-end pipeline validation',
    ],
    tags: ['k6', 'JUnit', 'Postman', 'Java'],
    link: null,
  },
  {
    id: 'ai-life-planner',
    title: 'AI Life Planner',
    org: 'Personal Project',
    type: 'Full-Stack Developer',
    period: 'Oct 2025 – Present',
    status: 'In progress',
    isNew: false,
    description:
      'A cross-platform productivity app that plans your days. Custom deterministic engines handle behaviour, task parsing and scheduling; the LLM is used only where it earns its place, generating tasks when a goal is created.',
    impact: [
      'behavior_engine, task_parser and scheduler written as deterministic Python engines',
      'Web app in React/TypeScript, mobile app in Flutter',
      'Next up: Goal Planner, predictive risk detection, energy-based scheduling, chat layer',
    ],
    tags: [
      'React', 'TypeScript', 'Node.js / Express', 'Python', 'OpenAI API', 'LLM integration',
      'Flutter', 'Dart', 'Docker',
    ],
    link: null,
  },
  {
    id: 'century21',
    title: 'Enterprise Real Estate Platform',
    org: 'Century 21 Canada',
    type: 'Full-Stack Developer',
    period: 'Jan – Sep 2025',
    status: 'Completed',
    isNew: false,
    description:
      'Web and mobile apps for a real estate network, built as a capstone that turned into a paid engagement. I was the only student retained past graduation.',
    impact: [
      'Only student retained past graduation: capstone extended into a paid engagement',
      '~35% faster API response times',
      'Angular web app and Flutter mobile app on a Spring Boot REST API',
      'Real-time property sync with Firestore listeners',
    ],
    tags: [
      'Angular', 'TypeScript', 'Flutter', 'Dart', 'Spring Boot', 'Java', 'Firestore',
      'REST APIs', 'JWT / Spring Security',
    ],
    link: null,
  },
  {
    id: 'housing',
    title: 'Housing Management System',
    org: 'Frog Lake First Nations Housing Services',
    type: 'Software Developer (volunteer contract)',
    period: '2024 · ~4 months',
    status: 'Completed',
    isNew: false,
    description:
      'Replaced manual housing workflows with a database-backed system and dashboard for housing coordinators.',
    impact: [
      '~60% less processing time',
      '300+ records migrated',
      'Handed off to an external team with no rework',
    ],
    tags: ['PostgreSQL', 'SQL', 'ETL pipelines'],
    link: null,
  },
  {
    id: 'ai-translator',
    title: 'AI Translation & Summary Extension',
    org: 'Chrome Extension',
    type: 'AI Integration Developer',
    period: 'Mar – Aug 2025',
    status: 'Completed',
    isNew: false,
    description:
      'A Chrome extension for real-time translation and summarization of what you are reading.',
    impact: ['Azure Cognitive Services for translation', 'OpenAI for summarization'],
    tags: ['JavaScript', 'Azure Cognitive Services', 'OpenAI API', 'Node.js / Express'],
    link: null,
  },
  {
    id: 'periodic-table',
    title: 'Periodic Table: 2D → 3D → 4D',
    org: 'Side Project',
    type: 'Creative Coding',
    period: 'Side project',
    status: 'Completed',
    isNew: false,
    description:
      'Three interactive periodic tables, each more ambitious: a 2D table, a 3D Three.js version, and a "4D" version that projects a sine-wave W axis.',
    impact: ['2D interactive table', '3D scene in Three.js', '4D projection with an animated W axis'],
    tags: ['JavaScript', 'Three.js', 'HTML & CSS'],
    link: null,
  },
  {
    id: 'pranayos',
    title: 'PranayOS Portfolio',
    org: 'This website',
    type: 'Full-Stack Developer',
    period: 'Dec 2026',
    status: 'Live',
    isNew: true,
    description:
      'This site: a retro desktop with draggable windows, built in React with Vite, plus serverless API routes for projects, GitHub activity and the contact form.',
    impact: [
      'Draggable, focusable windows with a working taskbar and Start menu',
      'Contact form sends email through a rate-limited serverless function',
      'Live GitHub repo feed with server-side caching',
    ],
    tags: ['React', 'JavaScript', 'HTML & CSS', 'Node.js / Express', 'REST APIs', 'Vercel / Railway'],
    link: 'https://github.com/generalpranay',
  },
];

// Skill tabs. "note" covers experience that isn't a listed project.
export const SKILL_TABS = [
  {
    id: 'languages', label: 'Languages',
    skills: [
      { name: 'Java' }, { name: 'TypeScript' }, { name: 'JavaScript' }, { name: 'Python' },
      { name: 'SQL' }, { name: 'Dart' }, { name: 'C#', note: 'SAIT coursework (.NET)' },
    ],
  },
  {
    id: 'frontend', label: 'Front end & Mobile',
    skills: [
      { name: 'React' }, { name: 'Angular' }, { name: 'Flutter' }, { name: 'Expo / React Native' },
      { name: 'Three.js' }, { name: 'HTML & CSS' },
    ],
  },
  {
    id: 'backend', label: 'Back end & APIs',
    skills: [
      { name: 'Spring Boot' }, { name: 'Node.js / Express' }, { name: 'REST APIs' }, { name: 'Kafka' },
      { name: 'WebSockets' }, { name: 'JWT / Spring Security' }, { name: '.NET', note: 'SAIT coursework' },
    ],
  },
  {
    id: 'data', label: 'Data',
    skills: [
      { name: 'PostgreSQL' }, { name: 'Elasticsearch' }, { name: 'InfluxDB' }, { name: 'Firestore' },
      { name: 'MS SQL Server', note: 'SAIT coursework' }, { name: 'ETL pipelines' },
    ],
  },
  {
    id: 'cloud', label: 'Cloud & DevOps',
    skills: [
      { name: 'Docker' }, { name: 'Kubernetes / Helm' }, { name: 'Terraform' }, { name: 'AWS (S3 / Glacier)' },
      { name: 'Azure', note: 'AZ-900 in progress' }, { name: 'Vercel / Railway' },
    ],
  },
  {
    id: 'testing', label: 'Testing & Observability',
    skills: [
      { name: 'k6' }, { name: 'JUnit' }, { name: 'Postman' },
      { name: 'OpenTelemetry' }, { name: 'Prometheus' }, { name: 'Grafana' },
    ],
  },
  {
    id: 'ai', label: 'AI',
    skills: [
      { name: 'OpenAI API' }, { name: 'Azure Cognitive Services' }, { name: 'LLM integration' },
      { name: 'AI-assisted development', note: 'Part of how I build every day' },
    ],
  },
  {
    id: 'it', label: 'IT & Web',
    skills: [
      { name: 'WordPress', note: 'Freelance WordPress Engineer, Sathu United (Jun 2026 – now)' },
      { name: 'IT support / service desk', note: 'EEC, India (2023 – 2024) and IT support in Canada' },
      { name: 'PC builds & networking', note: 'Hardware, Ethernet cabling, system and server installs' },
    ],
  },
  {
    id: 'certs', label: 'Certifications',
    skills: [
      { name: 'Microsoft AZ-900', note: 'In progress' },
      { name: 'IBM Java Developer', note: 'In progress' },
      { name: 'HackerRank: Spring Boot REST API', note: 'Completed' },
      { name: 'HackerRank: SQL', note: 'Completed' },
      { name: 'SAIT Diploma, Software Development', note: 'Nov 2025, GPA 3.4' },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Freelance WordPress Engineer',
    company: 'Sathu United Incorporated',
    period: 'Jun 2026 – Present',
    type: 'Part-time',
    bullets: ['Build and maintain the company’s WordPress websites'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Century 21 Canada',
    period: 'Jan – Sep 2025',
    type: 'Capstone extended to a paid engagement',
    bullets: [
      'Only student retained past graduation',
      'Improved API response times by ~35%',
      'Angular web app and Flutter mobile app on a Spring Boot REST API with real-time Firestore sync',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Frog Lake First Nations Housing Services',
    period: '2024 · ~4 months',
    type: 'Volunteer contract',
    bullets: [
      'Cut housing-record processing time by ~60% across 300+ records',
      'Handed off to an external team with no rework needed',
    ],
  },
  {
    role: 'IT Service Desk',
    company: 'EEC, India',
    period: '2023 – 2024',
    type: 'Full-time',
    bullets: ['Managed IT support across 4 offices', 'Resolved hardware, software and network issues for staff'],
  },
];

export const EDUCATION = {
  title: 'Diploma, Software Development',
  school: 'SAIT — Southern Alberta Institute of Technology',
  period: 'Jan 2024 – Nov 2025',
  detail: 'GPA 3.4 · Databases, REST APIs, systems analysis, .NET, Agile delivery',
};

// Which projects list a given skill.
export function projectsForSkill(name) {
  return PROJECTS.filter((p) => p.tags.includes(name));
}
