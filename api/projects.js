// Generated from client/src/data/portfolio.js — keep the two in sync.
const PROJECTS = [
  {
    "id": 1,
    "slug": "steadyview",
    "number": "01",
    "title": "SteadyView",
    "org": "Personal Project",
    "period": "2026 – Present",
    "type": "Mobile Developer",
    "status": "In progress",
    "isNew": true,
    "description": "A complete book reader for Android and iOS (import your own EPUB and PDF files) with an opt-in screen gimbal: turn it on and the page holds steady while you read on a moving bus. When the phone is still, the page does not move at all.",
    "impact": [
      "Started after trying to read on a shaky bus ride on vacation",
      "Familiar reader UI with progress bar and menus",
      "Stabilization is a feature you switch on, never always-on",
      "Launching on the App Store and Google Play soon"
    ],
    "tags": [
      "Expo / React Native",
      "JavaScript",
      "AI-assisted development"
    ],
    "link": null
  },
  {
    "id": 2,
    "slug": "log-to-insight",
    "number": "02",
    "title": "Log-to-Insight Observability Platform",
    "org": "Personal Project",
    "period": "Oct 2025 – May 2026",
    "type": "Backend Engineer",
    "status": "Completed",
    "isNew": false,
    "description": "A distributed observability platform: logs stream through Kafka with exactly-once semantics into an Elasticsearch hot tier and an AWS S3/Glacier cold archive, with a sliding-window anomaly detector, OpenTelemetry tracing and live Grafana dashboards.",
    "impact": [
      "Kafka exactly-once pipeline with a dead-letter queue for failed messages",
      "Real-time React dashboard over WebSockets (STOMP/SockJS) instead of polling",
      "JWT authentication with Spring Security and BCrypt",
      "Infrastructure as code with Terraform, deployed with Helm on Kubernetes"
    ],
    "tags": [
      "Java",
      "Spring Boot",
      "Kafka",
      "Elasticsearch",
      "InfluxDB",
      "AWS (S3 / Glacier)",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Terraform",
      "Kubernetes / Helm",
      "Docker",
      "WebSockets",
      "JWT / Spring Security",
      "React",
      "REST APIs"
    ],
    "link": null
  },
  {
    "id": 3,
    "slug": "log-to-insight-tests",
    "number": "03",
    "title": "Log-to-Insight Test Suite",
    "org": "Personal Project",
    "period": "May – Jun 2026",
    "type": "Test Engineer",
    "status": "Completed",
    "isNew": true,
    "description": "A standalone repo that proves the platform holds up under load: load, API, unit and end-to-end checks.",
    "impact": [
      "k6 load tests across four scenarios, tracking p50/p95/p99 latency",
      "Postman API test collections",
      "JUnit unit and integration tests",
      "End-to-end pipeline validation"
    ],
    "tags": [
      "k6",
      "JUnit",
      "Postman",
      "Java"
    ],
    "link": null
  },
  {
    "id": 4,
    "slug": "ai-life-planner",
    "number": "04",
    "title": "AI Life Planner",
    "org": "Personal Project",
    "period": "Oct 2025 – Present",
    "type": "Full-Stack Developer",
    "status": "In progress",
    "isNew": false,
    "description": "A cross-platform productivity app that plans your days. Custom deterministic engines handle behaviour, task parsing and scheduling; the LLM is used only where it earns its place, generating tasks when a goal is created.",
    "impact": [
      "behavior_engine, task_parser and scheduler written as deterministic Python engines",
      "Web app in React/TypeScript, mobile app in Flutter",
      "Next up: Goal Planner, predictive risk detection, energy-based scheduling, chat layer"
    ],
    "tags": [
      "React",
      "TypeScript",
      "Node.js / Express",
      "Python",
      "OpenAI API",
      "LLM integration",
      "Flutter",
      "Dart",
      "Docker"
    ],
    "link": null
  },
  {
    "id": 5,
    "slug": "century21",
    "number": "05",
    "title": "Enterprise Real Estate Platform",
    "org": "Century 21 Canada",
    "period": "Jan – Sep 2025",
    "type": "Full-Stack Developer",
    "status": "Completed",
    "isNew": false,
    "description": "Web and mobile apps for a real estate network, built as a capstone that turned into a paid engagement. I was the only student retained past graduation.",
    "impact": [
      "Only student retained past graduation: capstone extended into a paid engagement",
      "~35% faster API response times",
      "Angular web app and Flutter mobile app on a Spring Boot REST API",
      "Real-time property sync with Firestore listeners"
    ],
    "tags": [
      "Angular",
      "TypeScript",
      "Flutter",
      "Dart",
      "Spring Boot",
      "Java",
      "Firestore",
      "REST APIs",
      "JWT / Spring Security"
    ],
    "link": null
  },
  {
    "id": 6,
    "slug": "housing",
    "number": "06",
    "title": "Housing Management System",
    "org": "Frog Lake First Nations Housing Services",
    "period": "2024 · ~4 months",
    "type": "Software Developer (volunteer contract)",
    "status": "Completed",
    "isNew": false,
    "description": "Replaced manual housing workflows with a database-backed system and dashboard for housing coordinators.",
    "impact": [
      "~60% less processing time",
      "300+ records migrated",
      "Handed off to an external team with no rework"
    ],
    "tags": [
      "PostgreSQL",
      "SQL",
      "ETL pipelines"
    ],
    "link": null
  },
  {
    "id": 7,
    "slug": "ai-translator",
    "number": "07",
    "title": "AI Translation & Summary Extension",
    "org": "Chrome Extension",
    "period": "Mar – Aug 2025",
    "type": "AI Integration Developer",
    "status": "Completed",
    "isNew": false,
    "description": "A Chrome extension for real-time translation and summarization of what you are reading.",
    "impact": [
      "Azure Cognitive Services for translation",
      "OpenAI for summarization"
    ],
    "tags": [
      "JavaScript",
      "Azure Cognitive Services",
      "OpenAI API",
      "Node.js / Express"
    ],
    "link": null
  },
  {
    "id": 8,
    "slug": "periodic-table",
    "number": "08",
    "title": "Periodic Table: 2D → 3D → 4D",
    "org": "Side Project",
    "period": "Side project",
    "type": "Creative Coding",
    "status": "Completed",
    "isNew": false,
    "description": "Three interactive periodic tables, each more ambitious: a 2D table, a 3D Three.js version, and a \"4D\" version that projects a sine-wave W axis.",
    "impact": [
      "2D interactive table",
      "3D scene in Three.js",
      "4D projection with an animated W axis"
    ],
    "tags": [
      "JavaScript",
      "Three.js",
      "HTML & CSS"
    ],
    "link": null
  },
  {
    "id": 9,
    "slug": "pranayos",
    "number": "09",
    "title": "PranayOS Portfolio",
    "org": "This website",
    "period": "Dec 2026",
    "type": "Full-Stack Developer",
    "status": "Live",
    "isNew": true,
    "description": "This site: a retro desktop with draggable windows, built in React with Vite, plus serverless API routes for projects, GitHub activity and the contact form.",
    "impact": [
      "Draggable, focusable windows with a working taskbar and Start menu",
      "Contact form sends email through a rate-limited serverless function",
      "Live GitHub repo feed with server-side caching"
    ],
    "tags": [
      "React",
      "JavaScript",
      "HTML & CSS",
      "Node.js / Express",
      "REST APIs",
      "Vercel / Railway"
    ],
    "link": "https://github.com/generalpranay"
  }
];

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  return res.json(PROJECTS);
}
