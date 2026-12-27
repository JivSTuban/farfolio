// Single source of truth for the portfolio copy.
// Canonical source: ~/agent-work/jobi/resumes/build.mjs, Jiv_Tuban_Resume (2026-12-27).
// Every number below is copied from that resume; change the resume first, then this file.

export const person = {
  name: 'Jiv Tuban',
  roles: ['AI Engineer', 'Technical Lead', 'Full-Stack Developer'],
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
    type: 'Full-time',
    company: 'Traciety',
    highlight: 'Booking attribution up from 54% to 97%, and the automation bill down 98%.',
    place: 'New York, NY',
    mode: 'Remote',
    start: 'Apr 2026',
    end: 'Present',
    logo: '/assets/traciety_logo.jpeg',
    bullets: [
      'Top contributor of three engineers (about 60% of commits) on the Next.js and Supabase platform that tracks $2M+ a year in ad spend for a medspa agency with 45 live clinics.',
      'Raised booking attribution from 54% to 97%, and fixed a truncated query that hid about half of one week’s ad spend.',
      'Cut the automation bill 98%, from $600 to $12 a month (about $7,000 a year), by moving Make.com workflows to self-hosted n8n.',
      'Automated executive stat sheets for 45 clinics, freeing about 2,300 executive hours a year, worth an estimated $110K.',
      'Built AI call review that has scored 4,100+ sales calls and sends managers the 3 worst each day, plus a flow that turns a sales call into a personalized pitch deck.',
      'Built a ticket pipeline where Claude agents research, implement and independently review each change behind a merge gate.',
    ],
  },
  {
    code: 'AYH',
    role: 'Software Engineer Intern',
    type: 'Internship',
    company: 'Ayahay',
    highlight: 'Chatbot answers about 40% faster, with 57% better recall.',
    place: 'Cebu, Philippines',
    mode: 'Hybrid',
    start: 'Nov 2025',
    end: 'Mar 2026',
    logo: '/assets/ayahay_logo.jpeg',
    bullets: [
      'Cut RAG chatbot response time about 40% and raised retrieval recall 57% with NestJS microservices and retrieval tuning.',
      'Built the knowledge-base SDK and React chat widget behind Ayahay’s multi-tenant chatbots, published as open source.',
      'Brought route and schedule lookups in the maritime booking system under one second.',
    ],
  },
  {
    code: 'CFA',
    role: 'AI Automation Developer',
    type: 'Part-time',
    company: 'Cinematography for Actors Institute',
    highlight: 'Email replies 70% faster, grounded in 50+ SOPs and FAQs.',
    place: 'Los Angeles, CA',
    mode: 'Remote',
    start: 'Jul 2025',
    end: 'Jan 2026',
    logo: '/assets/cinematographyforactors_logo.jpeg',
    bullets: [
      'Cut email response time 70% with AI replies on Google Cloud Run, grounded in 50+ SOPs and FAQs.',
      'Automated grant information requests, with replies that attach the right documents from Google Drive.',
      'Took the site’s mobile Lighthouse score from 45 to 85+, and its main content from 15.4s to under 3.5s.',
    ],
  },
  {
    code: 'CRW',
    role: 'Technical Lead',
    type: 'Full-time contract',
    company: 'Crowdsnare AI',
    highlight: 'Led 6 AI products across 10+ car dealerships.',
    place: 'Houston, TX',
    mode: 'Remote',
    start: 'Apr 2025',
    end: 'Oct 2025',
    logo: '/assets/crowdsnare_logo.jpeg',
    bullets: [
      'Rebuilt a speed-to-lead AI agent in one week; at its first dealership it led to 11 vehicle sales, an estimated $400K.',
      'Led 6 AI products across 10+ car dealerships as technical contact, and cut lead processing from hours to seconds with n8n and GoHighLevel.',
      'Restored critical production workflows by fixing routing logic, standardizing payloads and adding retries.',
    ],
  },
  {
    code: 'FRK',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    company: 'Freckles Graphics, Inc.',
    highlight: '85% less manual processing time on 500+ orders a day.',
    place: 'Lafayette, IN',
    mode: 'Remote',
    start: 'Jul 2024',
    end: 'Mar 2025',
    logo: '/assets/frecklesgraphics_logo.jpeg',
    bullets: [
      'Cut manual processing time 85% on 500+ orders a day for a print operation doing $12M+ a year.',
      'Built a Next.js AI image studio that makes print-ready 1K–4K artwork in under 30 seconds with a 95%+ success rate.',
      'Built Python/Flask and Supabase order tooling for 5 print locations and a RAG-powered CRM assistant.',
    ],
  },
];

export const products = [
  {
    name: 'Leedify, AI sales agent',
    href: 'https://leedify.app',
    when: 'Jul 2026 to Present',
    text: 'Texts leads in Tagalog or English, qualifies them, and books a property viewing or hands off to a person. I chose its model by testing 3 LLMs on 30 scripted conversations: 98% F1 on lead details, 0.4s median reply.',
  },
  {
    name: 'Stock FOMO, insider filings in plain language',
    href: 'https://www.stockfomo.app',
    when: 'Nov 2026 to Present',
    text: 'Turns SEC Form 4 and 13D/G filings into insider-buying clusters with charts and a page per person.',
  },
];

// The hero receipt; same numbers as the Traciety bullets above.
export const receipt = [
  { label: 'Yearly ad spend tracked', value: '$2M+' },
  { label: 'Sales calls scored by AI', value: '4,100+' },
  { label: 'Bookings traced to their source', was: '54%', value: '97%' },
  { label: 'Monthly automation bill', was: '$600', value: '$12' },
];

export const award = {
  title: 'GCash ImaGnation 2025 Hackathon Winner',
  team: 'CAT5 Team',
  when: 'Nov 2025',
  stack: ['React', 'Supabase', 'Solana', '@solana/web3.js'],
  bullets: [
    'Won top prize among 196 teams and 980 students for GAssure, a blockchain-backed escrow solution addressing middle-man scams in P2P and B2B transactions.',
    'Architected a trustless escrow flow with immutable audit trails, real-time balance tracking, and multi-party transaction handling.',
  ],
};

export const education = {
  degree: 'BS Information Technology',
  school: 'Cebu Institute of Technology, University',
  place: 'Cebu, Philippines',
  graduated: 'May 2026',
  coursework: 'Data Structures & Algorithms, Software Engineering, Databases, Web and Mobile Development',
};

export const skills = [
  { group: 'AI and automation', items: ['Claude API', 'OpenAI API', 'Gemini', 'LLM agents', 'LangGraph', 'RAG systems', 'pgvector', 'MCP', 'LLM evaluation', 'prompt engineering', 'Claude Code', 'Codex CLI', 'n8n', 'Zapier', 'Make', 'Vapi', 'ElevenLabs', 'Playwright'] },
  { group: 'Backend', items: ['Python', 'Node.js', 'NestJS', 'Spring Boot', 'Django', 'FastAPI', 'Flask', 'ASP.NET Core', 'Laravel', 'REST APIs', 'microservices'] },
  { group: 'Frontend and mobile', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Flutter', 'Dart', 'Vue.js', 'Angular', 'Svelte', 'Tailwind CSS', 'Bootstrap', 'Blazor'] },
  { group: 'Data and platforms', items: ['Supabase', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQL', 'Airtable', 'GoHighLevel', 'HubSpot', 'Google Sheets', 'Notion', 'Slack'] },
  { group: 'Cloud and DevOps', items: ['AWS', 'Google Cloud Run', 'Pub/Sub', 'Secret Manager', 'Cloud Storage', 'Docker', 'PM2', 'GitHub', 'CI/CD', 'DigitalOcean', 'Apache Kafka'] },
];
