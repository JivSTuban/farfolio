// Runs after both Vite builds: writes the real page into index.html and resume.html, so the text is there
// before any JavaScript, inlines the one small stylesheet, and adds structured data and the sitemap.
import fs from 'node:fs';
import { render, person, experience, education, award, skills } from '../dist-ssr/entry-server.js';

const SITE = 'https://farfolio.vercel.app';
const read = (f) => fs.readFileSync(`dist/${f}`, 'utf8');
const manifest = JSON.parse(read('.vite/manifest.json'));

const me = {
  '@type': 'Person',
  '@id': `${SITE}/#jiv`,
  name: person.name,
  url: `${SITE}/`,
  image: `${SITE}/assets/jiv.webp`,
  jobTitle: 'AI Engineer and Technical Lead',
  description: person.summary,
  email: `mailto:${person.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Cebu', addressCountry: 'PH' },
  worksFor: experience.filter((e) => e.end === 'Present').map((e) => ({ '@type': 'Organization', name: e.company })),
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
  award: `${award.title}, ${award.team}`,
  knowsAbout: skills[0].items,
  sameAs: [person.github, person.linkedin],
};
const site = { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: person.name, inLanguage: 'en', publisher: { '@id': me['@id'] } };
const profile = (path) => ({ '@type': 'ProfilePage', url: `${SITE}${path}`, isPartOf: { '@id': site['@id'] }, mainEntity: { '@id': me['@id'] } });
const jsonLd = (path) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [profile(path), site, me] }).replace(/</g, '\\u003c')}</script>`;

const swap = (html, from, to) => {
  if (!(from instanceof RegExp ? from.test(html) : html.includes(from))) throw new Error(`prerender: ${from} not found`);
  return html.replace(from, () => to);
};
const inlineCss = (html) => {
  const href = html.match(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/);
  if (!href) throw new Error('prerender: no stylesheet link');
  return swap(html, href[0], `<style>${read(href[1]).trim()}</style>`);
};

for (const [file, path, chunk] of [['index.html', '/', 'App'], ['resume.html', '/resume']]) {
  let html = inlineCss(read(file));
  // /resume needs only the entry script; the 3D site loads when the CV is closed.
  const main = chunk && Object.values(manifest).find((m) => m.name === chunk && m.isDynamicEntry);
  if (chunk && !main) throw new Error(`prerender: no ${chunk} chunk`);
  const files = main ? [main, ...main.imports.map((i) => manifest[i]).filter((m) => !m.isEntry)].map((m) => m.file) : [];
  const preload = files.filter((f) => !html.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('');
  html = swap(html, '</head>', `${preload}${jsonLd(path)}</head>`);
  html = swap(html, '<div id="root"></div>', `<div id="root">${await render(path)}</div>`);
  // The page is readable without its scripts, so they must not take bandwidth from the first picture and the fonts.
  html = html.replace(/<(script type="module"|link rel="modulepreload")(?= )/g, '<$1 fetchpriority="low"');
  fs.writeFileSync(`dist/${file}`, html);
}
fs.writeFileSync('dist/404.html', inlineCss(read('404.html')));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/resume'].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.rmSync('dist/.vite', { recursive: true });
fs.rmSync('dist-ssr', { recursive: true });
