// Run after `npm run build`.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resumeHash } from '../scripts/resume-hash.mjs';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('the home page is complete before any JavaScript', () => {
  const html = read('dist/index.html');
  assert.equal(html.match(/<h1/g).length, 1);
  for (const id of ['home', 'win', 'work', 'results', 'sales', 'experience', 'certificates', 'about', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  assert.match(text(html), /11 11 vehicle sales/); // the real number, not the 0 the count starts from
  assert.match(html, /<form[^>]*action="\/api\/contact"[^>]*method="post"/);
});

test("the resume is Jiv's own CV: his sections in his order", () => {
  const html = read('dist/resume.html');
  const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => text(m[1]).trim());
  assert.deepEqual(headings, ['Contact', 'Hobbies', 'Skills', 'About Me', 'Experience', 'Awards &amp; Competitions', 'Education', 'Certifications']);
  assert.equal(html.match(/<h1/g).length, 1);
  assert.match(html, /<a href="\/"[^>]*aria-label="Close CV"/); // the way back works without JavaScript
});

test('the PDF is one page and was printed from the current CV', () => {
  const pdf = fs.readFileSync(new URL('../public/resume/Jiv_Tuban_Resume.pdf', import.meta.url), 'latin1');
  assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, 1);
  assert.equal(read('scripts/resume-pdf.hash').trim(), resumeHash(read('dist/resume.html')), 'run: npm run build && npm run resume:pdf');
});

test('on a phone the CV puts experience before hobbies and skills', () => {
  assert.match(read('src/components/cv/CV.jsx'), /order-last[^"]*">\s*<div>\s*<h2 className=\{sideHeading\}><Bike/);
});

test('scripts wait behind the first picture', () => {
  for (const f of ['index', 'resume']) for (const [tag] of read(`dist/${f}.html`).matchAll(/<(?:script type="module"|link rel="modulepreload")[^>]*>/g)) assert.match(tag, /fetchpriority="low"/, tag);
});

test('every page: no inline code, no separate stylesheet, valid structured data', () => {
  for (const f of ['index', 'resume', '404']) {
    const html = read(`dist/${f}.html`);
    for (const [tag, body] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) assert.ok(!body || tag.includes('application/ld+json'), `${f}: inline script`);
    assert.doesNotMatch(html, /rel="stylesheet"|\son\w+="/);
    if (f !== '404') assert.equal(JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@graph'].length, 3);
  }
});

test('the inlined stylesheet is not fetched again by a script', () => {
  const dir = new URL('../dist/build/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) assert.doesNotMatch(fs.readFileSync(new URL(f, dir), 'utf8'), /build\/[\w-]+\.css/, f);
});

test('every local file a page names exists', () => {
  for (const f of ['index', 'resume', '404']) {
    for (const [, url] of read(`dist/${f}.html`).matchAll(/(?:(?:src|href|poster)="|srcset="|, )(\/[\w./-]+\.\w+)/gi)) assert.ok(fs.existsSync(new URL(`../dist${url}`, import.meta.url)), `${f}: ${url}`);
  }
});

test('no cache rule can pin a missing file', () => {
  // vercel.json headers also go on a 404, which a visitor can get for a new file while a deploy is switching over.
  assert.doesNotMatch(read('vercel.json'), /immutable|max-age=\d{6,}/);
});

test('on a phone nothing floats over the CV: the close button scrolls away, and a shared link has none', () => {
  assert.match(read('src/Resume.jsx'), /relative z-10 h-0 md:sticky/);
  assert.match(read('dist/resume.html'), /aria-label="Close CV" class="[^"]*\bmd:flex hidden"/);
});
