// Single source of truth for the copy of the site, the resume page and the resume PDF.
// The PDF is printed from the page, so after a change here run `npm run build && npm run resume:pdf`.
// Where the numbers come from: the comments in ~/agent-work/jobi/resumes/build.mjs.

export const person = {
  name: 'Jiv Tuban',
  headline: 'AI Engineer: agents, automation and the apps around them',
  location: 'Cebu, Philippines',
  email: 'jivtuban14@gmail.com',
  github: 'https://github.com/JivSTuban',
  linkedin: 'https://www.linkedin.com/in/jiv-tuban/',
  summary:
    'AI engineer who builds the systems companies use to win customers, count their ad money correctly and cut manual work. Ships to production and runs it after launch.',
};

// Resume header. A phone shows `label`; wider screens and the PDF show `text`, and the site's own address.
export const contact = [
  { label: 'Email', text: person.email, href: `mailto:${person.email}` },
  { label: 'Portfolio', text: 'farfolio.vercel.app', href: 'https://farfolio.vercel.app/', wideOnly: true },
  { label: 'LinkedIn', text: 'linkedin.com/in/jiv-tuban', href: person.linkedin },
  { label: 'GitHub', text: 'github.com/JivSTuban', href: person.github },
];

// The four results that open the resume.
export const proof = [
  { value: '$2M+', text: 'a year in ad spend tracked for 45 clinics' },
  { value: '4,100+', text: 'sales calls scored by an AI review system I built' },
  { value: '98%', text: 'cut from an automation bill, $600 to $12 a month' },
  { value: '1st of 196', text: 'teams, GCash ImaGnation 2025 Hackathon' },
];

// The resume leads with the strongest roles; `experience` itself is by date, for the timeline.
export const resumeOrder = ['TRC', 'CRW', 'AYH', 'CFA', 'FRK'];

// Newest first, by end date. `highlight` is the one line shown on the timeline.
export const experience = [
  {
    code: 'TRC',
    role: 'AI Engineer',
    company: 'Traciety',
    highlight: 'Booking attribution up from 54% to 97%, and the automation bill down 98%.',
    city: 'New York (remote)',
    start: 'Apr 2026',
    end: 'Present',
    logo: '/assets/traciety_logo.jpeg',
    bullets: [
      'Raised booking attribution from **54% to 97%** on a Next.js and Supabase platform for a medspa agency.',
      'Built AI call review that has scored **4,100+ calls** and sends managers the 3 worst every day.',
      'Automated executive reports for 45 clinics, saving about **2,300 hours a year**.',
      'Moved Make.com workflows to self-hosted n8n, cutting the bill **98%**.',
    ],
  },
  {
    code: 'AYH',
    role: 'Software Engineer Intern',
    company: 'Ayahay',
    highlight: 'Chatbot answers about 40% faster, with 57% better recall.',
    city: 'Cebu',
    start: 'Nov 2025',
    end: 'Mar 2026',
    logo: '/assets/ayahay_logo.jpeg',
    bullets: [
      'Cut RAG chatbot latency about **40%** and raised retrieval recall **57%**.',
    ],
  },
  {
    code: 'CFA',
    role: 'AI Developer',
    title: 'AI Developer (part-time)',
    company: 'Cinematography for Actors Institute',
    highlight: 'Email replies 70% faster, grounded in 50+ SOPs and FAQs.',
    city: 'Los Angeles (remote)',
    start: 'Jul 2025',
    end: 'Jan 2026',
    logo: '/assets/cinematographyforactors_logo.jpeg',
    bullets: [
      'Cut email response time **70%** with AI replies grounded in 50+ SOPs and FAQs.',
    ],
  },
  {
    code: 'CRW',
    role: 'Technical Lead',
    title: 'Technical Lead (contract)',
    company: 'Crowdsnare AI',
    highlight: 'Led 6 AI products across 10+ car dealerships.',
    city: 'Houston (remote)',
    start: 'Apr 2025',
    end: 'Oct 2025',
    logo: '/assets/crowdsnare_logo.jpeg',
    bullets: [
      'Rebuilt a speed-to-lead agent in one week; its first dealership sold **11 vehicles** (est. $400K) from it.',
      'Led 6 AI products across **10+ car dealerships**.',
    ],
  },
  {
    code: 'FRK',
    role: 'Full-Stack Developer',
    company: 'Freckles Graphics',
    highlight: '85% less manual processing time on 500+ orders a day.',
    city: 'Lafayette (remote)',
    start: 'Jul 2024',
    end: 'Mar 2025',
    logo: '/assets/frecklesgraphics_logo.jpeg',
    bullets: [
      'Cut manual processing **85%** on 500+ orders a day for a $12M+ a year print operation.',
    ],
  },
];

export const products = [
  {
    name: 'Leedify, AI sales agent',
    site: 'leedify.app',
    href: 'https://leedify.app',
    when: 'Jul 2026 – Present',
    text: 'Texts leads in Tagalog or English, qualifies them and books viewings, with human approval before sending.',
  },
  {
    name: 'Stock FOMO, insider filings in plain language',
    site: 'stockfomo.app',
    href: 'https://www.stockfomo.app',
    when: 'Nov 2026 – Present',
    text: 'Turns SEC filings into insider-buying signals. Next.js, TypeScript, MongoDB.',
  },
];

// The hero receipt; same numbers as the Traciety bullets above.
export const receipt = [
  { label: 'Yearly ad spend tracked', value: '$2M+' },
  { label: 'Sales calls scored by AI', value: '4,100+' },
  { label: 'Bookings traced to their source', was: '54%', value: '97%' },
  { label: 'Monthly automation bill', was: '$600', value: '$12' },
];

export const award = 'GCash ImaGnation 2025 Hackathon, 1st of 196 teams';

export const education = {
  degree: 'BS Information Technology',
  school: 'Cebu Institute of Technology – University',
  graduated: 'May 2026',
};

export const certificates = [
  { title: 'Anthropic Academy (18 courses)' },
  { title: 'Oracle OCI Foundations Associate' },
  { title: 'AWS Academy Cloud Architecting', href: 'https://www.credly.com/badges/6083d1f9-dc58-4b00-862b-1aa30d1776d6/public_url' },
  { title: 'Google Ads Measurement', href: 'https://skillshop.credential.net/c7d0d3fe-329e-467c-adab-a15ecf0c8bcb' },
];

export const skills = [
  { group: 'AI', items: ['Claude API', 'OpenAI API', 'Gemini', 'LangGraph', 'RAG', 'pgvector', 'MCP', 'LLM evaluation'] },
  { group: 'Engineering', items: ['Python', 'TypeScript', 'SQL', 'React', 'Next.js', 'Node.js', 'NestJS', 'FastAPI'] },
  { group: 'Automation', items: ['n8n', 'Make.com', 'GoHighLevel', 'HubSpot', 'Vapi', 'ElevenLabs', 'Playwright'] },
  { group: 'Delivery', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Docker', 'AWS', 'Google Cloud Run', 'Vercel', 'CI/CD'] },
];
