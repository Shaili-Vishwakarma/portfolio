/**
 * Wraps key terms in a <strong> with the .kw class so they stand out.
 * Usage: highlight(someString, styles.kw)
 */
export function highlight(text, kwClass) {
  const KEYWORDS = [
    // Tech & tools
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
    'AI systems', 'neurological disease detection',
    'multi-agent emergency response', 'production-deployed client websites',
    'TCET Mumbai', '3rd-year IT Engineering',
  ];

  const pattern = new RegExp(`(${KEYWORDS.join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, i) =>
    pattern.test(part)
      ? <strong key={i} className={kwClass}>{part}</strong>
      : part
  );
}
