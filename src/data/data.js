import profilePhoto from '../assets/profile.jpg';

export const personal = {
  name: "Shaili Vishwakarma",
  role: "3rd-year IT Engineering · TCET Mumbai",
  email: "shailivish7071@gmail.com",
  github: "https://github.com/Shaili-Vishwakarma",
  linkedin: "https://www.linkedin.com/in/shaili-vishwakarma-772b53323",
  twitter: "https://x.com/shailivish7071",
  instagram: "https://www.instagram.com/shaili1203/",
  resume: '/Shaili_Vishwakarma_Resume.pdf',
  photo: profilePhoto,
  bio: [
    "I'm Shaili Vishwakarma, a 3rd-year IT Engineering student at TCET Mumbai — and honestly, I just really love building things that matter.",
    "I've architected Claimora, an enterprise forensic warranty fraud platform with SHA-256 fingerprinting and Spring Boot, built Lakshya (PixxelHack Top 11) using Gemini AI, shipped a production website for an industrial client, trained a clinical AI for EEG classification at 99.85% accuracy, and contributed to open-source at RUXAILAB.",
    "I'm always looking to connect with people who are building something meaningful. Whether it's a collaboration, an internship, or just a good conversation about a hard problem — I'd love to be part of it."
  ],
  tags: ["Open to Opportunities", "Hackathon Builder", "AI/ML Explorer", "Full Stack Developer"]
};

export const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  Frontend: ["React", "Angular", "Next.js", "Three.js", "Framer Motion", "Tailwind CSS", "HTML5", "CSS3"],
  Backend: ["Spring Boot", "Node.js", "Express.js", "FastAPI", "Flask", "LangChain", "LangGraph"],
  Database: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "InfluxDB", "Neo4j"],
  "AI / ML": ["Google Gemini AI", "TensorFlow", "Keras", "Scikit-learn", "SHAP", "Grad-CAM", "OpenAI API"],
  Tools: ["Git", "Docker", "Apache PDFBox", "Tess4J", "Vercel", "Vite", "Socket.io", "Cloudinary"],
};

export const projects = [
  {
    name: "Claimora",
    headline: "Forensic warranty claims investigation and fraud-risk analysis platform.",
    sub: "Enterprise-grade forensic investigation platform engineered to automate warranty fraud detection, accelerate claim triage, and enforce an immutable, append-only chain of custody. Pairs SHA-256 document fingerprinting, Tess4J & Apache PDFBox OCR extraction, and a pluggable 6-rule heuristic risk engine with an interactive Visual Evidence Graph.",
    stack: ["Java 17", "Spring Boot", "Angular", "TypeScript", "PostgreSQL", "Apache PDFBox", "Tess4J", "Docker", "REST API"],
    github: "https://github.com/Shaili-Vishwakarma/Claimora",
    live: null,
    type: "Enterprise Security Platform · Forensic Investigation",
    status: "Active Development · Oct 2026 – Present",
    subheadline: "Claimora turns warranty fraud detection into a transparent forensic science. By pairing cryptographic document fingerprinting (SHA-256), automated OCR extraction (Apache PDFBox & Tess4J), a pluggable multi-heuristic fraud risk engine, and an interactive Visual Evidence Graph, Claimora empowers risk teams to uncover sophisticated cross-claim warranty abuse before payout.",
    features: [
      "Digital Fingerprinting & Deduplication: Hashes evidence documents with SHA-256 upon ingestion to uncover cross-claim re-use and digital invoice/photo tampering across unrelated claims.",
      "Automated OCR Extraction: Tess4J & Apache PDFBox extract serial numbers, purchase dates, invoice numbers, and line items into structured JSON payloads with manual correction audits.",
      "Pluggable Fraud Detection Rules Engine: Evaluates 6 forensic heuristics (Duplicate Invoice, Serial Reuse within 90 days, Date Conflict, Invoice Mismatch, Duplicate Photo, Repair Parts Mismatch) with composite risk scoring (0–100).",
      "Append-Only Investigation Trail: Strict state machine transitions (OPEN → UNDER_INVESTIGATION → RESOLVED/DISMISSED) requiring mandatory justifications; rejects any modification attempt with HTTP 405 Method Not Allowed.",
      "Interactive Visual Evidence Graph: Relational node diagram mapping flagged fraud findings directly to conflicting documents and cross-claim duplicate evidence."
    ]
  },
  {
    name: "Lakshya (लक्ष्य)",
    headline: "AI-powered gamified learning roadmap & execution engine — PixxelHack Top 11.",
    sub: "Turn ambitious goals into clear, gamified daily execution with real-time AI guidance. Built for students and exam aspirants with dynamic AI Island Roadmaps, a grounded Gemini AI study companion (Saathi), smart timetable scheduling, and Pomodoro focus tracking.",
    stack: ["Next.js 16", "TypeScript", "Google Gemini AI", "Supabase", "Tailwind CSS", "Framer Motion", "Recharts", "TipTap"],
    github: "https://github.com/Vidhi-web/Lakshya-pixelhack",
    live: "https://lakshya-pixelhack-nu.vercel.app/",
    type: "AI & Productivity Platform · PixxelHack Finalist",
    status: "Completed & Deployed · Rank 11 National Finalist (August 2026)",
    subheadline: "Built for PixxelHack Webathon (TCET-ACM-SIGITE) and ranked 11th nationwide, Lakshya replaces static to-do lists with an adaptive AI Island Roadmap. Powered by Google Gemini AI and Supabase, it gamifies ambitious academic and career goals into sequential quest milestones, daily adaptive planning, focus tracking, and personalized AI coaching.",
    features: [
      "AI Island Roadmap: Dynamically generates 5–6 sequential phase islands tailored to goal categories (Placements, GATE, UPSC, DSA) with Duolingo-style XP progression, boss levels, and quest rewards.",
      "Saathi AI Study Companion: Real-time contextual assistant powered by Google Gemini with semantic goal mismatch validation and personalized guidance grounded in user streaks and pending tasks.",
      "Daily Planner & Adaptive Schedule: Smart task distribution (max 3/day) across customized sleep/wake hours with on-demand task pull-in and 1-click calendar sync.",
      "Pomodoro Focus Engine & Session Logger: Integrated timer with custom presets, ambient completion alerts, and automated deep-work hour logging to Supabase.",
      "Productivity Analytics: Dream Meter readiness index with interactive Recharts trends, completion area graphs, and TipTap rich-text notes with tagging."
    ]
  },
  {
    name: "Dataknot",
    headline: "Stop silent data failures before they break your analytics or AI.",
    sub: "An active metadata graph that learns how data flows across your stack, auto-generates contracts from real query behavior, and surfaces fixes and PRs when definitions drift — so teams ship fast without silently corrupting downstream systems.",
    stack: ["Data Infrastructure", "Metadata Graph", "Data Contracts", "AI Pipelines"],
    github: null,
    live: null,
    type: "Data Infrastructure Platform · Collaborative Research",
    status: "Research & Ideation · Jan 2026 – Present",
    subheadline: "Every engineering team has the same problem — a column changes quietly in a database, and weeks later a dashboard shows wrong numbers, an AI model hallucinates, and nobody knows when it broke or why. Dataknot is being co-researched as an active metadata graph that learns how data actually flows across your entire stack, auto-generates contracts from real query behavior, and surfaces fixes and pull requests when definitions drift — so teams ship fast without silently corrupting downstream systems.",
    features: [
      "Active metadata graph that continuously maps real data lineage across databases, pipelines, dashboards, and AI models.",
      "Auto-generates data contracts from observed query behavior — no manual schema documentation required.",
      "Drift detection engine that compares live data shape against contracts and surfaces exactly what changed and when.",
      "Automated fix suggestions and pull request generation when column definitions or relationships drift.",
      "Designed as deterministic safety infrastructure for enterprise AI pipelines to prevent silent model degradation."
    ]
  },
  {
    name: "Classic Enterprises",
    headline: "Production-deployed website for an ISO-certified industrial manufacturer.",
    sub: "Freelance client project for a Mumbai-based cable tray and panel manufacturer. Features a serverless enquiry backend, IP-based rate limiting, HTML mailer, and animated product showcases.",
    stack: ["React", "Vite", "Framer Motion", "Node.js", "Vercel Serverless", "Nodemailer"],
    github: "https://github.com/Shaili-Vishwakarma/Classic-Enterprises-",
    live: "https://classic-enterprises.vercel.app",
    type: "Web App · Freelance",
    status: "Completed & Deployed",
    subheadline: "A professional showcase website for Classic Enterprises, an ISO 9001:2015 certified manufacturer of cable trays, poles, and panels. It connects infrastructure and real-estate builders with custom-engineered industrial solutions, offering client project tracking and a secure, rate-limited enquiry portal.",
    features: [
      "Detailed interactive sections for 5 product ranges: Cable Trays, Lighting Poles, Mast Poles, Electrical Panels, and Earthing Solutions — with specs, raw materials, and custom dimension tables.",
      "Secure Vercel Serverless enquiry API with strict input sanitization, CORS restrictions, 10KB size validation, and in-memory IP-based rate limiting to prevent spam.",
      "Gmail SMTP integration via Nodemailer dispatching structured HTML quote summaries directly to the client admin.",
      "Persistent floating action bar for instant WhatsApp chat, direct email, brochure PDF download, and a time-delayed session-controlled quote popup.",
      "Smooth scroll-reveal animations powered by a custom React hook using the native IntersectionObserver API."
    ]
  },
  {
    name: "GuardianTwin",
    headline: "AI-powered digital twin and multi-agent emergency response system.",
    sub: "Coordinates five autonomous AI agents over a live 3D building digital twin to predict fire spread, track occupants, and optimize evacuation routes in real time using LangGraph, GPT-4o, and A* pathfinding.",
    stack: ["Python", "React", "FastAPI", "LangGraph", "LangChain", "Three.js", "MongoDB", "OpenAI API", "Docker"],
    github: "https://github.com/Shaili-Vishwakarma/GuardianTwin",
    live: null,
    type: "Web App · Multi-Agent Simulation",
    status: "Completed (Local)",
    subheadline: "GuardianTwin turns buildings into self-managing responders. Built for emergency services and facility operators, it coordinates five specialized autonomous AI agents sharing a live digital twin to predict fire spread, track occupants, and optimize evacuation routes in real time — eliminating reactive guesswork during crises.",
    features: [
      "Multi-agent LangGraph orchestration wiring five specialized agents (FireSense, TrackSense, RoutePilot, SystemCtrl, CommRelay) that assess threat levels and dispatch tasks collaboratively.",
      "Real-time 3D building navigation with A* pathfinding over a 4-story, 1,600-node / 3,088-connection graph — dynamically steers occupants away from live hazard cost weights.",
      "Cellular-automata fire propagation simulation predicting threat paths and executing safety lockdowns: suppression, elevator recall, and HVAC shutdown.",
      "Iterative learning system storing mission metrics and trajectories in MongoDB Atlas to automatically improve rescue success rates across attempts.",
      "Interactive control room with live 2D/3D dashboard visualizers and an LLM-powered natural language interface for operators to query building status."
    ]
  },
  {
    name: "NeuroGuard AI",
    headline: "1D-CNN based EEG analysis system for neurological disorder detection.",
    sub: "EEG analysis platform using deep learning to detect neurological disorders from 10-channel brain signals. Achieves 99.85% accuracy on 2,132 samples with sub-100ms CPU inference, integrating Grad-CAM and SHAP explainability for clinical decision support.",
    stack: ["Python", "Flask", "TensorFlow", "Keras", "SHAP", "Grad-CAM", "Plotly.js", "Twilio API", "Scikit-learn", "Gunicorn"],
    github: "https://github.com/yadav-arjun/neuroguard-ai",
    live: null,
    type: "Web App · ML Model · API",
    status: "Completed",
    subheadline: "An EEG analysis platform utilizing deep learning to detect neurological disorders from 10-channel brain signals. Achieves 99.85% accuracy on 2,132 samples with sub-100ms CPU inference, integrating Grad-CAM and SHAP explainability to support clinical decision-making.",
    features: [
      "Custom 1D-CNN model for binary and multi-disorder classification from multi-channel EEG inputs — 99.85% accuracy on 2,132 samples.",
      "Sub-100ms CPU inference (~50–100ms), making it suitable for real-time clinical monitoring without GPU requirements.",
      "Dual explainability: 1D Grad-CAM heatmap overlays and Deep SHAP feature attribution to visually highlight the most significant EEG signal windows.",
      "Automated clinical alerts via Twilio SMS/MMS notifications and detailed PDF report emails over Gmail SMTP upon anomaly detection.",
      "Interactive Plotly.js dashboard streaming live 10-channel EEG waveforms with customizable view modes: Default, Avg, Top-3, and Active."
    ]
  },
  {
    name: "Raaही",
    headline: "Full-stack travel discovery, booking, and social companion for India.",
    sub: "A PWA travel platform for Indian travelers centralizing stays, food, local experiences, and real-time chat with hosts, Razorpay payments, interactive OSM maps, and a social stories feed.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "Socket.io", "Razorpay", "Leaflet.js", "Cloudinary", "Docker"],
    github: "https://github.com/Shaili-Vishwakarma/raahi-",
    live: null,
    type: "Web App · Progressive Web App",
    status: "Completed · Configured for AWS Deployment",
    subheadline: "Raaही centralizes stays, food spots, local experiences, and travel needs into one platform for Indian travelers — resolving fragmented travel planning with real-time chat, free OSM geo-routing, Razorpay payments, and a social stories feed.",
    features: [
      "Multi-category listings (Stay, Food, Tourist, Shopping, Emergency, Travel Needs) across Indian cities, filterable by text, category, and geolocation.",
      "Interactive maps via Leaflet.js + OpenStreetMap with free Nominatim geocoding and Overpass API for local business querying — no paid APIs needed.",
      "Booking calendar with real-time total calculations and secure Razorpay payment integration using HMAC-SHA256 signature verification.",
      "Social travel stories feed with photo posts, AJAX likes/comments, and real-time Socket.io chat rooms between travelers and hosts.",
      "PWA with service worker, responsive mobile layout, localStorage-persisted dark mode, and Docker + AWS Elastic Beanstalk deployment config."
    ]
  }
];

export const hackathons = [
  {
    name: "Smart India Hackathon (SIH) 2026",
    organizer: "Ministry of Education & AICTE",
    year: "2026 · Current",
    description: "Selected in TCET internal college rounds and successfully submitted solutions for 2 problem statements (PS), currently advancing through national evaluation."
  },
  {
    name: "PixxelHack Webathon 2026",
    organizer: "TCET-ACM-SIGITE",
    year: "August 2026",
    description: "Ranked 11th nationwide for architecting Lakshya — an AI-powered gamified learning roadmap and execution engine with Google Gemini."
  },
  {
    name: "Smart India Hackathon 2025",
    organizer: "Government of India",
    year: "2025",
    description: "Selected as college-level finalist at one of India's largest national-level hackathons."
  },
  {
    name: "MumbaiHacks 2025",
    organizer: "Mumbai",
    year: "2025",
    description: "Selected as finalist at Mumbai's premier student hackathon."
  },
  {
    name: "eRaksha Hackathon 2025",
    organizer: "IIT Delhi",
    year: "2025",
    description: "Selected and recognized at IIT Delhi's national tech hackathon."
  }
];

export const certifications = [
  {
    name: "PixxelHack Webathon — Rank 11 Finalist & Merit Certificate",
    issuer: "TCET-ACM-SIGITE",
    year: "August 2026",
    link: "#"
  },
  {
    name: "Sigma 8.0 Full Stack Course",
    issuer: "Apna College",
    year: "2025",
    link: "#"
  },
  {
    name: "Industrial Program on AI: Text Classification with TensorFlow",
    issuer: "Personifwy",
    year: "2025",
    link: "#"
  },
  {
    name: "MumbaiHacks 2025 Participation Certificate",
    issuer: "MumbaiHacks",
    year: "2025",
    link: "#"
  },
  {
    name: "National Level Mathematics Olympiad II — Rank 9 at TCET",
    issuer: "NLOM",
    year: "2025",
    link: "#"
  },
  {
    name: "Entrepreneurship Development & Startup Finance",
    issuer: "AXIOS EDIC TCET",
    year: "2025",
    link: "#"
  },
  {
    name: "Model United Nations — Delegate of Denmark, UNHRC",
    issuer: "TCET-MUN",
    year: "2024",
    link: "#"
  }
];

export const experience = [
  {
    role: "Lead Architect & Developer",
    client: "Claimora",
    domain: "Enterprise Security & Digital Forensics",
    duration: "Oct 2026 – Present",
    points: [
      "Architected an evidence-centric warranty fraud investigation platform pairing Java 17, Spring Boot, and Angular",
      "Designed a pluggable 6-rule heuristic fraud detection engine with composite risk scoring and idempotent findings",
      "Engineered SHA-256 cryptographic document fingerprinting and automated OCR extraction using Tess4J and Apache PDFBox",
      "Enforced an immutable, append-only investigation audit trail with HTTP 405 protection against tampering"
    ]
  },
  {
    role: "Open Source Contributor",
    client: "RUXAILAB (Uramaki Lab)",
    domain: "Human-Centered AI & Remote UX Testing",
    duration: "2025",
    points: [
      "Contributed to RUXAILAB — an open-source platform democratizing remote user experience (UX) research and AI-assisted usability testing",
      "Collaborated on toolchains supporting automated heuristic evaluations, participant feedback modules, and WCAG-compliant accessibility testing",
      "Participated in open-source discussions, issue triage, and code contributions adhering to international open-source community standards"
    ]
  },
  {
    role: "Freelance Web Developer",
    client: "Classic Enterprises, Mumbai",
    domain: "Industrial Manufacturing",
    duration: "March 2026",
    points: [
      "Designed and deployed a full production website for an ISO 9001:2015 certified manufacturer",
      "Built a serverless enquiry backend on Vercel with input sanitization and IP-based rate limiting",
      "Integrated Nodemailer SMTP for structured HTML quote emails to client admin",
      "Implemented animated product showcases for 5 product ranges using Framer Motion"
    ]
  },
  {
    role: "Independent Researcher",
    client: "Self-Initiated",
    domain: "AI/ML & Data Infrastructure",
    duration: "2025 – Present",
    points: [
      "Researching and building NeuroGuard AI — a 1D-CNN based EEG analysis system achieving 99.85% accuracy on neurological disorder detection with sub-100ms CPU inference",
      "Integrating Grad-CAM and SHAP explainability layers to make deep learning predictions interpretable for clinical use",
      "Co-researching Dataknot — a metadata graph platform concept for detecting silent data drift and auto-generating data contracts across enterprise AI pipelines (Jan 2026 – Present)",
      "Validating core architecture, enforcement mechanisms, and real-world problem fit through research and peer literature review"
    ]
  }
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Thakur College of Engineering & Technology (TCET), Mumbai",
    duration: "2024 – 2028",
    standing: "3rd Year",
    grade: "CGPA: 9.06",
    highlights: [
      "Coursework in Data Structures, Algorithms, DBMS, OS, Computer Networks, AI/ML",
      "Active member of technical clubs and college hackathon teams",
      "Rank 9 at National Level Mathematics Olympiad II within TCET"
    ]
  }
];

export const timeline = [
  {
    id: "claimora",
    period: "Oct 2026 – Current",
    year: "2026–Present",
    category: "Flagship Platform",
    badge: "Active",
    questNumber: "QUEST // 01",
    questType: "ACTIVE QUEST",
    xp: "+450 XP",
    loot: "SHA-256 Forensics Engine · HTTP 405 Audit Trail",
    title: "Claimora — Forensic Warranty Fraud Analysis Platform",
    role: "Lead Architect & Full Stack Developer",
    organization: "Enterprise Digital Forensics",
    summary: "Architected an evidence-centric digital forensics platform designed to detect cross-claim warranty fraud and enforce an immutable chain of custody. Features cryptographic SHA-256 document deduplication, automated OCR extraction via Apache PDFBox & Tess4J, a 6-rule heuristic risk engine, and an interactive Visual Evidence Graph with append-only HTTP 405 audit safeguards.",
    stack: ["Java 17", "Spring Boot", "Angular", "TypeScript", "PostgreSQL", "Tess4J", "Apache PDFBox", "Docker"],
    type: "project",
    link: "/projects",
    linkType: "internal",
    linkText: "View Project Specs",
    icon: "shield",
    active: true,
    highlightMetric: "6 Heuristic Rules · SHA-256 Fingerprinting"
  },
  {
    id: "sih-2026",
    period: "2026 · Current",
    year: "2026",
    category: "National Hackathon",
    badge: "Active · Internal Round Selected",
    questNumber: "QUEST // 02",
    questType: "ACTIVE QUEST",
    xp: "+350 XP",
    loot: "2 PS Submissions · Internal Round Clear",
    title: "Smart India Hackathon (SIH) 2026",
    role: "Core Developer & Problem Solver",
    organization: "Ministry of Education & AICTE",
    summary: "Selected in TCET internal college rounds for Smart India Hackathon 2026. Successfully engineered and submitted comprehensive solutions for 2 problem statements (PS), currently advancing through the national-level evaluation track.",
    stack: ["SIH 2026", "2 Problem Statements", "National Evaluation", "Rapid Prototyping"],
    type: "hackathon",
    link: "/achievements",
    linkType: "internal",
    linkText: "View Hackathons",
    icon: "trophy",
    active: true,
    highlightMetric: "Selected in Internal Rounds · 2 PS Submitted"
  },
  {
    id: "lakshya",
    period: "August 2026",
    year: "2026",
    category: "PixxelHack · Rank 11",
    badge: "Top 11 Finalist",
    questNumber: "QUEST // 03",
    questType: "BOSS BATTLE",
    xp: "+450 XP",
    loot: "Rank 11 Nationwide Trophy · Gemini Island Roadmap",
    title: "Lakshya (लक्ष्य) — AI Learning Roadmap Engine",
    role: "Full Stack & AI Engineer",
    organization: "PixxelHack Webathon (TCET-ACM-SIGITE)",
    summary: "Ranked 11th nationwide for architecting an AI-powered gamified learning and execution platform. Replaces static to-do lists with dynamic Gemini AI Island Roadmaps, a grounded Saathi AI study assistant, smart timetable distribution (max 3/day to prevent burnout), and automated Pomodoro session tracking in Supabase.",
    stack: ["Next.js 16", "TypeScript", "Google Gemini AI", "Supabase", "Tailwind CSS", "Recharts", "TipTap"],
    type: "hackathon",
    link: "https://lakshya-pixelhack-nu.vercel.app/",
    linkType: "external",
    linkText: "Live Demo",
    secondaryLink: "https://github.com/Vidhi-web/Lakshya-pixelhack",
    secondaryLinkText: "GitHub Repo",
    icon: "award",
    active: false,
    highlightMetric: "Rank 11 Nationwide · Merit Certificate"
  },
  {
    id: "classic-enterprises",
    period: "March 2026",
    year: "2026",
    category: "Production Client",
    badge: "Shipped & Live",
    questNumber: "QUEST // 04",
    questType: "SHIPPED",
    xp: "+300 XP",
    loot: "Production Deployment · Vercel Serverless Suite",
    title: "Classic Enterprises — Industrial Manufacturer Website",
    role: "Freelance Full Stack Developer",
    organization: "Classic Enterprises, Mumbai",
    summary: "Delivered an end-to-end production web showcase for an ISO 9001:2015 certified cable tray manufacturer. Built a secure Vercel Serverless enquiry API with in-memory IP rate limiting, input sanitization, Nodemailer HTML mailer, and interactive specification showcases.",
    stack: ["React", "Vite", "Node.js", "Vercel Serverless", "Nodemailer", "Framer Motion"],
    type: "client",
    link: "https://classic-enterprises.vercel.app",
    linkType: "external",
    linkText: "Visit Live Site",
    icon: "briefcase",
    active: false,
    highlightMetric: "ISO 9001:2015 Manufacturer"
  },
  {
    id: "dataknot",
    period: "Jan 2026 – Current",
    year: "2026–Present",
    category: "Data Infrastructure",
    badge: "Research",
    questNumber: "QUEST // 05",
    questType: "ACTIVE QUEST",
    xp: "+280 XP",
    loot: "Data Contract Lineage Engine · Silent Failure Trap",
    title: "Dataknot — Active Metadata & Data Contract Graph",
    role: "Co-Researcher",
    organization: "Collaborative Research",
    summary: "Researching an active metadata graph platform that continuously learns query behavior across enterprise data stacks to auto-generate data contracts and flag silent schema drift before AI models or analytics corrupt.",
    stack: ["Data Lineage", "Metadata Graph", "Data Contracts", "Enterprise AI Safety"],
    type: "project",
    link: "/projects",
    linkType: "internal",
    linkText: "View Project Specs",
    icon: "database",
    active: true,
    highlightMetric: "Silent Drift Detection Engine"
  },
  {
    id: "hackathons-cluster",
    period: "2025 – 2026",
    year: "2025–2026",
    category: "National Hackathons",
    badge: "5x Finalist",
    questNumber: "QUEST // 06",
    questType: "ARENA",
    xp: "+400 XP",
    loot: "5x National Finalist Medals across India",
    title: "National Hackathon Finalist Track",
    role: "Competitive Finalist & Builder",
    organization: "SIH (2025 & 2026) · MumbaiHacks · eRaksha · PixxelHack",
    summary: "Selected as finalist across premier national competitive hackathons: Smart India Hackathon 2026 (Internal Rounds selected, 2 PS submitted), SIH 2025 (College Finalist), MumbaiHacks, eRaksha (IIT Delhi), and PixxelHack (Rank 11 Nationwide).",
    stack: ["Smart India Hackathon", "MumbaiHacks", "IIT Delhi eRaksha", "PixxelHack"],
    type: "hackathon",
    link: "/achievements",
    linkType: "internal",
    linkText: "View All Honors",
    icon: "trophy",
    active: true,
    highlightMetric: "SIH '26 (2 PS), PixxelHack Top 11"
  },
  {
    id: "neuroguard",
    period: "2025",
    year: "2025",
    category: "Deep Learning Research",
    badge: "99.85% Accuracy",
    questNumber: "QUEST // 07",
    questType: "RESEARCH LAB",
    xp: "+350 XP",
    loot: "99.85% Accurate 1D-CNN · Grad-CAM Heatmaps",
    title: "NeuroGuard AI — EEG Neurological Analysis",
    role: "Independent ML Researcher",
    organization: "Clinical AI Research",
    summary: "Engineered a custom 1D-CNN deep learning model classifying neurological conditions from 10-channel EEG brainwave signals. Attained 99.85% accuracy on 2,132 samples with sub-100ms CPU inference, integrating Grad-CAM and SHAP attribution for clinical transparency.",
    stack: ["Python", "Flask", "TensorFlow", "Grad-CAM", "SHAP", "Plotly.js", "Twilio"],
    type: "project",
    link: "https://github.com/yadav-arjun/neuroguard-ai",
    linkType: "external",
    linkText: "GitHub Repository",
    icon: "brain",
    active: false,
    highlightMetric: "99.85% Accuracy · Sub-100ms CPU Inference"
  },
  {
    id: "guardiantwin",
    period: "2025",
    year: "2025",
    category: "Multi-Agent AI",
    badge: "5 Autonomous Agents",
    questNumber: "QUEST // 08",
    questType: "AI SIMULATION",
    xp: "+320 XP",
    loot: "Five-Agent LangGraph System · 3D Digital Twin",
    title: "GuardianTwin — 3D Emergency Digital Twin",
    role: "Systems Developer",
    organization: "AI Simulation Lab",
    summary: "Orchestrated 5 autonomous AI agents over a real-time 3D building digital twin. Utilized LangGraph and A* pathfinding across a 1,600-node graph to predict cellular-automata fire spread and steer occupants away from dynamic hazard zones.",
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "Three.js", "MongoDB", "Docker"],
    type: "project",
    link: "https://github.com/Shaili-Vishwakarma/GuardianTwin",
    linkType: "external",
    linkText: "GitHub Repository",
    icon: "cube",
    active: false,
    highlightMetric: "LangGraph Multi-Agent · Three.js 3D Twin"
  },
  {
    id: "ruxailab",
    period: "2025",
    year: "2025",
    category: "Open Source",
    badge: "Contributor",
    questNumber: "QUEST // 09",
    questType: "OPEN WORLD",
    xp: "+280 XP",
    loot: "Global Usability & Accessibility Modules",
    title: "RUXAILAB Open Source Contribution",
    role: "Open Source Contributor",
    organization: "RUXAILAB (Remote User Experience AI Lab)",
    summary: "Contributed to RUXAILAB's open-source human-centered AI evaluation suite. Supported development on remote usability testing toolchains, automated heuristic evaluation modules, and WCAG-compliant accessibility inspection systems for global UX research.",
    stack: ["Vue.js", "Open Source", "Human-Centered AI", "Accessibility", "UX Research"],
    type: "opensource",
    link: "https://github.com/ruxailab",
    linkType: "external",
    linkText: "Organization Profile",
    icon: "code",
    active: false,
    highlightMetric: "Global Usability Lab Contribution"
  },
  {
    id: "education",
    period: "2024 – 2028",
    year: "2024–2028",
    category: "Academic Foundation",
    badge: "CGPA 9.06",
    questNumber: "QUEST // 10",
    questType: "ACADEMY",
    xp: "+500 XP",
    loot: "Dean's List Excellence · Rank 9 NLOM Olympiad",
    title: "B.Tech in Information Technology",
    role: "3rd-Year Undergraduate · Rank 9 NLOM",
    organization: "Thakur College of Engineering & Technology (TCET), Mumbai",
    summary: "Pursuing B.Tech in IT with a 9.06 CGPA. Core focus in Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and AI/ML. Ranked 9th at the National Level Mathematics Olympiad II.",
    stack: ["Algorithms", "Data Structures", "System Design", "DBMS", "Mathematics"],
    type: "education",
    link: "/about",
    linkType: "internal",
    linkText: "About Background",
    icon: "graduation",
    active: true,
    highlightMetric: "9.06 CGPA · Rank 9 Olympiad"
  }
];
