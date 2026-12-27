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

// Newest first. `stops` feeds the route-board lettering (place names, not job duties).
export const experience = [
  {
    code: 'TRC',
    role: 'AI Engineer',
    type: 'Full-time',
    company: 'Traciety',
    place: 'New York, NY',
    mode: 'Remote',
    start: 'Apr 2026',
    end: 'Present',
    logo: '/assets/traciety_logo.jpeg',
    bullets: [
      'One of three engineers (about 60% of commits) on the platform that tracks $2M+ a year in ad spend for a medspa agency with 45 live clinics.',
      'Fixed a reporting bug that hid about half of one week’s ad spend, and raised booking attribution from 54% to 97%.',
      'Cut the automation bill 98%, from $600 to $12 a month (about $7,000 a year), by moving Make.com workflows to self-hosted n8n.',
      'Automated executive stat sheets for 45 clinics, freeing about 2,300 executive hours a year, worth an estimated $110K. New client sign-ups then rose about 60%.',
      'Built AI call review that has scored 4,100+ sales calls and sends managers the 3 worst each day, plus a flow that turns a sales call into a personalized pitch deck.',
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
      'Rebuilt a speed-to-lead AI agent in one week; at its first dealership it led to 11 vehicle sales, an estimated $400K.',
      'Led 6 AI products across 10+ car dealerships and cut lead processing from hours to seconds.',
      'Restored critical production workflows by fixing routing logic, standardizing payloads and adding retries.',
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
      'Cut manual processing time 85% on 500+ orders a day for a print operation doing $12M+ a year.',
      'Built an AI image studio that makes print-ready artwork in under 30 seconds with a 95%+ success rate.',
      'Built Python/Flask and Supabase order tooling for 5 print locations and a RAG-powered CRM assistant.',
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

export const projects = [
  {
    name: 'Leedify',
    tagline: 'AI sales agent that texts and books leads',
    when: 'Jul 2026 to Present',
    icon: 'send',
    href: 'https://leedify.app',
    stack: ['LangGraph', 'FastAPI', 'Neon Postgres', 'React', 'Expo'],
    bullets: [
      'Texts leads over SMS and Messenger in Tagalog or English, qualifies them, and books a viewing or hands off to a person, with human approval before anything sends; 799 pull requests merged.',
    ],
  },
  {
    name: 'Stock FOMO',
    tagline: 'Insider filings in plain language',
    when: 'Nov 2026 to Present',
    icon: 'database',
    href: 'https://www.stockfomo.app',
    stack: ['Next.js 16', 'TypeScript', 'MongoDB', 'Inngest'],
    bullets: [
      'Parses Form 4 and 13D/G filings from the SEC daily index into insider-buying clusters with per-person pages; 204 pull requests merged, mostly by AI coding agents I direct.',
    ],
  },
  {
    name: 'Ayahay RAG Knowledge Base SDK',
    tagline: 'Open source, powers Ayahay\'s multi-tenant chatbots',
    when: 'Jan 2026 to Apr 2026',
    icon: 'database',
    screen: { value: 'RAG', label: 'knowledge-base SDK', lines: ['ingest documents', 'vector search', 'stream answers', 'live-data tools'] },
    stack: ['TypeScript', 'React', 'OpenAI', 'pgvector', 'Vercel AI SDK'],
    href: 'https://github.com/JivSTuban/knowledge-base-sdk',
    bullets: [
      'Published a TypeScript SDK for document ingestion, vector search, streaming responses, and live-data tools, plus a whitelabel React chat widget, powering Ayahay\'s multi-tenant chatbots.',
    ],
  },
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

// Live or public work that is not on the resume, kept to one line each for the CV modal.
export const alsoShipped = [
  { name: 'Austin McClain Portfolio', text: 'Real estate site on React (Vite) and Supabase with live MLS feed automation, 119+ listings worth $13.5M, 95+ Lighthouse.', href: 'https://austinmcclain.com', cta: 'Live site' },
  { name: "Keilah's Cakes and Pastries", text: 'Bakery e-commerce on Next.js 13 and Supabase with 95+ Lighthouse and 40% faster page loads.', href: 'https://keilahs.shop', cta: 'Live site' },
  { name: 'OJTech', text: 'Multi-role training platform for students, employers, liaison officers and admins, on React and Spring Boot, with AI-generated CVs.', href: 'https://github.com/JivSTuban/OJTech', cta: 'GitHub' },
  { name: 'LinkedIn Growth Automation', text: 'A Claude Code skill run by pm2 that sends connection requests and comments on fresh posts each morning, with rate limits.', href: 'https://github.com/JivSTuban/claude-inlinkedin', cta: 'GitHub' },
  { name: 'InvestaBot', text: 'Discord bot that scores stock, crypto and options signals from technical indicators and Perplexity news sentiment.', href: 'https://github.com/JivSTuban/investabot', cta: 'GitHub' },
];

export const education = {
  degree: 'BS Information Technology',
  school: 'Cebu Institute of Technology, University',
  place: 'Cebu, Philippines',
  graduated: 'May 2026',
  coursework: 'Data Structures & Algorithms, Software Engineering, Databases, Web and Mobile Development',
};

export const certifications = [
  { group: 'Cloud', issuer: 'Oracle, Dec 2026', items: ['OCI Foundations Associate'] },
  { group: 'Marketing', issuer: 'Google Skillshop, HubSpot Academy and Stape, Dec 2026', items: ['Google Ads Measurement', 'Digital Marketing (HubSpot)', 'Social Media Marketing (HubSpot)', 'Server-side Tagging (Stape)'] },
  { group: 'Security', issuer: 'Linux Foundation and APIsec University, Dec 2026', items: ['LFD121 Developing Secure Software (OpenSSF)', 'LFEL1012 Secure AI/ML-Driven Software Development', 'OWASP API Security Top 10 and Beyond', 'API Security Fundamentals'] },
  { group: 'AI', issuer: 'Anthropic Academy, 18 certificates, Jun 2026', items: ['Claude Code in Action', 'Building with the Claude API', 'Model Context Protocol (Intro and Advanced)', 'Agent Skills', 'Subagents', 'Claude 101'] },
  { group: 'AI', issuer: 'IBM SkillsBuild and Hugging Face', items: ['Artificial Intelligence Fundamentals (IBM)', 'AI Agents Course (Hugging Face)'] },
  { group: 'Cloud', issuer: 'AWS Academy and AWS Training', items: ['Cloud Architecting', 'Cloud Foundations', 'AI-Driven Development Lifecycle Foundations', 'Cloud Essentials', 'Compute', 'Serverless'] },
  { group: 'Software', issuer: 'Udemy', items: ['Python & Django Full Stack Bootcamp', 'Web API in .NET 8', 'PHP Full Stack Bootcamp', 'Angular, The Complete Guide'] },
  { group: 'Additional', issuer: '', items: ['Accenture Digital Skills: UX', 'Foundational C# with Microsoft (freeCodeCamp)', 'Java OOP Certification (Codechum)'] },
];

export const skills = [
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Spring Boot', 'Django', 'FastAPI', 'Flask', 'ASP.NET Core', 'Laravel', 'REST APIs', 'microservices'] },
  { group: 'Frontend and mobile', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Flutter', 'Dart', 'Vue.js', 'Angular', 'Svelte', 'Tailwind CSS', 'Bootstrap', 'Blazor'] },
  { group: 'Data and platforms', items: ['Supabase', 'PostgreSQL', 'MySQL', 'Airtable', 'GoHighLevel', 'Google Sheets', 'Notion', 'Slack'] },
  { group: 'AI and automation', items: ['OpenAI API', 'RAG systems', 'MCP', 'prompt engineering', 'Playwright', 'n8n', 'Zapier', 'Make', 'Vapi', 'ElevenLabs', 'AI agents', 'Claude Code', 'Codex CLI'] },
  { group: 'Cloud and DevOps', items: ['AWS', 'Google Cloud Run', 'Pub/Sub', 'Secret Manager', 'Cloud Storage', 'Docker', 'PM2', 'GitHub', 'CI/CD', 'DigitalOcean', 'Apache Kafka'] },
];
