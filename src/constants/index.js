// Page copy (experience, projects, skills) lives in src/data/profile.js.
// This file keeps navigation and the projects on the monitor.
export const navLinks = [
    {
      id: 1,
      name: 'Home',
      href: '#home',
    },
    {
      id: 2,
      name: 'About',
      href: '#about',
    },
    {
      id: 3,
      name: 'Work',
      href: '#work',
    },
    {
      id: 4,
      name: 'Contact',
      href: '#contact',
    },
  ];

  // Only work a client should judge him by: his own products, open source, the hackathon win, client sites.
  export const myProjects = [
    {
      title: 'Leedify, AI Sales Agent',
      desc: 'Leedify texts leads over SMS and Messenger in Tagalog or English, finds out what they want, and books a viewing or hands them to a person.',
      subdesc:
        'Every reply waits for human approval until a business switches it live. A LangGraph agent behind a FastAPI server, with a React web app and an Expo mobile app.',
      href: 'https://leedify.app',
      texture: '/textures/project/leedify.mp4',
      logo: '/assets/leedify-logo.png',
      logoStyle: {
        backgroundColor: '#161616',
        border: '0.2px solid #2B2B2B',
        boxShadow: '0px 0px 60px 0px #FFFFFF1F',
      },
      spotlight: '/assets/spotlight1.webp',
      tags: [
        { id: 1, name: 'Python', path: '/assets/stack/python.svg' },
        { id: 2, name: 'FastAPI', path: '/assets/stack/fastapi.svg' },
        { id: 3, name: 'PostgreSQL', path: '/assets/stack/postgresql.svg' },
        { id: 4, name: 'React', path: '/assets/stack/react.svg' },
      ],
    },
    {
      title: 'Stock FOMO, Insider Filings',
      desc: 'Stock FOMO shows who is buying and who is selling: insider purchases and sales from SEC filings, in plain language, with charts.',
      subdesc:
        'A pipeline reads the SEC daily index, parses Form 4 and Schedule 13D/G filings, and groups insider buying into clusters with per-person pages.',
      href: 'https://www.stockfomo.app',
      texture: '/textures/project/stockfomo.mp4',
      logo: '/assets/stockfomo-logo.png',
      logoStyle: {
        backgroundColor: '#1A1210',
        border: '0.2px solid #3A2A22',
        boxShadow: '0px 0px 60px 0px #E8DCC21F',
      },
      spotlight: '/assets/spotlight2.webp',
      tags: [
        { id: 1, name: 'Next.js', path: '/assets/stack/nextjs.svg' },
        { id: 2, name: 'TypeScript', path: '/assets/stack/typescript.svg' },
        { id: 3, name: 'MongoDB', path: '/assets/stack/mongodb.svg' },
      ],
    },
    {
      title: 'Ayahay RAG Knowledge Base SDK',
      desc: 'An open-source TypeScript SDK for document ingestion, vector search, streaming responses, and live-data tools, plus a whitelabel React chat widget. It powers Ayahay\'s multi-tenant chatbots.',
      subdesc: 'Built on OpenAI, PostgreSQL with pgvector, and the Vercel AI SDK. Published as @ayahay/knowledge-base-sdk.',
      href: 'https://github.com/JivSTuban/knowledge-base-sdk',
      cta: 'View on GitHub',
      texture: '/textures/project/ayahay-sdk.mp4',
      logo: '/assets/ayahay_logo.jpeg',
      logoStyle: {
        backgroundColor: '#0E1B2B',
        border: '0.2px solid #17304A',
        boxShadow: '0px 0px 60px 0px #2F8AB54D',
      },
      spotlight: '/assets/spotlight3.webp',
      tags: [
        { id: 1, name: 'TypeScript', path: '/assets/stack/typescript.svg' },
        { id: 2, name: 'React', path: '/assets/stack/react.svg' },
        { id: 3, name: 'PostgreSQL', path: '/assets/stack/postgresql.svg' },
        { id: 4, name: 'Vercel', path: '/assets/stack/vercel.svg' },
      ],
    },
    {
      title: 'GAssure, Trustless Escrow',
      desc: 'GAssure is a blockchain-backed escrow solution for peer-to-peer and business transactions, built to stop middle-man scams. It won top prize among 196 teams and 980 students at the GCash ImaGnation 2025 hackathon.',
      subdesc:
        'A trustless escrow flow with immutable audit trails, real-time balance tracking, and multi-party transaction handling, built by the CAT5 team with React, Supabase, and Solana.',
      texture: '/textures/project/gassure.mp4',
      logo: '/assets/gassure-logo.svg',
      logoStyle: {
        backgroundColor: '#0A1A3A',
        border: '0.2px solid #10295C',
        boxShadow: '0px 0px 60px 0px #0066FF4D',
      },
      spotlight: '/assets/spotlight4.webp',
      tags: [
        { id: 1, name: 'React', path: '/assets/stack/react.svg' },
        { id: 2, name: 'Supabase', path: '/assets/stack/supabase.svg' },
        { id: 3, name: 'Solana', path: '/assets/stack/solana.svg' },
      ],
    },
    {
      title: 'Austin McClain Real Estate',
      desc: 'A site for a real estate agent in Columbus, Ohio, where buyers browse live listings and maps, run mortgage calculators, and book a consultation.',
      subdesc: 'Built with React and Supabase. Listings come in from the MLS feed on their own, so the agent never updates them by hand.',
      href: 'https://austinmcclain.com',
      texture: '/textures/project/austin.mp4',
      monogram: 'AM',
      logoStyle: { backgroundColor: '#1B1F4B', border: '0.2px solid #2B3170', boxShadow: '0px 0px 60px 0px #4F5BFF4D' },
      spotlight: '/assets/spotlight5.webp',
      tags: [
        { id: 1, name: 'React', path: '/assets/stack/react.svg' },
        { id: 2, name: 'Supabase', path: '/assets/stack/supabase.svg' },
        { id: 3, name: 'Tailwind CSS', path: '/assets/stack/tailwindcss.svg' },
      ],
    },
  ];
