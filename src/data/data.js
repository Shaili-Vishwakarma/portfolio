export const personal = {
  name: "Shaili Vishwakarma",
  role: "IT Engineering Student at TCET Mumbai",
  email: "shailivish7071@gmail.com",
  github: "https://github.com/Shaili-Vishwakarma",
  linkedin: "https://www.linkedin.com/in/shaili-vishwakarma-772b53323",
  twitter: "https://x.com/shailivish7071",
  instagram: "https://www.instagram.com/shaili1203/",
  resume: "/assets/resume.pdf",
  photo: "/assets/photo.jpg",
  bio: "I'm a 3rd-year IT Engineering student at TCET Mumbai, driven by one belief — technology should solve real problems. I've built AI systems for neurological disease detection, multi-agent emergency response platforms, and production-deployed client websites. I'm actively seeking opportunities where I can contribute meaningfully, grow fast, and build things that leave a mark.",
  tags: ["Open to Opportunities", "Hackathon Builder", "AI/ML Explorer", "Full Stack Developer"]
}

export const skills = {
  Languages: ["C++", "Java", "JavaScript", "Python", "HTML5", "CSS3"],
  Frontend: ["React", "EJS", "Bootstrap", "Framer Motion", "Three.js", "Leaflet.js", "Plotly.js"],
  Backend: ["Node.js", "Express.js", "Flask", "FastAPI", "LangChain", "LangGraph"],
  Database: ["MongoDB", "InfluxDB", "Mongoose"],
  Tools: ["Git", "GitHub", "Docker", "Vite", "Vercel", "Cloudinary", "Razorpay", "Twilio", "OpenAI API", "TensorFlow", "Keras", "Scikit-learn", "SHAP", "Socket.io"]
}

export const projects = [
  {
    name: "GuardianTwin",
    headline: "AI-powered digital twin and multi-agent emergency response system.",
    sub: "Coordinates five autonomous AI agents over a live 3D building digital twin to predict fire spread, track occupants, and optimize evacuation routes in real time using LangGraph, GPT-4o, and A* pathfinding.",
    stack: ["Python", "React", "FastAPI", "LangGraph", "LangChain", "Three.js", "MongoDB", "OpenAI API", "Docker"],
    github: "https://github.com/Shaili-Vishwakarma/GuardianTwin",
    live: null
  },
  {
    name: "NeuroGuard AI",
    headline: "1D-CNN based EEG analysis system for neurological disorder detection.",
    sub: "EEG analysis platform using deep learning to detect neurological disorders from 10-channel brain signals. Achieves 99.85% accuracy on 2,132 samples with sub-100ms CPU inference, integrating Grad-CAM and SHAP explainability for clinical decision support.",
    stack: ["Python", "Flask", "TensorFlow", "Keras", "SHAP", "Grad-CAM", "Plotly.js", "Twilio API", "Scikit-learn", "Gunicorn"],
    github: "https://github.com/yadav-arjun/neuroguard-ai",
    live: "http://www.revirohome.in"
  },
  {
    name: "Raaही",
    headline: "Full-stack travel discovery, booking, and social companion for India.",
    sub: "A PWA travel platform for Indian travelers centralizing stays, food, local experiences, and real-time chat with hosts, Razorpay payments, interactive OSM maps, and a social stories feed.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "Socket.io", "Razorpay", "Leaflet.js", "Cloudinary", "Docker"],
    github: "https://github.com/Shaili-Vishwakarma/raahi-",
    live: null
  },
  {
    name: "Classic Enterprises",
    headline: "Production-deployed website for an ISO-certified industrial manufacturer.",
    sub: "Freelance client project for a Mumbai-based cable tray and panel manufacturer. Features a serverless enquiry backend, IP-based rate limiting, HTML mailer, and animated product showcases.",
    stack: ["React", "Vite", "Framer Motion", "Node.js", "Vercel Serverless", "Nodemailer"],
    github: "https://github.com/Shaili-Vishwakarma/Classic-Enterprises-",
    live: "https://classic-enterprises.vercel.app"
  }
]

export const hackathons = [
  {
    name: "Smart India Hackathon 2025",
    organizer: "Government of India",
    year: "2025",
    description: "Recognized at one of India's largest national-level hackathons."
  },
  {
    name: "MumbaiHacks 2025",
    organizer: "Mumbai",
    year: "2025",
    description: "Participated and certified at Mumbai's premier student hackathon."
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
  }
]

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Thakur College of Engineering & Technology (TCET), Mumbai",
    duration: "2023 – 2027",
    grade: "CGPA: 8.5+",
    highlights: [
      "Coursework in Data Structures, Algorithms, DBMS, OS, Computer Networks, AI/ML",
      "Active member of technical clubs and college hackathon teams",
      "Rank 9 at National Level Mathematics Olympiad II within TCET"
    ]
  }
]
