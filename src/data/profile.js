// Single source of truth for the copy of the site. The words of /resume are in cv.js.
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

// Newest first, by end date. `highlight` is the one line shown on the timeline.
export const experience = [
  {
    code: 'TRC',
    role: 'AI Engineer',
    company: 'Traciety',
    highlight: 'Booking attribution up from 54% to 97%, and the automation bill down 98%.',
    start: 'Apr 2026',
    end: 'Present',
    logo: '/assets/traciety_logo.jpeg',
  },
  {
    code: 'AYH',
    role: 'Software Engineer Intern',
    company: 'Ayahay',
    highlight: 'Chatbot answers about 40% faster, with 57% better recall.',
    start: 'Nov 2025',
    end: 'Mar 2026',
    logo: '/assets/ayahay_logo.jpeg',
  },
  {
    code: 'CFA',
    role: 'AI Developer',
    company: 'Cinematography for Actors Institute',
    highlight: 'Email replies 70% faster, grounded in 50+ SOPs and FAQs.',
    start: 'Jul 2025',
    end: 'Jan 2026',
    logo: '/assets/cinematographyforactors_logo.jpeg',
  },
  {
    code: 'CRW',
    role: 'Technical Lead',
    company: 'Crowdsnare AI',
    highlight: 'Led 6 AI products across 10+ car dealerships.',
    start: 'Apr 2025',
    end: 'Oct 2025',
    logo: '/assets/crowdsnare_logo.jpeg',
  },
  {
    code: 'FRK',
    role: 'Full-Stack Developer',
    company: 'Freckles Graphics',
    highlight: '85% less manual processing time on 500+ orders a day.',
    start: 'Jul 2024',
    end: 'Mar 2025',
    logo: '/assets/frecklesgraphics_logo.jpeg',
  },
];

// The hero receipt; same numbers as the Traciety bullets in cv.js.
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

export const skills = [
  { group: 'AI', items: ['Claude API', 'OpenAI API', 'Gemini', 'LangGraph', 'RAG', 'pgvector', 'MCP', 'LLM evaluation'] },
  { group: 'Engineering', items: ['Python', 'TypeScript', 'SQL', 'React', 'Next.js', 'Node.js', 'NestJS', 'FastAPI'] },
  { group: 'Automation', items: ['n8n', 'Make.com', 'GoHighLevel', 'HubSpot', 'Vapi', 'ElevenLabs', 'Playwright'] },
  { group: 'Delivery', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Docker', 'AWS', 'Google Cloud Run', 'Vercel', 'CI/CD'] },
];
