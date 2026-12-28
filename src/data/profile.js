// The copy of the site and of the CV on it. The CV keeps Jiv's own wording from before 2026-12-27; he asked for polish, not a rewrite.
// Change a fact here only when his resume (~/agent-work/jobi/resumes) has it.

export const person = {
  name: 'Jiv Tuban',
  roles: ['AI Engineer', 'Technical Lead', 'Full-Stack Developer'],
  location: 'Cebu, Philippines',
  email: 'jivtuban14@gmail.com',
  github: 'https://github.com/JivSTuban',
  linkedin: 'https://www.linkedin.com/in/jiv-tuban/',
  summary:
    'AI engineer who builds the systems companies use to win customers, count their ad money correctly and cut manual work. Ships to production and runs it after launch.',
  about: // the CV's About Me
    'AI engineer who ships agents to production and owns them after launch. At Traciety, cut automation spend 98% and raised booking attribution from 54% to 97%; at Crowdsnare, led 6 AI agent products across 10+ car dealerships. Directs AI coding agents that have merged 860+ pull requests on two live products I own.',
};

// The CV's own words, in the order he had them.
export const experience = [
  {
    code: 'TRC',
    role: 'AI Engineer',
    type: 'Contract, flexible hours',
    company: 'Traciety',
    place: 'New York, NY',
    mode: 'Remote',
    start: 'Apr 2026',
    end: 'Present',
    logo: '/assets/traciety_logo.jpeg',
    bullets: [
      'Traced why 46% of Slack booking messages were not linked to a clinic to n8n workflows using an anonymous database key that a security hardening had silently blocked (200 OK, zero rows); fixed them, lifting attribution from 54.3% to 97.0% and reviving a location sync that had failed 171 runs in a row.',
      "Built a direct Meta Ads reporting pipeline that reads performance straight from Meta (34 of 48 ad accounts at launch) and measures it against GoHighLevel's numbers, so the dashboard can move off GoHighLevel as its ad-data source.",
      'Corrected billing due dates that had drifted for 42 of 57 matched clients (now 0) by syncing from Notion; closed an anonymous-key read and write hole on client location tables and cleared 18 Supabase Security Advisor errors.',
      'Built and extended the image-ad and HeyGen video-ad generation surfaces in the production dashboard, drawing on a 300+ ad creative library, so the team generates medspa ads from structured service and offer inputs instead of producing each asset by hand.',
      'Built AI call review that has scored 4,100+ sales calls and sends managers the 3 worst each day, and automated executive stat sheets for 45 clinics, freeing about 2,300 executive hours a year.',
      'Shipped 166 merged pull requests (62% of the dashboard repo, Apr to Oct 2026); owned technical operations for 40+ client sub-accounts, 18 n8n workflows, and 6+ data systems.',
    ],
  },
  {
    code: 'CRW',
    role: 'Technical Lead',
    type: 'Full-time contract',
    company: 'Crowdsnare AI',
    place: 'Houston, TX',
    mode: 'Remote',
    start: 'Apr 2025',
    end: 'Oct 2025',
    logo: '/assets/crowdsnare_logo.jpeg',
    bullets: [
      'Managed end-to-end development for 6 AI agent products while serving as the technical point of contact for clients, leadership, and junior teammates.',
      'Architected production lead automation using n8n and GoHighLevel, reducing lead processing from manual hours to seconds with OpenAI, Supabase, MCP-enabled tooling, and webhook routing.',
      'Rebuilt a speed-to-lead AI agent in one week; at its first dealership it led to 11 vehicle sales.',
      'Restored critical production workflows by debugging logic-path routing issues, standardizing payload handling, and adding retry patterns to keep lead ingestion reliable.',
    ],
  },
  {
    code: 'AYH',
    role: 'Software Engineer Intern',
    type: 'Internship',
    company: 'Ayahay',
    place: 'Cebu, Philippines',
    mode: 'Hybrid',
    start: 'Nov 2025',
    end: 'Mar 2026',
    logo: '/assets/ayahay_logo.jpeg',
    bullets: [
      'Architected and deployed multi-tenant RAG chatbot infrastructure for Ayahay v2, shipping a backend knowledge-base SDK and React chat UI library for reusable tenant integrations.',
      'Refactored chatbot services into NestJS microservices, reducing response latency by about 40% and improving retrieval recall by about 57% through similarity-threshold tuning and prompt optimization.',
      'Centralized business logic for Next.js and NestJS maritime booking systems in an API gateway and optimized PostgreSQL route and schedule lookups to sub-second latency.',
    ],
  },
  {
    code: 'FRK',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    company: 'Freckles Graphics, Inc.',
    place: 'Lafayette, IN',
    mode: 'Remote',
    start: 'Jul 2024',
    end: 'Mar 2025',
    logo: '/assets/frecklesgraphics_logo.jpeg',
    bullets: [
      'Architected an automated production workflow for Polaris DTG printers processing 500+ daily orders, integrating ShopWorks API, WaveSpeed AI, QR generation, and intelligent artwork sizing to reduce manual processing time by 85% for a $12M+ annual revenue operation.',
      'Built a Next.js and TypeScript AI image generation studio enabling designers to create 1K-4K artwork with text-to-image generation, 10-image reference composition, style presets, sub-30-second generation, and 95%+ success rates.',
      'Built Python/Flask and Supabase order tooling for 5 print locations with auto-crop, transparent-border removal, white-pixel detection, and a RAG-powered eFORCE CRM assistant.',
    ],
  },
  {
    code: 'CFA',
    role: 'AI Automation Developer',
    type: 'Part-time',
    company: 'Cinematography for Actors Institute',
    place: 'Los Angeles, CA',
    mode: 'Remote',
    start: 'Jul 2025',
    end: 'Jan 2026',
    logo: '/assets/cinematographyforactors_logo.jpeg',
    bullets: [
      'Architected and deployed AI-powered email automation on Google Cloud Run, reducing response time by 70% with contextual replies grounded in 50+ SOPs, FAQs, and internal company documents.',
      'Built grant information request automation using Cloud Run, Node.js, and Google Drive integrations, eliminating manual notification workflows and enabling document-aware responses with attachments.',
      'Managed Google Cloud infrastructure across Cloud Run, Pub/Sub, Secret Manager, and Cloud Storage while optimizing Ghost CMS mobile Lighthouse from 45 to 85+ (LCP from 15.4s to under 3.5s).',
    ],
  },
];

// Shown on the home page; numbers from his resume.
export const results = [
  { value: '$2M+', label: 'a year in ad spend tracked for 45 clinics' },
  { value: '4,100+', label: 'sales calls scored by AI' },
  { value: '98%', label: 'cut from an automation bill' },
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
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Spring Boot', 'Django', 'FastAPI', 'Flask', 'ASP.NET Core', 'Laravel', 'REST APIs', 'microservices', 'Python'] },
  { group: 'Frontend and mobile', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Flutter', 'Dart', 'Vue.js', 'Angular', 'Svelte', 'Tailwind CSS', 'Bootstrap', 'Blazor'] },
  { group: 'Data and platforms', items: ['Supabase', 'PostgreSQL', 'MySQL', 'Airtable', 'GoHighLevel', 'Google Sheets', 'Notion', 'Slack', 'MongoDB', 'SQL', 'HubSpot'] },
  { group: 'AI and automation', items: ['OpenAI API', 'RAG systems', 'MCP', 'prompt engineering', 'Playwright', 'n8n', 'Zapier', 'Make', 'Vapi', 'ElevenLabs', 'Claude Code', 'Codex CLI', 'Claude API', 'Gemini', 'LLM agents', 'LangGraph', 'pgvector', 'LLM evaluation'] },
  { group: 'Cloud and DevOps', items: ['AWS', 'Google Cloud Run', 'Pub/Sub', 'Secret Manager', 'Cloud Storage', 'Docker', 'PM2', 'GitHub', 'CI/CD', 'DigitalOcean', 'Apache Kafka'] },
];
