// Page copy that comes from the resume lives in src/data/profile.js. This file holds the navigation
// and the work scenes. Media for each scene is in public/work/.
export const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Results', href: '#results' },
  { name: 'About', href: '#about' },
];

// Only work a client should judge him by: his own products and client sites that are live.
export const work = {
  leedify: {
    name: 'Leedify',
    line: 'An AI sales agent that texts leads back in Tagalog or English and books the viewing.',
    detail: 'My own product. Every reply waits for a person to approve it until the business switches it live.',
    href: 'https://leedify.app',
    cta: 'Visit leedify.app',
  },
  stockfomo: {
    name: 'Stock FOMO',
    line: 'Who is buying and who is selling, read straight from SEC filings.',
    detail: 'My own product. A pipeline reads the SEC daily index, groups insider buying into clusters and says it in one plain sentence.',
    href: 'https://www.stockfomo.app',
    cta: 'Visit stockfomo.app',
  },
  austin: {
    name: 'Austin McClain',
    line: 'A real estate agent’s site in Columbus, Ohio, with area maps, mortgage calculators and consultation booking.',
    href: 'https://austinmcclain.com',
    cta: 'Visit austinmcclain.com',
  },
  sdk: {
    name: 'Knowledge Base SDK',
    line: 'Feed it documents, and your app can answer questions from them. Open source, built at Ayahay for its chatbots.',
    href: 'https://github.com/JivSTuban/knowledge-base-sdk',
    cta: 'View on GitHub',
  },
  gassure: {
    name: 'GAssure',
    line: 'Escrow that stops middle-man scams. Top prize among 196 teams at the GCash ImaGnation 2025 hackathon.',
  },
};
