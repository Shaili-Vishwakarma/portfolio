/**
 * Wraps key terms in a <strong> with the .kw class so they stand out.
 * Usage: highlight(someString, styles.kw)
 */
export function highlight(text, kwClass) {
  const KEYWORDS = [
    // Tech & tools
    'Claimora', 'Lakshya', 'RUXAILAB', 'PixxelHack', 'SIH 2026', 'Smart India Hackathon',
    '2 problem statements', 'internal rounds',
    'Spring Boot', 'Angular', 'Java 17', 'Supabase', 'Next\\.js',
    'Google Gemini AI', 'Google Gemini', 'Tess4J', 'Apache PDFBox', 'PostgreSQL',
    'SHA-256', 'Rank 11', 'evidence-centric', 'append-only',
    '1D-CNN', 'LangGraph', 'GPT-4o', 'A\\* pathfinding',
    'EEG', '99\\.85%', '2,132 samples', 'sub-100ms', 'Grad-CAM', 'SHAP',
    'Twilio', 'Razorpay', 'Socket\\.io', 'OpenAI API', 'Docker',
    'Vercel Serverless', 'Nodemailer', 'PWA',
    // Descriptive power words
    'five autonomous AI agents', 'multi-agent', 'digital twin',
    'real-time', 'real time', 'production-deployed', 'production website',
    'ISO 9001:2015', 'serverless', 'IP-based rate limiting',
    'deep learning', 'explainability', 'clinical decision support',
    'neurological disorders', '10-channel brain signals',
    // Bio keywords
    'TCET Mumbai', '3rd-year IT Engineering',
    'clinical AI', '99\\.85% accuracy', 'brainwave signals',
    'multi-agent emergency response system', '3D digital twin',
    'AI agents', 'data infrastructure', 'silent data failures',
    'dashboards and AI pipelines', 'manufacturing client',
    'collaboration', 'internship',
    // Dataknot keywords
    'metadata graph', 'data contracts', 'data drift',
    'enterprise AI pipelines', 'silent failures',
    'auto-generating', 'enforcement mechanisms',
  ];

  const pattern = new RegExp(`(${KEYWORDS.join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, i) =>
    pattern.test(part)
      ? <strong key={i} className={kwClass}>{part}</strong>
      : part
  );
}
