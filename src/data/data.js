import profilePhoto from '../assets/profile.jpg';
import resumePDF from '../assets/Shaili_Vishwakarma_Resume.pdf';

export const personal = {
  name: "Shaili Vishwakarma",
  role: "IT Engineering Student at TCET Mumbai",
  email: "shailivish7071@gmail.com",
  github: "https://github.com/Shaili-Vishwakarma",
  linkedin: "https://www.linkedin.com/in/shaili-vishwakarma-772b53323",
  twitter: "https://x.com/shailivish7071",
  instagram: "https://www.instagram.com/shaili1203/",
  resume: resumePDF,
  photo: profilePhoto,
  bio: [
    "I'm Shaili Vishwakarma, a 3rd-year IT Engineering student at TCET Mumbai — and honestly, I just really love building things that matter.",
    "I've shipped a production website for a real client, built a clinical AI that detects neurological disorders from brainwave signals at 99.85% accuracy, put together a multi-agent emergency response system with a live 3D digital twin, and I'm currently deep in research on data infrastructure that stops silent failures before they break AI pipelines.",
    "I'm always looking to connect with people who are building something meaningful. Whether it's a collaboration, an internship, or just a good conversation about a hard problem — I'd love to be part of it."
  ],
  tags: ["Open to Opportunities", "Hackathon Builder", "AI/ML Explorer", "Full Stack Developer"]
}

export const skills = {
  Languages: ["Python", "JavaScript", "C++", "Java"],
  Frontend: ["React", "Three.js", "Framer Motion", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "FastAPI", "Flask", "LangChain", "LangGraph"],
  Database: ["MongoDB", "PostgreSQL", "MySQL", "InfluxDB", "Neo4j"],
  "AI / ML": ["TensorFlow", "Keras", "Scikit-learn", "SHAP", "OpenAI API"],
  Tools: ["Git", "Docker", "Vercel", "Vite", "Socket.io", "Cloudinary"],
}

export const projects = [
  {
    name: "Dataknot",
    headline: "Stop silent data failures before they break your analytics or AI.",
    sub: "An active metadata graph that learns how data flows across your stack, auto-generates contracts from real query behavior, and surfaces fixes and PRs when definitions drift — so teams ship fast without silently corrupting downstream systems.",
    stack: ["Data Infrastructure", "Metadata Graph", "Data Contracts", "AI Pipelines"],
    github: null,
    live: null,
    type: "Data Infrastructure Platform · Collaborative Research",
    status: "Research & Ideation",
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
]

export const hackathons = [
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
]

export const certifications = [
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
]

export const experience = [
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
      "Co-researching Dataknot — a metadata graph platform concept for detecting silent data drift and auto-generating data contracts across enterprise AI pipelines",
      "Validating core architecture, enforcement mechanisms, and real-world problem fit through research and peer literature review"
    ]
  }
]

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Thakur College of Engineering & Technology (TCET), Mumbai",
    duration: "2023 – 2027",
    grade: "CGPA: 9.06",
    highlights: [
      "Coursework in Data Structures, Algorithms, DBMS, OS, Computer Networks, AI/ML",
      "Active member of technical clubs and college hackathon teams",
      "Rank 9 at National Level Mathematics Olympiad II within TCET"
    ]
  }
]
